<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\Sources\RacerComments;

use BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException;
use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\Retry\RetryPolicy;
use BVP\Scraper\Stadiums\Sources\RacerComments\KaratsuSource;
use BVP\Scraper\Stadiums\Tests\MockBrowser;
use BVP\Scraper\Stadiums\Tests\NullRateLimiter;
use Carbon\Carbon;
use PHPUnit\Framework\TestCase;

/**
 * @author shimomo
 */
final class KaratsuSourceTest extends TestCase
{
    private const string URL_17 = 'https://www.boatrace-karatsu.jp/sp/index.php?page=raceinfo-racers_comment&day=20261017';

    private const string URL_18 = 'https://www.boatrace-karatsu.jp/sp/index.php?page=raceinfo-racers_comment&day=20261018';

    private const string URL_19 = 'https://www.boatrace-karatsu.jp/sp/index.php?page=raceinfo-racers_comment&day=20261019';

    /**
     * @param array<string, string|array{status: int}> $fixtures
     * @return \BVP\Scraper\Stadiums\Sources\RacerComments\KaratsuSource
     */
    private function source(array $fixtures): KaratsuSource
    {
        return new KaratsuSource(new Fetcher(MockBrowser::create($fixtures), new NullRateLimiter(), new RetryPolicy(1, 0)));
    }

    public function testReadsEveryRacerWithRankAndPreviousDayComment(): void
    {
        $r = $this->source([self::URL_18 => 'karatsu-20261018.html'])->scrapeDay(Carbon::parse('2026-10-18'), 23);

        $this->assertNotNull($r);
        $this->assertSame('karatsu', $r['source']);
        $this->assertSame('2026-10-18', $r['date']);
        $this->assertSame('20261018', $r['page_date_source']);
        $this->assertSame('2026-10-18', $r['page_date']);
        $this->assertSame(1, preg_match('/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/', $r['fetched_at']));
        $this->assertArrayHasKey('missing_races', $r);
        $this->assertNull($r['missing_races']);
        $this->assertCount(50, $r['racers']);
        $this->assertSame(3415, array_key_first($r['racers']));

        $x = $r['racers'][3415];
        $this->assertSame('3415', $x['number_source']);
        $this->assertSame('松井 繁', $x['name']);
        $this->assertSame('A1', $x['rank_source']);
        $this->assertSame(1, $x['rank_number']);
        $this->assertSame([[
            'label_source' => '前日',
            'label' => 'previous_day',
            'text' => 'まだはっきりは分からないけど悪くはなくて普通かな。',
            'time_source' => null,
            'time' => null,
        ]], $x['comments']);
    }

    public function testReadsTheSameDayCommentWhenPresent(): void
    {
        $r = $this->source([self::URL_18 => 'karatsu-20261018-live.html'])->scrapeDay(Carbon::parse('2026-10-18'), 23);

        $this->assertNotNull($r);
        $this->assertSame([
            [
                'label_source' => '前日',
                'label' => 'previous_day',
                'text' => '特訓では一緒ぐらい。起こしで引きずったりはしない。',
                'time_source' => null,
                'time' => null,
            ],
            [
                'label_source' => '直前',
                'label' => 'same_day',
                'text' => 'プロペラとチルトを調整。手前が合うように調整をして、バランスが取れるようになった。',
                'time_source' => '（14：01現在）',
                'time' => '14:01',
            ],
        ], $r['racers'][4448]['comments']);

        $counts = array_count_values(array_map(static fn(array $racer): int => count($racer['comments']), $r['racers']));
        $this->assertSame(4, $counts[2] ?? 0);
        $this->assertSame(46, $counts[1] ?? 0);
        $this->assertCount(2, $counts);
        $this->assertSame('previous_day', $r['racers'][3415]['comments'][0]['label']);
        $this->assertCount(1, $r['racers'][3415]['comments']);
    }

    public function testReturnsNullOnANonRaceDay(): void
    {
        $this->assertNull($this->source([self::URL_17 => 'karatsu-20261017.html'])->scrapeDay(Carbon::parse('2026-10-17'), 23));
    }

    public function testReturnsNullWhenThePageNamesAnotherDay(): void
    {
        $this->assertNull($this->source([self::URL_19 => 'karatsu-20261018.html'])->scrapeDay(Carbon::parse('2026-10-19'), 23));
    }

    public function testThrowsWhenTheSkeletonIsGone(): void
    {
        $this->expectException(UnexpectedPageException::class);

        $this->source([self::URL_18 => 'maintenance.html'])->scrapeDay(Carbon::parse('2026-10-18'), 23);
    }

    public function testThrowsWhenTheColumnLayoutChanges(): void
    {
        $this->expectException(UnexpectedPageException::class);

        $this->source([self::URL_18 => 'karatsu-20261018-extra-column.html'])->scrapeDay(Carbon::parse('2026-10-18'), 23);
    }

    public function testKeepsANestedAccentOutOfThePreviousDayComment(): void
    {
        $r = $this->source([self::URL_18 => 'karatsu-20261018-nested-accent.html'])->scrapeDay(Carbon::parse('2026-10-18'), 23);

        $this->assertNotNull($r);
        $this->assertSame([
            [
                'label_source' => '前日',
                'label' => 'previous_day',
                'text' => 'まだはっきりは分からないけど悪くはなくて普通かな。 /',
                'time_source' => null,
                'time' => null,
            ],
            [
                'label_source' => '直前',
                'label' => 'same_day',
                'text' => '直前です。',
                'time_source' => null,
                'time' => null,
            ],
        ], $r['racers'][3415]['comments']);
    }

    public function testThrowsWhenTheTableIsGoneOnARaceDay(): void
    {
        $this->expectException(UnexpectedPageException::class);

        $this->source([self::URL_18 => 'karatsu-20261018-no-table.html'])->scrapeDay(Carbon::parse('2026-10-18'), 23);
    }
}
