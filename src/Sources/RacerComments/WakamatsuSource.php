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
 * Reads the racer comments of the Wakamatsu official site.
 *
 * The site shows them in the race card of each race, so a day is read race by
 * race and the racers are merged by registration number. A race that cannot be
 * read is skipped and listed in missing_races.
 *
 * @psalm-import-type RacerComment from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentRacer from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentsResult from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 *
 * @author shimomo
 */
final class WakamatsuSource implements RacerCommentSource
{
    public const string URL_FORMAT = 'https://www.wmb.jp/modules/yosou/group-syussou.php?day=%s&race=%d&if=1';

    private const int RACES = 12;

    private const string TABLE = 'table.par-table01.syussou';

    private const string CLOSED = '次節開催までしばらくお待ちください';

    private const string PENDING = '更新までしばらくお待ちください';

    private const array HEADERS = [
        '記者印', 'JLC印', '枠', '級別/登録番号選手名支部/出身地/年齢', 'FL', '平均ST', '全国', '当地',
        'モーター', 'ボート', '選手コメント', 'モーター評価', '早見', '勝率 / 2連対率', 'No / 2連対率',
    ];

    private const array LABELS = ['前日' => 'previous_day', '直前' => 'same_day'];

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
            key: 'wakamatsu',
            kind: Kind::RacerComments,
            stadiumNumbers: [20],
            hosts: [20 => 'www.wmb.jp'],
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
        $racers = [];
        $missingRaces = [];
        $failure = null;
        $pageDateSource = null;

        foreach (range(1, self::RACES) as $race) {
            $url = sprintf(self::URL_FORMAT, $date->format('Ymd'), $race);

            try {
                $crawler = $this->fetcher->get($url);

                if ($crawler === null) {
                    $missingRaces[] = $race;
                    continue;
                }

                $text = $crawler->filter('body')->text('', false);

                if (str_contains($text, self::CLOSED)) {
                    return null;
                }

                if (str_contains($text, self::PENDING)) {
                    $missingRaces[] = $race;
                    continue;
                }

                if ($crawler->filter(self::TABLE)->count() === 0) {
                    throw new UnexpectedPageException('The page skeleton is gone: ' . $url);
                }

                $pageDateSource = $this->pageDateSource($crawler);

                if ($pageDateSource === null || $pageDateSource !== $date->format('Ymd')) {
                    return null;
                }

                if ($this->headers($crawler) !== self::HEADERS) {
                    throw new UnexpectedPageException('The column layout has changed: ' . $url);
                }

                $raceRacers = $this->racers($crawler);

                if ($raceRacers === []) {
                    throw new UnexpectedPageException('No racer row could be read: ' . $url);
                }
            } catch (UnexpectedPageException $exception) {
                $failure ??= $exception;
                $missingRaces[] = $race;
                continue;
            }

            $racers = $this->merge($racers, $raceRacers);
        }

        if ($racers === []) {
            if ($failure !== null) {
                throw $failure;
            }

            return null;
        }

        return [
            'source' => 'wakamatsu',
            'url' => sprintf(self::URL_FORMAT, $date->format('Ymd'), 1),
            'fetched_at' => CarbonImmutable::now('Asia/Tokyo')->format('Y-m-d H:i:s'),
            'date' => $date->format('Y-m-d'),
            'stadium_number' => $stadiumNumber,
            'page_date_source' => $pageDateSource,
            'page_date' => $date->format('Y-m-d'),
            'missing_races' => $missingRaces,
            'racers' => $racers,
        ];
    }

    /**
     * The page names its day in the day tabs that an inline script writes into the parent page.
     *
     * @param \Symfony\Component\DomCrawler\Crawler $crawler
     * @return ?string
     */
    private function pageDateSource(Crawler $crawler): ?string
    {
        foreach ($crawler->filter('script') as $node) {
            if (preg_match('/tab_nthday_item\b[^"]*\bcurrent\b[^"]*"\s+day=\\\\?"(\d{8})/', $node->textContent, $matches) === 1) {
                return $matches[1];
            }
        }

        return null;
    }

    /**
     * @param \Symfony\Component\DomCrawler\Crawler $crawler
     * @return list<?string>
     */
    private function headers(Crawler $crawler): array
    {
        $headers = [];

        foreach ($crawler->filter(self::TABLE . ' thead th') as $node) {
            $headers[] = Normalizer::text($node->textContent);
        }

        return $headers;
    }

    /**
     * @param \Symfony\Component\DomCrawler\Crawler $crawler
     * @return array<int, RacerCommentRacer>
     */
    private function racers(Crawler $crawler): array
    {
        $racers = [];

        foreach ($crawler->filter(self::TABLE . ' tr') as $node) {
            $row = new Crawler($node);
            $anchor = $row->filter('li.com-rname a[href*="toban="]');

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

            $rank = $row->filter('li.com-toban span.par-ico_kyubetu');
            $rankSource = $rank->count() > 0 ? Normalizer::text($rank->first()->text('', false)) : null;

            $racers[$number] = [
                'number_source' => $matches[1],
                'number' => $number,
                'name' => Normalizer::name($anchor->first()->text('', false)),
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
        $comments = [];

        foreach ($row->filter('td.col10_comment tr') as $node) {
            $line = new Crawler($node);
            $body = $line->filter('div.comment_text');

            if ($body->count() === 0) {
                continue;
            }

            $text = Normalizer::multiline($body->first()->html());

            if ($text === '') {
                continue;
            }

            $tag = $line->filter('span.par-ico_comment_tag');
            $labelSource = $tag->count() > 0 ? Normalizer::text($tag->first()->text('', false)) : null;

            $comments[] = [
                'label_source' => $labelSource,
                'label' => $labelSource !== null ? self::LABELS[$labelSource] ?? null : null,
                'text' => $text,
                'time_source' => null,
                'time' => null,
            ];
        }

        return $comments;
    }

    /**
     * Adds the racers of one race, keeping the first-seen order and dropping comments already held.
     *
     * @param array<int, RacerCommentRacer> $racers
     * @param array<int, RacerCommentRacer> $raceRacers
     * @return array<int, RacerCommentRacer>
     */
    private function merge(array $racers, array $raceRacers): array
    {
        foreach ($raceRacers as $number => $racer) {
            if (!array_key_exists($number, $racers)) {
                $racers[$number] = $racer;
                continue;
            }

            foreach ($racer['comments'] as $comment) {
                if (!in_array($comment, $racers[$number]['comments'], true)) {
                    $racers[$number]['comments'][] = $comment;
                }
            }
        }

        return $racers;
    }
}
