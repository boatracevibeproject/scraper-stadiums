<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\Sources\RacerComments;

use BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException;
use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\Retry\RetryPolicy;
use BVP\Scraper\Stadiums\Sources\RacerComments\OmuraSource;
use BVP\Scraper\Stadiums\Tests\MockBrowser;
use BVP\Scraper\Stadiums\Tests\NullRateLimiter;
use Carbon\Carbon;
use PHPUnit\Framework\TestCase;

/**
 * @author shimomo
 */
final class OmuraSourceTest extends TestCase
{
    private const string URL_17 = 'https://www.omurakyotei.jp/yosou/comment.php?day=20261017';

    private const string URL_18 = 'https://www.omurakyotei.jp/yosou/comment.php?day=20261018';

    /**
     * @param array<string, string|array{status: int}> $fixtures
     * @return \BVP\Scraper\Stadiums\Sources\RacerComments\OmuraSource
     */
    private function source(array $fixtures): OmuraSource
    {
        return new OmuraSource(new Fetcher(MockBrowser::create($fixtures), new NullRateLimiter(), new RetryPolicy(1, 0)));
    }

    public function testReadsEveryRacerOfTheDay(): void
    {
        $r = $this->source([self::URL_17 => 'omura-20261017.html'])->scrapeDay(Carbon::parse('2026-10-17'), 24);

        $this->assertNotNull($r);
        $this->assertSame('omura', $r['source']);
        $this->assertSame('2026-10-17', $r['date']);
        $this->assertSame('20261017', $r['page_date_source']);
        $this->assertSame('2026-10-17', $r['page_date']);
        $this->assertSame(1, preg_match('/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/', $r['fetched_at']));
        $this->assertArrayHasKey('missing_races', $r);
        $this->assertNull($r['missing_races']);
        $this->assertCount(42, $r['racers']);
        $this->assertSame(3473, array_key_first($r['racers']));
        $this->assertSame('石川 真二', $r['racers'][3473]['name']);
        $this->assertSame('3473', $r['racers'][3473]['number_source']);
        $this->assertNull($r['racers'][3473]['rank_number']);
        $this->assertSame([[
            'label_source' => null,
            'label' => 'previous_day',
            'text' => '回り足とかピット離れもいい時はあったけど、すごくいいことはなかった。',
            'time_source' => null,
            'time' => null,
        ]], $r['racers'][3473]['comments']);
    }

    public function testSplitsTheSameDayUpdateFromTheBaseComment(): void
    {
        $r = $this->source([self::URL_17 => 'omura-20261017.html'])->scrapeDay(Carbon::parse('2026-10-17'), 24);

        $this->assertNotNull($r);
        $this->assertSame([
            [
                'label_source' => null,
                'label' => 'previous_day',
                'text' => '操縦性がいいですね。足は威張れる感じではない。',
                'time_source' => null,
                'time' => null,
            ],
            [
                'label_source' => null,
                'label' => 'same_day',
                'text' => '試運転では昨日と同じ感じでした。出足や伸びは普通は十分あるし、操縦性がいいです。あとは微調整くらいです。',
                'time_source' => '[19:12]',
                'time' => '19:12',
            ],
        ], $r['racers'][3613]['comments']);
        $this->assertSame([
            [
                'label_source' => null,
                'label' => 'previous_day',
                'text' => '全部が良くなかった。',
                'time_source' => null,
                'time' => null,
            ],
            [
                'label_source' => 'レース後',
                'label' => 'after_race',
                'text' => '前半レースは重かったです。ペラ調整は戻していこうかと思います。',
                'time_source' => '[18:10]',
                'time' => '18:10',
            ],
        ], $r['racers'][3687]['comments']);
    }

    public function testReturnsNullWhenThePageNamesAnotherDay(): void
    {
        $this->assertNull($this->source([self::URL_18 => 'omura-20261017.html'])->scrapeDay(Carbon::parse('2026-10-18'), 24));
    }

    public function testReturnsNullOnFourHundreds(): void
    {
        $this->assertNull($this->source([self::URL_17 => ['status' => 404]])->scrapeDay(Carbon::parse('2026-10-17'), 24));
    }

    public function testThrowsWhenTheSkeletonIsGone(): void
    {
        $this->expectException(UnexpectedPageException::class);

        $this->source([self::URL_17 => 'maintenance.html'])->scrapeDay(Carbon::parse('2026-10-17'), 24);
    }

    public function testThrowsWhenNoRacerRowCanBeRead(): void
    {
        $this->expectException(UnexpectedPageException::class);

        $this->source([self::URL_17 => 'omura-20261017-no-toban.html'])->scrapeDay(Carbon::parse('2026-10-17'), 24);
    }

    public function testThrowsWhenTheColumnLayoutChanges(): void
    {
        $this->expectException(UnexpectedPageException::class);

        $this->source([self::URL_17 => 'omura-20261017-extra-column.html'])->scrapeDay(Carbon::parse('2026-10-17'), 24);
    }

    public function testReturnsNullWhenTheCommentTableIsEmpty(): void
    {
        $this->assertNull($this->source([self::URL_17 => 'omura-20261017-empty-table.html'])->scrapeDay(Carbon::parse('2026-10-17'), 24));
    }

    public function testReadsTheFirstDayOfTheMeeting(): void
    {
        $r = $this->source(['https://www.omurakyotei.jp/yosou/comment.php?day=20261014' => 'omura-20261014.html'])->scrapeDay(Carbon::parse('2026-10-14'), 24);

        $this->assertNotNull($r);
        $this->assertCount(44, $r['racers']);
        $this->assertSame('20261014', $r['page_date_source']);
        $this->assertSame(3473, array_key_first($r['racers']));
        $this->assertSame('前回よりは乗った感じはいい。４日間しかないので早めに合わせたい。', $r['racers'][3473]['comments'][0]['text']);
        $this->assertSame('previous_day', $r['racers'][3473]['comments'][0]['label']);
    }
}
