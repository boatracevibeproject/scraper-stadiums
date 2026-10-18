<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests;

use BVP\Scraper\Stadiums\Archive;
use Carbon\CarbonImmutable as Carbon;
use InvalidArgumentException;
use PHPUnit\Framework\TestCase;

/**
 * @author shimomo
 */
final class ArchiveTest extends TestCase
{
    public function testTodayOnlyCoversOnlyToday(): void
    {
        $t = Carbon::parse('2026-10-18');
        $a = Archive::todayOnly();
        $this->assertTrue($a->covers($t, $t));
        $this->assertFalse($a->covers($t->subDay(), $t));
        $this->assertFalse($a->covers($t->addDay(), $t));
    }

    public function testRollingAndSinceAndUnknown(): void
    {
        $t = Carbon::parse('2026-10-18');
        $this->assertTrue(Archive::rolling(3)->covers($t->subDays(2), $t));
        $this->assertFalse(Archive::rolling(3)->covers($t->subDays(3), $t));
        $this->assertTrue(Archive::since('2017-09-01')->covers(Carbon::parse('2017-09-01'), $t));
        $this->assertFalse(Archive::since('2017-09-01')->covers(Carbon::parse('2017-08-31'), $t));
        $this->assertNull(Archive::unknown()->covers($t, $t));
        $this->assertNull(Archive::currentMeeting()->covers($t, $t));
    }

    public function testLabels(): void
    {
        $this->assertSame('直近3日', Archive::rolling(3)->label());
        $this->assertSame('2017-09-01以降', Archive::since('2017-09-01')->label());
        $this->assertSame('当日のみ', Archive::todayOnly()->label());
        $this->assertSame('開催中の節のみ', Archive::currentMeeting()->label());
        $this->assertSame('未測定', Archive::unknown()->label());
    }

    public function testRollingRejectsLessThanOneDay(): void
    {
        $this->expectException(InvalidArgumentException::class);
        Archive::rolling(0);
    }

    public function testCoversComparesCalendarDatesInTokyo(): void
    {
        $today = Carbon::parse('2026-10-18 00:00', 'Asia/Tokyo');
        $utcDate = Carbon::parse('2026-10-18 00:00', 'UTC');

        $this->assertTrue(Archive::todayOnly()->covers($utcDate, $today));
        $this->assertTrue(Archive::rolling(3)->covers($utcDate, $today));
        $this->assertTrue(Archive::since('2026-10-18')->covers($utcDate, $today));
        $this->assertFalse(Archive::todayOnly()->covers(Carbon::parse('2026-10-17 14:00', 'UTC'), $today));
    }

    public function testCoversDefaultsTodayToTokyoToday(): void
    {
        $now = Carbon::now('Asia/Tokyo');

        $this->assertTrue(Archive::todayOnly()->covers($now));
        $this->assertFalse(Archive::todayOnly()->covers($now->subDay()));
    }
}
