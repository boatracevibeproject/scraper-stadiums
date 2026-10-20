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
 * Reads the all-racers comment page of the Omura official forecast site.
 *
 * @psalm-import-type RacerComment from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentRacer from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentsResult from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 *
 * @author shimomo
 */
final class OmuraSource implements RacerCommentSource
{
    public const string URL_FORMAT = 'https://www.omurakyotei.jp/yosou/comment.php?day=%s';

    private const array HEADERS = ['選手名', 'コメント', 'モーター', '過去コメント'];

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
            key: 'omura',
            kind: Kind::RacerComments,
            stadiumNumbers: [24],
            hosts: [24 => 'www.omurakyotei.jp'],
            archive: Archive::currentMeeting(),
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
            $crawler->filter('#tblcomment')->count() === 0
            || $crawler->filter('h1')->count() === 0
            || !str_contains($crawler->filter('h1')->text(), '全選手コメント')
        ) {
            throw new UnexpectedPageException('The page skeleton is gone: ' . $url);
        }

        if ($this->headers($crawler) !== self::HEADERS) {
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

        if ($crawler->filterXPath('//table[@id="tblcomment"]//tr[td]')->count() === 0) {
            return null;
        }

        $racers = $this->racers($crawler);

        if ($racers === []) {
            throw new UnexpectedPageException('No racer row could be read: ' . $url);
        }

        return [
            'source' => 'omura',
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
     * @return list<?string>
     */
    private function headers(Crawler $crawler): array
    {
        $headers = [];

        foreach ($crawler->filter('#tblcomment th') as $node) {
            $headers[] = Normalizer::text($node->textContent);
        }

        return $headers;
    }

    /**
     * @param \Symfony\Component\DomCrawler\Crawler $crawler
     * @return ?string
     */
    private function pageDateSource(Crawler $crawler): ?string
    {
        $anchor = $crawler->filter('a[href*="comment_past.php?day="]');

        if ($anchor->count() === 0) {
            return null;
        }

        $href = (string) $anchor->first()->attr('href');

        return preg_match('/day=(\d{8})/', $href, $matches) === 1 ? $matches[1] : null;
    }

    /**
     * @param \Symfony\Component\DomCrawler\Crawler $crawler
     * @return array<int, RacerCommentRacer>
     */
    private function racers(Crawler $crawler): array
    {
        $racers = [];

        foreach ($crawler->filter('#tblcomment tr') as $node) {
            $row = new Crawler($node);
            $anchor = $row->filter('a[href*="toban="]');

            if ($anchor->count() === 0) {
                continue;
            }

            $href = (string) $anchor->first()->attr('href');

            if (preg_match('/toban=(\d{4})/', $href, $matches) !== 1) {
                continue;
            }

            $number = Normalizer::number($matches[1]);

            if ($number === null) {
                continue;
            }

            $cells = $row->filter('td');

            $racers[$number] = [
                'number_source' => $matches[1],
                'number' => $number,
                'name' => Normalizer::name($anchor->first()->text('', false)),
                'rank_source' => null,
                'rank_number' => null,
                'comments' => $cells->count() > 1 ? $this->comments($cells->eq(1)->html()) : [],
            ];
        }

        return $racers;
    }

    /**
     * @param string $html
     * @return list<RacerComment>
     */
    private function comments(string $html): array
    {
        $parts = preg_split('/<font\s+color=["\']?red["\']?>/iu', $html, 2);
        $before = $parts === false ? $html : $parts[0];
        $after = $parts[1] ?? null;
        $comments = [];

        $base = Normalizer::multiline($before);

        if ($base !== '') {
            $comments[] = [
                'label_source' => null,
                'label' => 'previous_day',
                'text' => $base,
                'time_source' => null,
                'time' => null,
            ];
        }

        if ($after !== null) {
            $inner = explode('</font>', $after, 2)[0];
            $text = Normalizer::multiline($inner);

            if ($text !== '') {
                $comments[] = $this->update($text);
            }
        }

        return $comments;
    }

    /**
     * @param string $text
     * @return RacerComment
     */
    private function update(string $text): array
    {
        if (preg_match('/^(レース後)?「?(.*?)」?\s*(\[(\d{1,2}:\d{2})\])\s*$/su', $text, $m) !== 1) {
            return [
                'label_source' => null,
                'label' => 'same_day',
                'text' => $text,
                'time_source' => null,
                'time' => null,
            ];
        }

        $afterRace = $m[1] !== '';

        return [
            'label_source' => $afterRace ? $m[1] : null,
            'label' => $afterRace ? 'after_race' : 'same_day',
            'text' => trim($m[2]),
            'time_source' => $m[3],
            'time' => Normalizer::time($m[3]),
        ];
    }
}
