<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\Sources\RacerComments;

use BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException;
use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\Retry\RetryPolicy;
use BVP\Scraper\Stadiums\Sources\RacerComments\WakamatsuSource;
use BVP\Scraper\Stadiums\Tests\MockBrowser;
use BVP\Scraper\Stadiums\Tests\NullRateLimiter;
use Carbon\Carbon;
use PHPUnit\Framework\TestCase;

/**
 * @author shimomo
 */
final class WakamatsuSourceTest extends TestCase
{
    private const string URL = 'https://www.wmb.jp/modules/yosou/group-syussou.php?day=%s&race=%d&if=1';

    /**
     * @param array<string, string|array{status: int}> $fixtures
     * @return \BVP\Scraper\Stadiums\Sources\RacerComments\WakamatsuSource
     */
    private function source(array $fixtures): WakamatsuSource
    {
        return new WakamatsuSource(new Fetcher(MockBrowser::create($fixtures), new NullRateLimiter(), new RetryPolicy(1, 0)));
    }

    /**
     * Maps the twelve race pages of 2026-10-15, with the given races replaced.
     *
     * @param array<int, string|array{status: int}> $overrides
     * @return array<string, string|array{status: int}>
     */
    private function day15(array $overrides = []): array
    {
        $fixtures = [];

        foreach (range(1, 12) as $race) {
            $fixtures[sprintf(self::URL, '20261015', $race)] = $overrides[$race] ?? sprintf('wakamatsu-20261015-%d.html', $race);
        }

        return $fixtures;
    }

    /**
     * @param string|array{status: int} $entry
     * @return array<int, string|array{status: int}>
     */
    private function everyRace(string|array $entry): array
    {
        return array_fill(1, 12, $entry);
    }

    public function testMergesTheTwelveRacesIntoOneEntryPerRacer(): void
    {
        $r = $this->source($this->day15())->scrapeDay(Carbon::parse('2026-10-15'), 20);

        $this->assertNotNull($r);
        $this->assertSame('wakamatsu', $r['source']);
        $this->assertSame('https://www.wmb.jp/modules/yosou/group-syussou.php?day=20261015&race=1&if=1', $r['url']);
        $this->assertSame('2026-10-15', $r['date']);
        $this->assertSame(20, $r['stadium_number']);
        $this->assertSame('20261015', $r['page_date_source']);
        $this->assertSame('2026-10-15', $r['page_date']);
        $this->assertSame([], $r['missing_races']);
        $this->assertSame(1, preg_match('/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/', $r['fetched_at']));
        $this->assertCount(45, $r['racers']);
        $this->assertSame([5078, 5198, 5297, 4893, 5446, 5140], array_slice(array_keys($r['racers']), 0, 6));

        // 5198 runs in races 1 and 7; the two pages carry the same pair of comments.
        $x = $r['racers'][5198];
        $this->assertSame('5198', $x['number_source']);
        $this->assertSame('奥村 明日香', $x['name']);
        $this->assertSame('B1', $x['rank_source']);
        $this->assertSame(3, $x['rank_number']);
        $this->assertSame([
            [
                'label_source' => '前日',
                'label' => 'previous_day',
                'text' => 'お盆の時より止めてはいるけど、なんか乗りづらい。',
                'time_source' => null,
                'time' => null,
            ],
            [
                'label_source' => '直前',
                'label' => 'same_day',
                'text' => '手前の乗りやすさはあったが、回った後とか当てた後は調整が必要。スリットの足も良くない。',
                'time_source' => null,
                'time' => null,
            ],
        ], $x['comments']);
    }

    public function testSkipsTheEmptySecondCommentRow(): void
    {
        $r = $this->source($this->day15())->scrapeDay(Carbon::parse('2026-10-15'), 20);

        $this->assertNotNull($r);
        $this->assertSame('B2', $r['racers'][5446]['rank_source']);
        $this->assertSame([[
            'label_source' => '前日',
            'label' => 'previous_day',
            'text' => '直線は良くなった。舟が向かないしターンが合ってない。',
            'time_source' => null,
            'time' => null,
        ]], $r['racers'][5446]['comments']);
    }

    public function testReturnsNullWithoutRequestingLaterRacesOnANonRaceDay(): void
    {
        // Only race 1 is mapped: asking for race 2 would fail the test.
        $source = $this->source([sprintf(self::URL, '20261020', 1) => 'wakamatsu-20261020-1.html']);

        $this->assertNull($source->scrapeDay(Carbon::parse('2026-10-20'), 20));
    }

    public function testReturnsNullWithoutRequestingLaterRacesWhenThePageNamesAnotherDay(): void
    {
        $source = $this->source([sprintf(self::URL, '20261016', 1) => 'wakamatsu-20261015-1.html']);

        $this->assertNull($source->scrapeDay(Carbon::parse('2026-10-16'), 20));
    }

    public function testReturnsTheRacesItCouldReadAndListsTheOthers(): void
    {
        $r = $this->source($this->day15([
            5 => ['status' => 500],
            7 => ['status' => 404],
            12 => 'wakamatsu-20261015-13.html',
        ]))->scrapeDay(Carbon::parse('2026-10-15'), 20);

        $this->assertNotNull($r);
        $this->assertSame([5, 7, 12], $r['missing_races']);
        $this->assertCount(40, $r['racers']);
        // 4900 runs only in races 5 and 12.
        $this->assertArrayNotHasKey(4900, $r['racers']);
        // 5198 lost race 7 but keeps what race 1 said.
        $this->assertCount(2, $r['racers'][5198]['comments']);
    }

    public function testTreatsARacePageThatNoLongerMatchesAsMissing(): void
    {
        $r = $this->source($this->day15([
            3 => 'wakamatsu-20261015-1-extra-column.html',
            4 => 'maintenance.html',
        ]))->scrapeDay(Carbon::parse('2026-10-15'), 20);

        $this->assertNotNull($r);
        $this->assertSame([3, 4], $r['missing_races']);
    }

    public function testThrowsWhenEveryRaceFailsToLoad(): void
    {
        $this->expectException(UnexpectedPageException::class);

        $this->source($this->day15($this->everyRace(['status' => 500])))->scrapeDay(Carbon::parse('2026-10-15'), 20);
    }

    public function testThrowsWhenEveryRacePageHasLostItsSkeleton(): void
    {
        $this->expectException(UnexpectedPageException::class);

        $this->source($this->day15($this->everyRace('maintenance.html')))->scrapeDay(Carbon::parse('2026-10-15'), 20);
    }

    public function testReturnsNullWhenNoRaceHasBeenPublished(): void
    {
        $this->assertNull(
            $this->source($this->day15($this->everyRace('wakamatsu-20261015-13.html')))->scrapeDay(Carbon::parse('2026-10-15'), 20)
        );
    }

    public function testReturnsNullWhenEveryRaceIsNotFound(): void
    {
        $this->assertNull(
            $this->source($this->day15($this->everyRace(['status' => 404])))->scrapeDay(Carbon::parse('2026-10-15'), 20)
        );
    }
}
