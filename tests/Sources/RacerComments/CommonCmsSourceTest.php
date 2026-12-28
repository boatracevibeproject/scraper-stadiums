<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\Sources\RacerComments;

use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\Retry\RetryPolicy;
use BVP\Scraper\Stadiums\Sources\RacerComments\AmagasakiSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\CommonCmsSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\FukuokaSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\HamanakoSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\MikuniSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\NarutoSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\ShimonosekiSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\TokonameSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\TokuyamaSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\TsuSource;
use BVP\Scraper\Stadiums\Tests\AssertsUnexpectedPage;
use BVP\Scraper\Stadiums\Tests\MockBrowser;
use BVP\Scraper\Stadiums\Tests\NullRateLimiter;
use Carbon\Carbon;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\TestWith;
use PHPUnit\Framework\TestCase;

/**
 * Each stadium is read from two saved race pages of one day, race 1 and another
 * race with a racer of race 1 in it. The other ten races answer 404.
 *
 * @author shimomo
 */
final class CommonCmsSourceTest extends TestCase
{
    use AssertsUnexpectedPage;

    /**
     * @return array<string, array{class-string<CommonCmsSource>, string, int, string, ?string, list<int>, int, array{int, string, string, int}, list<array{?string, ?string, string}>}>
     */
    public static function days(): array
    {
        return [
            'hamanako: the 当日 comment differs by race' => [
                HamanakoSource::class, '20261224', 9, '20261227', '20261224',
                [3718, 3583, 3653, 3885, 4082, 4529], 11,
                [3653, '品川 賢次', 'B2', 4],
                [
                    ['前日', 'previous_day', '足はバランスが取れて悪くない。まだ引き出し切れてない。'],
                    ['当日', 'same_day', 'スリット付近は少し伸びていく感じがあった。悪くない。'],
                    ['当日', 'same_day', '板が付いても悪くないけど、引き出せていないですね。しっかり合えばもっと出ると思う。'],
                ],
            ],
            'tokoname: a racer takes two rows, and the second race page has the words after the first race' => [
                TokonameSource::class, '20261227', 9, '20261229', '20261227',
                [4331, 4173, 3869, 3313, 3539, 5371], 10,
                [4331, '三好 勇人', 'A2', 2],
                [
                    ['直前', 'same_day', '（特訓後）さすがに今日の水面では何も分からないですね。事故がないようにいきます。'],
                    ['前日', 'previous_day', '安定板がついても回転は大丈夫。足は良くも悪くもなくて、いままでは取りこぼしていただけ。今日は着が取れた。'],
                    ['（１レース後）', 'after_race', '（１レース後）Ｓの分ですね。岡谷選手や本吉選手の方が良さそうでした。足は普通だと思います。下がるとかじゃないんですが…。後半？もう何もしないです、多分…。'],
                ],
            ],
            'tsu: the name has no link' => [
                TsuSource::class, '20261224', 7, '20261227', '2026/12/24',
                [3944, 5362, 4201, 4407, 4652, 5346], 11,
                [4652, '酒見 峻介', 'B1', 3],
                [[null, 'previous_day', '思っていたより回ってました。伸びてるという感じはなくて行き足がいいですね']],
            ],
            'tsu: a note by the reporter gets no label' => [
                TsuSource::class, '20261224', 7, '20261227', '2026/12/24',
                [3944, 5362, 4201, 4407, 4652, 5346], 11,
                [3661, '柳瀬 興志', 'A2', 2],
                [['（気配）', null, '（気配）５日目はキャブ交換。回り足は悪くなさそうも、他の足はもう少し欲しい所']],
            ],
            'mikuni: the history in the same cell is left out' => [
                MikuniSource::class, '20261228', 8, '20261230', '2026/12/28',
                [3499, 5047, 4440, 3579, 5333, 5473], 11,
                [5473, '竹田 采実', 'B2', 4],
                [[null, 'previous_day', '板が付いて足が悪くなりました']],
            ],
            'amagasaki: the tag is broken over two lines' => [
                AmagasakiSource::class, '20261227', 8, '20261229', '2026/12/27',
                [3797, 3315, 4520, 4248, 4557, 5208], 10,
                [4557, '松尾 光広', 'B1', 3],
                [
                    ['前日', 'previous_day', '気温が下がって回転が上がる感じは上向き。グリップ感がアップした'],
                    ['（記者の目）', null, '（記者の目）とりたてて強調部分はなく'],
                    ['（１走後）', 'after_race', '（１走後）よくなかったですね。マイ過ぎていた。後半はペラがちょうど合うはず'],
                ],
            ],
            'naruto: the page does not name its day' => [
                NarutoSource::class, '20261228', 9, '20261227', null,
                [3304, 3587, 5143, 3866, 4116, 4846], 11,
                [4846, '佐藤 駿介', 'B1', 3],
                [[null, 'previous_day', '伸びはいいがターン足はよく分からない']],
            ],
            'tokuyama: the tide table names the day' => [
                TokuyamaSource::class, '20261228', 9, '20261229', '2026年12月28日',
                [4822, 3357, 5351, 4694, 4650, 3202], 11,
                [4694, '高田 綾', 'B1', 3],
                [[null, 'previous_day', '乗りにくいし行き足も良くなかった。']],
            ],
            'shimonoseki' => [
                ShimonosekiSource::class, '20261224', 7, '20261227', '2026/12/24',
                [4589, 4603, 4543, 5140, 4896, 5485], 10,
                [4603, '谷川 将太', 'B1', 3],
                [[null, 'previous_day', '進出戦が今節で一番良かった。このメンバーに入っても引けは取らなかった。']],
            ],
            'fukuoka: the comment is in the third row of the racer' => [
                FukuokaSource::class, '20261228', 7, '20261224', '2026/12/28',
                [4436, 3989, 3467, 5014, 3523, 5426], 11,
                [5426, '甲斐 貴大', 'B2', 4],
                [[null, 'previous_day', '回り過ぎの体感で、ターンで滑っていた。']],
            ],
        ];
    }

