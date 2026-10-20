<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Sources\RacerComments;

use BVP\Scraper\Stadiums\Archive;
use BVP\Scraper\Stadiums\Contracts\RacerCommentSource;
use BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException;
use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\Kind;
use BVP\Scraper\Stadiums\Normalizers\Normalizer;
use BVP\Scraper\Stadiums\SourceDescriptor;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;
use Symfony\Component\DomCrawler\Crawler;

/**
 * Reads the all-racers comment page of the Karatsu official smartphone site.
 *
 * @psalm-import-type RacerComment from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentRacer from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentsResult from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 *
 * @author shimomo
 */
final class KaratsuSource implements RacerCommentSource
{
    public const string URL_FORMAT = 'https://www.boatrace-karatsu.jp/sp/index.php?page=raceinfo-racers_comment&day=%s';

    private const string ROWS = 'table.com-table01 tbody tr';

    /**
     * @param \BVP\Scraper\Stadiums\Http\Fetcher $fetcher
     */
    public function __construct(private readonly Fetcher $fetcher)
    {
    }

    /**
     * @return \BVP\Scraper\Stadiums\SourceDescriptor
     */
    public static function descriptor(): SourceDescriptor
    {
        return new SourceDescriptor(
            key: 'karatsu',
            kind: Kind::RacerComments,
            stadiumNumbers: [23],
            hosts: [23 => 'www.boatrace-karatsu.jp'],
            archive: Archive::unknown(),
            liveOnly: false,
            datedPage: true,
            factory: static fn(Fetcher $fetcher): self => new self($fetcher),
        );
    }

    /**
     * @param \Carbon\CarbonInterface $date
     * @param int $stadiumNumber
     * @return ?RacerCommentsResult
     * @throws \BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException
     */
    #[\Override]
    public function scrapeDay(CarbonInterface $date, int $stadiumNumber): ?array
    {
        $url = sprintf(self::URL_FORMAT, $date->format('Ymd'));
        $crawler = $this->fetcher->get($url);

        if ($crawler === null) {
            return null;
        }

        if (
            $crawler->filter('h2.category-pagettl')->count() === 0
            || !str_contains($crawler->filter('h2.category-pagettl')->text('', false), '全選手コメント')
        ) {
            throw new UnexpectedPageException('The page skeleton is gone: ' . $url);
        }

        if ($crawler->filter('#js-global.hikaisai')->count() > 0) {
            return null;
        }

        if ($crawler->filter('table.com-table01')->count() === 0) {
            throw new UnexpectedPageException('The comment table is gone: ' . $url);
        }

        if ($crawler->filter(self::ROWS)->count() === 0) {
            return null;
        }

        if (!$this->hasExpectedHeaders($crawler)) {
            throw new UnexpectedPageException('The column layout has changed: ' . $url);
        }

        $pageDateSource = $this->pageDateSource($crawler);

        if ($pageDateSource === null) {
            return null;
        }

        $pageDate = CarbonImmutable::createFromFormat('Ymd', $pageDateSource)?->format('Y-m-d');

        if ($pageDate === null || $pageDate !== $date->format('Y-m-d')) {
            return null;
        }

        $racers = $this->racers($crawler);

        if ($racers === []) {
            throw new UnexpectedPageException('No racer row could be read: ' . $url);
        }

        return [
            'source' => 'karatsu',
            'url' => $url,
            'fetched_at' => CarbonImmutable::now('Asia/Tokyo')->format('Y-m-d H:i:s'),
            'date' => $date->format('Y-m-d'),
            'stadium_number' => $stadiumNumber,
            'page_date_source' => $pageDateSource,
            'page_date' => $pageDate,
            'missing_races' => null,
            'racers' => $racers,
        ];
    }

    /**
     * @param \Symfony\Component\DomCrawler\Crawler $crawler
     * @return bool
     */
    private function hasExpectedHeaders(Crawler $crawler): bool
    {
        $headers = [];

        foreach ($crawler->filter('table.com-table01 thead th') as $node) {
            $headers[] = Normalizer::text($node->textContent);
        }

        return count($headers) === 3
            && str_contains((string) $headers[0], '登番')
            && str_contains((string) $headers[1], 'コメント');
    }

