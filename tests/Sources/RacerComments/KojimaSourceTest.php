<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\Sources\RacerComments;

use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\Retry\RetryPolicy;
use BVP\Scraper\Stadiums\Sources\RacerComments\KojimaSource;
use BVP\Scraper\Stadiums\Tests\AssertsUnexpectedPage;
use BVP\Scraper\Stadiums\Tests\MockBrowser;
use BVP\Scraper\Stadiums\Tests\NullRateLimiter;
use Carbon\Carbon;
use PHPUnit\Framework\TestCase;

/**
 * kojima-closed.html was saved from Marugame, which runs the same system, on a
 * day without races there. Kojima had races on the day these were saved.
 *
 * @author shimomo
 */
final class KojimaSourceTest extends TestCase
{
    use AssertsUnexpectedPage;

    private const string BASE = 'https://www.kojimaboat.jp/asp/kyogi/16/pc/';

    /**
     * @param string $datePage
     * @param array<int, string> $pages
     * @return KojimaSource
     */
    private function source(string $datePage, array $pages): KojimaSource
    {
        $fixtures = [self::BASE . 'st0101.htm' => $datePage];

        foreach ($pages as $race => $page) {
            $fixtures[self::BASE . sprintf('syusso01%02d.htm', $race)] = $page;
        }

        return new KojimaSource(new Fetcher(MockBrowser::create($fixtures), new NullRateLimiter(), new RetryPolicy(1, 0)));
    }

    public function testReadsToday(): void
    {
        $r = $this->source('kojima-20261229-st0101.html', [
            1 => 'kojima-20261229-1.html',
            7 => 'kojima-20261229-7.html',
        ] + array_fill(1, 12, 'kojima-closed.html'))->scrapeDay(Carbon::parse('2026-12-29'), 16);

        $this->assertNotNull($r);
        $this->assertSame('kojima', $r['source']);
        $this->assertSame(self::BASE . 'syusso0101.htm', $r['url']);
        $this->assertSame('20261229', $r['page_date_source']);
        $this->assertSame('2026-12-29', $r['page_date']);
        $this->assertSame([2, 3, 4, 5, 6, 8, 9, 10, 11, 12], $r['missing_races']);
        $this->assertSame([3982, 4580, 5206, 4782, 5374, 4563], array_slice(array_keys($r['racers']), 0, 6));
        $this->assertCount(11, $r['racers']);
        $this->assertSame([
            'number_source' => '3982',
            'number' => 3982,
            'name' => '福田 理',
            'rank_source' => 'B1',
            'rank_number' => 3,
            'comments' => [[
                'label_source' => null,
                'label' => 'previous_day',
                'text' => '悪くなかったが事故でギアケースが変わったので、２日目に乗ってみてどうか',
                'time_source' => null,
                'time' => null,
            ]],
        ], $r['racers'][3982]);
    }

    public function testReturnsNullWithoutRequestingARaceWhenThePagesAreOfAnotherDay(): void
    {
        $this->assertNull($this->source('kojima-20261229-st0101.html', [])->scrapeDay(Carbon::parse('2026-12-30'), 16));
    }

    public function testReturnsNullWithoutRequestingARaceOnANonRaceDay(): void
    {
        $this->assertNull($this->source('kojima-closed.html', [])->scrapeDay(Carbon::parse('2026-12-29'), 16));
    }

    public function testThrowsWhenTheDayIsNoLongerNamed(): void
    {
        $this->assertUnexpectedPage('The page no longer names its day', fn(): ?array => $this->source('maintenance.html', [])->scrapeDay(Carbon::parse('2026-12-29'), 16));
    }

    public function testThrowsWhenNoRacePageHasTheTable(): void
    {
        $this->assertUnexpectedPage('The page skeleton is gone', fn(): ?array => $this->source('kojima-20261229-st0101.html', array_fill(1, 12, 'maintenance.html'))->scrapeDay(Carbon::parse('2026-12-29'), 16));
    }
}