    /**
     * @return array<string, array{class-string<CommonCmsSource>, string}>
     */
    public static function closedDays(): array
    {
        return array_map(static fn(array $day): array => [$day[0], $day[3]], self::days());
    }

    /**
     * @return array<string, array{class-string<CommonCmsSource>, string}>
     */
    public static function raceDays(): array
    {
        return array_map(static fn(array $day): array => [$day[0], $day[1]], self::days());
    }

    /**
     * @param class-string<CommonCmsSource> $class
     * @param string $day
     * @param int $secondRace
     * @param string $closedDay
     * @param ?string $pageDateSource
     * @param list<int> $firstRace
     * @param int $count
     * @param array{int, string, string, int} $racer
     * @param list<array{?string, ?string, string}> $comments
     */
    #[DataProvider('days')]
    public function testReadsADay(string $class, string $day, int $secondRace, string $closedDay, ?string $pageDateSource, array $firstRace, int $count, array $racer, array $comments): void
    {
        [$key, $stadiumNumber] = $this->identity($class);
        $r = $this->source($class, $this->day($class, $day, [
            1 => "$key-$day-1.html",
            $secondRace => "$key-$day-$secondRace.html",
        ]))->scrapeDay(Carbon::parse($day), $stadiumNumber);

        $this->assertNotNull($r);
        $this->assertSame($key, $r['source']);
        $this->assertSame($this->url($class, $day, 1), $r['url']);
        $this->assertSame($stadiumNumber, $r['stadium_number']);
        $this->assertSame($pageDateSource, $r['page_date_source']);
        $this->assertSame($pageDateSource === null ? null : Carbon::parse($day)->format('Y-m-d'), $r['page_date']);
        $this->assertSame(array_values(array_diff(range(1, 12), [1, $secondRace])), $r['missing_races']);
        $this->assertSame($firstRace, array_slice(array_keys($r['racers']), 0, 6));
        $this->assertCount($count, $r['racers']);

        [$number, $name, $rank, $rankNumber] = $racer;
        $this->assertSame([
            'number_source' => (string) $number,
            'number' => $number,
            'name' => $name,
            'rank_source' => $rank,
            'rank_number' => $rankNumber,
            'comments' => array_map(static fn(array $comment): array => [
                'label_source' => $comment[0],
                'label' => $comment[1],
                'text' => $comment[2],
                'time_source' => null,
                'time' => null,
            ], $comments),
        ], $r['racers'][$number]);

        foreach ($r['racers'] as $x) {
            $this->assertNotNull($x['name']);
            $this->assertNotNull($x['rank_number']);
            $this->assertNotSame([], $x['comments']);
        }
    }

    /**
     * @param class-string<CommonCmsSource> $class
     * @param string $closedDay
     */
    #[DataProvider('closedDays')]
    public function testReturnsNullAfterOneRequestOnANonRaceDay(string $class, string $closedDay): void
    {
        [$key, $stadiumNumber] = $this->identity($class);

        // Only race 1 is mapped: asking for race 2 would fail the test.
        $source = $this->source($class, [$this->url($class, $closedDay, 1) => "$key-$closedDay-1.html"]);

        $this->assertNull($source->scrapeDay(Carbon::parse($closedDay), $stadiumNumber));
    }

