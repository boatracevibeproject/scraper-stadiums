<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\Sources\RacerComments;

use BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException;
use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\Retry\RetryPolicy;
use BVP\Scraper\Stadiums\Sources\RacerComments\AshiyaSource;
use BVP\Scraper\Stadiums\Tests\MockBrowser;
use BVP\Scraper\Stadiums\Tests\NullRateLimiter;
use Carbon\Carbon;
use PHPUnit\Framework\TestCase;

/**
 * @author shimomo
 */
final class AshiyaSourceTest extends TestCase
{
    /**
     * @param array<string, string|array{status: int}> $fixtures
     * @return \BVP\Scraper\Stadiums\Sources\RacerComments\AshiyaSource
     */
    private function source(array $fixtures): AshiyaSource
    {
        return new AshiyaSource(new Fetcher(MockBrowser::create($fixtures), new NullRateLimiter(), new RetryPolicy(1, 0)));
    }

    public function testReadsEveryRacerAsAPreviousDayComment(): void
    {
        $r = $this->source([AshiyaSource::URL => 'ashiya-20261018.html'])->scrapeDay(Carbon::parse('2026-10-18'), 21);

        $this->assertNotNull($r);
        $this->assertSame('ashiya', $r['source']);
        $this->assertSame('2026-10-18', $r['date']);
        $this->assertSame(1, preg_match('/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/', $r['fetched_at']));
        $this->assertArrayHasKey('missing_races', $r);
        $this->assertNull($r['missing_races']);
        $this->assertCount(41, $r['racers']);
        $this->assertSame('10/18', $r['page_date_source']);
        $this->assertSame('2026-10-18', $r['page_date']);
        $this->assertSame('森 竜也', $r['racers'][3268]['name']);
        $this->assertSame(3, $r['racers'][3268]['rank_number']);

        $x = $r['racers'][3334];
        $this->assertSame('角 ひとみ', $x['name']);
        $this->assertSame(2, $x['rank_number']);
        $this->assertSame([[
            'label_source' => null,
            'label' => 'previous_day',
            'text' => '回ったあとのつながりは悪くない',
            'time_source' => null,
            'time' => null,
        ]], $x['comments']);
    }

    public function testReturnsNullWhenThePageNamesAnotherDay(): void
    {
        $this->assertNull($this->source([AshiyaSource::URL => 'ashiya-20261018.html'])->scrapeDay(Carbon::parse('2026-10-17'), 21));
    }

    public function testThrowsWhenTheSkeletonIsGone(): void
    {
        $this->expectException(UnexpectedPageException::class);

        $this->source([AshiyaSource::URL => 'maintenance.html'])->scrapeDay(Carbon::parse('2026-10-18'), 21);
    }

    public function testReturnsNullWhenTheTableIsAbsent(): void
    {
        $this->assertNull($this->source([AshiyaSource::URL => 'ashiya-20261018-no-table.html'])->scrapeDay(Carbon::parse('2026-10-18'), 21));
    }

    public function testThrowsWhenTheColumnLayoutChanges(): void
    {
        $this->expectException(UnexpectedPageException::class);

        $this->source([AshiyaSource::URL => 'ashiya-20261018-extra-column.html'])->scrapeDay(Carbon::parse('2026-10-18'), 21);
    }

    public function testReturnsNullWhenTheTableBodyIsEmpty(): void
    {
        $this->assertNull($this->source([AshiyaSource::URL => 'ashiya-20261018-empty-body.html'])->scrapeDay(Carbon::parse('2026-10-18'), 21));
    }

    public function testPairsTheCurrentDayWithItsOwnMonthWhenTheMeetingSpansMonths(): void
    {
        $r = $this->source([AshiyaSource::URL => 'ashiya-20261018-month-span.html'])->scrapeDay(Carbon::parse('2026-10-02'), 21);

        $this->assertNotNull($r);
        $this->assertSame('10/2', $r['page_date_source']);
        $this->assertSame('2026-10-02', $r['page_date']);
        $this->assertNull($this->source([AshiyaSource::URL => 'ashiya-20261018-month-span.html'])->scrapeDay(Carbon::parse('2026-09-02'), 21));
    }

    public function testKeepsARacerWithoutCommentWithAnEmptyList(): void
    {
        $r = $this->source([AshiyaSource::URL => 'ashiya-20261018-empty-comment.html'])->scrapeDay(Carbon::parse('2026-10-18'), 21);

        $this->assertNotNull($r);
        $this->assertCount(41, $r['racers']);
        $this->assertSame([], $r['racers'][3268]['comments']);
    }
}