    /**
     * @param \Symfony\Component\DomCrawler\Crawler $crawler
     * @return ?string
     */
    private function pageDateSource(Crawler $crawler): ?string
    {
        $anchor = $crawler->filter('a.history-btn');

        if ($anchor->count() === 0) {
            return null;
        }

        $day = (string) $anchor->first()->attr('data-day');

        return preg_match('/^\d{8}$/', $day) === 1 ? $day : null;
    }

    /**
     * @param \Symfony\Component\DomCrawler\Crawler $crawler
     * @return array<int, RacerCommentRacer>
     */
    private function racers(Crawler $crawler): array
    {
        $racers = [];

        foreach ($crawler->filter(self::ROWS) as $node) {
            $row = new Crawler($node);
            $cell = $row->filter('td.col1');
            $badge = $cell->filter('span.toban-kyu');

            if ($cell->count() === 0 || $badge->count() === 0) {
                continue;
            }

            $badgeText = $badge->first()->text('', false);

            if (preg_match('/(\d{4})\s*\/\s*(\S+)/u', $badgeText, $matches) !== 1) {
                continue;
            }

            $number = Normalizer::number($matches[1]);

            if ($number === null) {
                continue;
            }

            $name = str_replace($badgeText, '', $cell->first()->text('', false));

            $racers[$number] = [
                'number_source' => $matches[1],
                'number' => $number,
                'name' => Normalizer::name($name),
                'rank_source' => $matches[2],
                'rank_number' => Normalizer::rankNumber($matches[2]),
                'comments' => $this->comments($row->filter('td.col2')),
            ];
        }

        return $racers;
    }

    /**
     * @param \Symfony\Component\DomCrawler\Crawler $cell
     * @return list<RacerComment>
     */
    private function comments(Crawler $cell): array
    {
        $comments = [];
        $previousDayRead = false;

        $root = $cell->getNode(0);

        foreach ($cell->filter('*') as $node) {
            $class = $node instanceof \DOMElement ? $node->getAttribute('class') : '';
            $accent = str_contains($class, 'u-accent');
            $isComment = $node->nodeName === 'p' && in_array('zComment', preg_split('/\s+/', $class) ?: [], true);

            if ($accent) {
                if ($this->hasAccentAncestor($node, $root)) {
                    continue;
                }

                $label = ['直前', 'same_day'];
                $html = (new Crawler($node))->html();
            } elseif ($isComment && !$previousDayRead) {
                $label = ['前日', 'previous_day'];
                $html = $this->htmlWithoutAccent($node);
                $previousDayRead = true;
            } else {
                continue;
            }

            $text = Normalizer::multiline($html);

            if ($text === '') {
                continue;
            }

            $timeSource = null;
            $time = null;

            if ($accent && preg_match('/[（(]\s*(\d{1,2}[：:]\d{2})\s*現在\s*[）)]\s*$/u', $text, $matches) === 1) {
                $timeSource = $matches[0];
                $time = Normalizer::time($matches[1]);
                $text = trim(substr($text, 0, -strlen($matches[0])));

                if ($text === '') {
                    continue;
                }
            }

            $comments[] = [
                'label_source' => $label[0],
                'label' => $label[1],
                'text' => $text,
                'time_source' => $timeSource,
                'time' => $time,
            ];
        }

        return $comments;
    }

    /**
     * @param \DOMNode $node
     * @param ?\DOMNode $root
     * @return bool
     */
    private function hasAccentAncestor(\DOMNode $node, ?\DOMNode $root): bool
    {
        for ($parent = $node->parentNode; $parent !== null && ($root === null || !$parent->isSameNode($root)); $parent = $parent->parentNode) {
            if ($parent instanceof \DOMElement && str_contains($parent->getAttribute('class'), 'u-accent')) {
                return true;
            }
        }

        return false;
    }

    /**
     * @param \DOMNode $node
     * @return string
     */
    private function htmlWithoutAccent(\DOMNode $node): string
    {
        $copy = $node->cloneNode(true);

        if (!$copy instanceof \DOMElement) {
            return '';
        }

        $doomed = [];

        $descendants = $copy->getElementsByTagName('*');

        for ($i = 0; $i < $descendants->length; $i++) {
            $child = $descendants->item($i);

            if ($child instanceof \DOMElement && str_contains($child->getAttribute('class'), 'u-accent')) {
                $doomed[] = $child;
            }
        }

        foreach ($doomed as $child) {
            $child->parentNode?->removeChild($child);
        }

        return (new Crawler($copy))->html();
    }
}