    /**
     * @param class-string<CommonCmsSource> $class
     * @param string $day
     */
    #[DataProvider('raceDays')]
    public function testDoesNotPassOffThePageOfAnotherDay(string $class, string $day): void
    {
        [$key, $stadiumNumber] = $this->identity($class);
        $descriptor = $class::descriptor();

        // The comment histories hold entries of the days around the one shown.
        foreach ([-1, 1] as $days) {
            $asked = Carbon::parse($day)->addDays($days);

            if (!$descriptor->datedPage) {
                // The page gives nothing to check, so the descriptor must keep other days from being asked for.
                $this->assertFalse($descriptor->archive->covers($asked, Carbon::parse($day)));

                continue;
            }

            $pages = $this->day($class, $asked->format('Ymd'), array_fill(1, 12, "$key-$day-1.html"));

            $this->assertNull($this->source($class, $pages)->scrapeDay($asked, $stadiumNumber));
        }
    }

    /**
     * @param class-string<CommonCmsSource> $class
     * @param string $day
     */
    #[DataProvider('raceDays')]
    public function testThrowsWhenNoPageHasTheTable(string $class, string $day): void
    {
        [, $stadiumNumber] = $this->identity($class);
        $source = $this->source($class, $this->day($class, $day, array_fill(1, 12, 'maintenance.html')));

        $this->assertUnexpectedPage('The page skeleton is gone', fn(): ?array => $source->scrapeDay(Carbon::parse($day), $stadiumNumber));
    }

    /**
     * @param class-string<CommonCmsSource> $class
     * @param string $day
     * @param string $mark The markup that names the day.
     */
    #[TestWith([HamanakoSource::class, '20261224', 'tab_nthday_item'], 'a day tab')]
    #[TestWith([TokuyamaSource::class, '20261228', 'tide_ttl'], 'the tide table')]
    #[TestWith([MikuniSource::class, '20261228', 'comment_history'], 'the comment histories')]
    public function testThrowsWhenCommentsAreShownWithoutADay(string $class, string $day, string $mark): void
    {
        [$key, $stadiumNumber] = $this->identity($class);
        $html = (string) file_get_contents(__DIR__ . "/../../fixtures/$key-$day-1.html");

        $this->assertStringContainsString($mark, $html);

        $source = $this->source($class, $this->day($class, $day, array_fill(1, 12, ['html' => str_replace($mark, 'renamed', $html)])));

        $this->assertUnexpectedPage('The page no longer names its day', fn(): ?array => $source->scrapeDay(Carbon::parse($day), $stadiumNumber));
    }

    public function testThrowsWhenTheColumnsHaveChanged(): void
    {
        // The race card of Mikuni in place of that of Naruto: the same table with other columns.
        $source = $this->source(NarutoSource::class, $this->day(NarutoSource::class, '20261228', array_fill(1, 12, 'mikuni-20261228-1.html')));

        $this->assertUnexpectedPage('The column layout has changed', fn(): ?array => $source->scrapeDay(Carbon::parse('2026-12-28'), 14));
    }

    /**
     * @param class-string<CommonCmsSource> $class
     * @param array<string, string|array{status: int}|array{html: string}> $fixtures
     * @return CommonCmsSource
     */
    private function source(string $class, array $fixtures): CommonCmsSource
    {
        return new $class(new Fetcher(MockBrowser::create($fixtures), new NullRateLimiter(), new RetryPolicy(1, 0)));
    }

    /**
     * @param class-string<CommonCmsSource> $class
     * @param string $day
     * @param array<int, string|array{html: string}> $pages
     * @return array<string, string|array{status: int}|array{html: string}>
     */
    private function day(string $class, string $day, array $pages): array
    {
        $fixtures = [];

        foreach (range(1, 12) as $race) {
            $fixtures[$this->url($class, $day, $race)] = $pages[$race] ?? ['status' => 404];
        }

        return $fixtures;
    }

    /**
     * @param class-string<CommonCmsSource> $class
     * @param string $day
     * @param int $race
     * @return string
     */
    private function url(string $class, string $day, int $race): string
    {
        /** @var string $format */
        $format = $class::URL_FORMAT;

        return sprintf($format, $day, $race);
    }

    /**
     * @param class-string<CommonCmsSource> $class
     * @return array{string, int}
     */
    private function identity(string $class): array
    {
        $descriptor = $class::descriptor();

        return [$descriptor->key, $descriptor->stadiumNumbers[0]];
    }
}
