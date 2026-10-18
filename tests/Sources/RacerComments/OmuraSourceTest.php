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
        $c = $r['racers'][3613]['comments'];
        $this->assertCount(2, $c);
        $this->assertSame('same_day', $c[1]['label']);
        $this->assertSame('19:12', $c[1]['time']);
        $this->assertSame('[19:12]', $c[1]['time_source']);
        $this->assertStringStartsWith('試運転では昨日と同じ感じでした。', $c[1]['text']);

        $c = $r['racers'][3687]['comments'];
        $this->assertSame('after_race', $c[1]['label']);
        $this->assertSame('レース後', $c[1]['label_source']);
        $this->assertSame('18:10', $c[1]['time']);
        $this->assertStringStartsWith('前半レースは重かったです。', $c[1]['text']);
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
}
