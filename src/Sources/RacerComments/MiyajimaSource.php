<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Sources\RacerComments;

use BVP\Scraper\Stadiums\Archive;
use BVP\Scraper\Stadiums\Contracts\RacerCommentSource;
use BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException;
use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\Kind;
use BVP\Scraper\Stadiums\Normalizers\Normalizer;
use BVP\Scraper\Stadiums\Pdf\PositionedText;
use BVP\Scraper\Stadiums\SourceDescriptor;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;

/**
 * Reads the racer comments in the forecast paper (PDF) of the Miyajima official site.
 *
 * The two pages hold the race cards of the day. A racer takes a band of two
 * lines, and the texts are told apart by where they are placed:
 *
 *     period  name  rank  …  first line of the comment
 *     number        age   …  second line of the comment
 *
 * @psalm-import-type Item from \BVP\Scraper\Stadiums\Pdf\PositionedText
 * @psalm-import-type RacerCommentRacer from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentsResult from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 *
 * @author shimomo
 */
final class MiyajimaSource implements RacerCommentSource
{
    public const string URL_FORMAT = 'https://www.boatrace-miyajima.com/yosousi/publication.php?mode=2&date=%s&save=1';

    private const array WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

    /** Where each column starts, in points from the left edge. */
    private const float NUMBER_X = 80.8;

    private const float NAME_X = 121.0;

    private const float RANK_X = 223.1;

    private const float COMMENT_X = 686.0;

    private const float COLUMN_TOLERANCE = 2.0;

    /** How far a band reaches from the baseline of the number. The bands are about 18.5 points apart. */
    private const float BAND_BELOW = 4.0;

    private const float BAND_ABOVE = 12.0;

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
            key: 'miyajima',
            kind: Kind::RacerComments,
            stadiumNumbers: [17],
            hosts: [17 => 'www.boatrace-miyajima.com'],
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
        $content = $this->fetcher->getContent($url);

        if ($content === null) {
            return null;
        }

        $pages = PositionedText::read($content, $url);
        $pageDateSource = $this->pageDateSource($pages);

        if ($pageDateSource === null) {
            throw new UnexpectedPageException('The paper no longer names its day: ' . $url);
        }

        if ($pageDateSource !== $date->format('n月j日') . '(' . self::WEEKDAYS[(int) $date->format('w')] . ')') {
            return null;
        }

        $racers = [];

        foreach ($pages as $page) {
            foreach ($this->racers($page, $url) as $number => $racer) {
                // A racer who runs twice is printed twice, with the same comment.
                $racers[$number] ??= $racer;
            }
        }

        // On a day without races the paper comes out with the frames alone.
        if ($racers === []) {
            return null;
        }

        return [
            'source' => 'miyajima',
            'url' => $url,
            'fetched_at' => CarbonImmutable::now('Asia/Tokyo')->format('Y-m-d H:i:s'),
            'date' => $date->format('Y-m-d'),
            'stadium_number' => $stadiumNumber,
            'page_date_source' => $pageDateSource,
            'page_date' => $date->format('Y-m-d'),
            'missing_races' => null,
            'racers' => $racers,
        ];
    }

    /**
     * @param list<list<Item>> $pages
     * @return ?string
     */
    private function pageDateSource(array $pages): ?string
    {
        foreach ($pages[0] ?? [] as $item) {
            $text = trim($item['text']);

            if (preg_match('/^\d{1,2}月\d{1,2}日\([日月火水木金土]\)$/u', $text) === 1) {
                return $text;
            }
        }

        return null;
    }

    /**
     * @param list<Item> $items
     * @param string $url
     * @return array<int, RacerCommentRacer>
     * @throws \BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException
     */
    private function racers(array $items, string $url): array
    {
        $racers = [];

        foreach ($this->column($items, self::NUMBER_X) as $item) {
            $numberSource = trim($item['text']);
            $number = Normalizer::number($numberSource);

            if ($number === null) {
                continue;
            }

            $name = null;

            foreach ($this->band($items, self::NAME_X, $item['y']) as $text) {
                $name ??= Normalizer::name($text);
            }

            $rankSource = null;

            foreach ($this->band($items, self::RANK_X, $item['y']) as $text) {
                if (Normalizer::rankNumber($text) !== null) {
                    $rankSource = Normalizer::text($text);
                }
            }

            if ($name === null || $rankSource === null) {
                throw new UnexpectedPageException('The column layout has changed: ' . $url);
            }

            // The paper wraps the words at the edge of the column, not where they pause.
            $text = Normalizer::multiline(implode('', $this->band($items, self::COMMENT_X, $item['y'])));

            $racers[$number] ??= [
                'number_source' => $numberSource,
                'number' => $number,
                'name' => $name,
                'rank_source' => $rankSource,
                'rank_number' => Normalizer::rankNumber($rankSource),
                'comments' => $text === '' ? [] : [CommentLabel::comment(null, 'previous_day', $text)],
            ];
        }

        return $racers;
    }

    /**
     * @param list<Item> $items
     * @param float $x
     * @return list<Item>
     */
    private function column(array $items, float $x): array
    {
        return array_values(array_filter(
            $items,
            static fn(array $item): bool => abs($item['x'] - $x) <= self::COLUMN_TOLERANCE,
        ));
    }

    /**
     * The texts of a column that stand in the band of one racer, from top to bottom.
     *
     * @param list<Item> $items
     * @param float $x
     * @param float $y
     * @return list<string>
     */
    private function band(array $items, float $x, float $y): array
    {
        $texts = array_filter(
            $this->column($items, $x),
            static fn(array $item): bool => $item['y'] > $y - self::BAND_BELOW && $item['y'] < $y + self::BAND_ABOVE,
        );

        usort($texts, static fn(array $a, array $b): int => $b['y'] <=> $a['y']);

        return array_column($texts, 'text');
    }
}
