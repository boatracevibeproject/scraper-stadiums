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
 * Reads the racer comment page of the Ashiya official PC site.
 *
 * The page shows today's comments only and notes that they are from the previous day.
 *
 * @psalm-import-type RacerComment from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentRacer from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentsResult from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 *
 * @author shimomo
 */
final class AshiyaSource implements RacerCommentSource
{
    public const string URL = 'https://www.boatrace-ashiya.com/modules/raceinfo/?page=index_racers_comment';

    private const string TABLE = 'table.par-table01';

    private const string ROWS = 'table.par-table01 tbody tr';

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
            key: 'ashiya',
            kind: Kind::RacerComments,
            stadiumNumbers: [21],
            hosts: [21 => 'www.boatrace-ashiya.com'],
            archive: Archive::todayOnly(),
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
        $url = self::URL;
        $crawler = $this->fetcher->get($url);

        if ($crawler === null) {
            return null;
        }

        if (
            $crawler->filter('h1')->count() === 0
            || !str_contains($crawler->filter('h1')->text('', false), '選手コメント')
            || $crawler->filter('.racers_comment')->count() === 0
        ) {
            throw new UnexpectedPageException('The page skeleton is gone: ' . $url);
        }

        if ($crawler->filter(self::TABLE)->count() === 0) {
            return null;
        }

        if (!$this->hasExpectedHeaders($crawler)) {
            throw new UnexpectedPageException('The column layout has changed: ' . $url);
        }

        if ($crawler->filter(self::ROWS)->count() === 0) {
            return null;
        }

        $day = $crawler->filter('dd.day.current span.item_day');
        $month = $this->currentMonth($crawler);

        if ($month === null || $day->count() === 0) {
            return null;
        }

        $monthText = Normalizer::text($month);
        $dayText = Normalizer::text($day->first()->text('', false));

        if (
            $monthText === null
            || $dayText === null
            || preg_match('/^\d{1,2}$/', $monthText) !== 1
            || preg_match('/^\d{1,2}$/', $dayText) !== 1
        ) {
            return null;
        }

        $pageDateSource = $monthText . '/' . $dayText;
        $pageDate = sprintf('%04d-%02d-%02d', (int) $date->format('Y'), (int) $monthText, (int) $dayText);

        if ($pageDate !== $date->format('Y-m-d')) {
            return null;
        }

        $racers = $this->racers($crawler);

        if ($racers === []) {
            throw new UnexpectedPageException('No racer row could be read: ' . $url);
        }

        return [
            'source' => 'ashiya',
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
     * @return ?string
     */
    private function currentMonth(Crawler $crawler): ?string
    {
        $current = $crawler->filter('dd.day.current');

        if ($current->count() === 0) {
            return null;
        }

        for ($node = $current->getNode(0)?->previousSibling; $node !== null; $node = $node->previousSibling) {
            if (
                $node instanceof \DOMElement
                && $node->nodeName === 'dt'
                && in_array('month', preg_split('/\s+/', $node->getAttribute('class')) ?: [], true)
            ) {
                return $node->textContent;
            }
        }

        return null;
    }

    /**
     * @param \Symfony\Component\DomCrawler\Crawler $crawler
     * @return bool
     */
    private function hasExpectedHeaders(Crawler $crawler): bool
    {
        $headers = [];

        foreach ($crawler->filter(self::TABLE . ' thead th') as $node) {
            $headers[] = Normalizer::text($node->textContent);
        }

        return $headers === ['登録番号', '選手名', '級別', 'コメント'];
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

            if ($cell->count() === 0) {
                continue;
            }

            $numberSource = Normalizer::text($cell->first()->text('', false));
            $number = Normalizer::number($numberSource);

            if ($numberSource === null || $number === null) {
                continue;
            }

            $rankSource = $row->filter('td.col3')->count() > 0
                ? Normalizer::text($row->filter('td.col3')->first()->text('', false))
                : null;

            $racers[$number] = [
                'number_source' => $numberSource,
                'number' => $number,
                'name' => Normalizer::name($row->filter('td.col2')->count() > 0 ? $row->filter('td.col2')->first()->text('', false) : ''),
                'rank_source' => $rankSource,
                'rank_number' => Normalizer::rankNumber($rankSource),
                'comments' => $this->comments($row),
            ];
        }

        return $racers;
    }

    /**
     * @param \Symfony\Component\DomCrawler\Crawler $row
     * @return list<RacerComment>
     */
    private function comments(Crawler $row): array
    {
        $paragraph = $row->filter('td.col4 p.zComment');

        if ($paragraph->count() === 0) {
            return [];
        }

        $text = Normalizer::multiline($paragraph->first()->html());

        if ($text === '') {
            return [];
        }

        return [[
            'label_source' => null,
            'label' => 'previous_day',
            'text' => $text,
            'time_source' => null,
            'time' => null,
        ]];
    }
}
