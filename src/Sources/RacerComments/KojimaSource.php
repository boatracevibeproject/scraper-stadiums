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
use Carbon\CarbonInterface;
use Symfony\Component\DomCrawler\Crawler;

/**
 * Reads the racer comments in the race cards of the Kojima official site.
 *
 * The pages are overwritten every day and the race card does not name its day.
 * The start exhibition page beside it does, in the address of its video, so that
 * page is read first.
 *
 * @psalm-import-type RacerCommentRacer from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentsResult from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 *
 * @author shimomo
 */
final class KojimaSource implements RacerCommentSource
{
    public const string URL_FORMAT = 'https://www.kojimaboat.jp/asp/kyogi/16/pc/syusso01%02d.htm';

    public const string DATE_URL = 'https://www.kojimaboat.jp/asp/kyogi/16/pc/st0101.htm';

    private const string CLOSED = 'ただいまデータはございません';

    private const string TABLE = 'table.table_yoso4';

    private const array HEADERS = [
        '印', '枠番', '選手名 登番/支部/年齢/体重', '級別', 'モーター', 'ボート', 'モーター評価', '選手コメント', 'NO. 2連率', '出足', '伸び足',
    ];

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
            key: 'kojima',
            kind: Kind::RacerComments,
            stadiumNumbers: [16],
            hosts: [16 => 'www.kojimaboat.jp'],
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
        $pageDateSource = $this->pageDateSource();

        if ($pageDateSource === null || $pageDateSource !== $date->format('Ymd')) {
            return null;
        }

        return RaceLoop::run(
            'kojima',
            sprintf(self::URL_FORMAT, 1),
            $date,
            $stadiumNumber,
            fn(int $race): RaceReading => $this->race(sprintf(self::URL_FORMAT, $race), $pageDateSource),
        );
    }

    /**
     * @return ?string
     * @throws \BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException
     */
    private function pageDateSource(): ?string
    {
        $crawler = $this->fetcher->get(self::DATE_URL);

        if ($crawler === null || str_contains($crawler->filter('body')->text('', false), self::CLOSED)) {
            return null;
        }

        $video = $crawler->filter('div.tenji_r iframe[src*="raceDate="]');

        if (
            $video->count() === 0
            || preg_match('/[?&]raceDate=(\d{8})(?!\d)/', (string) $video->first()->attr('src'), $matches) !== 1
        ) {
            throw new UnexpectedPageException('The page no longer names its day: ' . self::DATE_URL);
        }

        return $matches[1];
    }

    /**
     * @param string $url
     * @param string $pageDateSource
     * @return \BVP\Scraper\Stadiums\Sources\RacerComments\RaceReading
     * @throws \BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException
     */
    private function race(string $url, string $pageDateSource): RaceReading
    {
        $crawler = $this->fetcher->get($url);

        if ($crawler === null) {
            return RaceReading::missing();
        }

        $table = $crawler->filter(self::TABLE);

        if ($table->count() === 0) {
            if (str_contains($crawler->filter('body')->text('', false), self::CLOSED)) {
                return RaceReading::missing();
            }

            throw new UnexpectedPageException('The page skeleton is gone: ' . $url);
        }

        $headers = [];

        foreach ($table->first()->filter('thead th') as $node) {
            $headers[] = trim(preg_replace('/\s+/u', ' ', $node->textContent) ?? '');
        }

        if ($headers !== self::HEADERS) {
            throw new UnexpectedPageException('The column layout has changed: ' . $url);
        }

        $racers = $this->racers($table->first());

        if ($racers === []) {
            throw new UnexpectedPageException('No racer row could be read: ' . $url);
        }

        return RaceReading::of($racers, $pageDateSource);
    }

    /**
     * @param \Symfony\Component\DomCrawler\Crawler $table
     * @return array<int, RacerCommentRacer>
     */
    private function racers(Crawler $table): array
    {
        $racers = [];

        foreach ($table->filter('tbody tr') as $node) {
            $row = new Crawler($node);
            $anchor = $row->filter('td.racer_name a[href*="toban="]');

            if (
                $anchor->count() === 0
                || preg_match('/toban=(\d{4})(?!\d)/', (string) $anchor->first()->attr('href'), $matches) !== 1
            ) {
                continue;
            }

            $number = Normalizer::number($matches[1]);

            if ($number === null) {
                continue;
            }

            $rank = $row->filter('td.racer_name + td');
            $rankSource = $rank->count() > 0 ? Normalizer::text(trim($rank->first()->text('', false))) : null;
            $text = Normalizer::multiline($row->filter('td')->last()->html());

            $racers[$number] = [
                'number_source' => $matches[1],
                'number' => $number,
                'name' => Normalizer::name($anchor->first()->text('', false)),
                'rank_source' => $rankSource,
                'rank_number' => Normalizer::rankNumber($rankSource),
                'comments' => $text === '' ? [] : [CommentLabel::comment(null, 'previous_day', $text)],
            ];
        }

        return $racers;
    }
}
