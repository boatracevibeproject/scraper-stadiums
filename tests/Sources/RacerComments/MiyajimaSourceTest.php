<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\Sources\RacerComments;

use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\Retry\RetryPolicy;
use BVP\Scraper\Stadiums\Sources\RacerComments\MiyajimaSource;
use BVP\Scraper\Stadiums\Tests\AssertsUnexpectedPage;
use BVP\Scraper\Stadiums\Tests\MockBrowser;
use BVP\Scraper\Stadiums\Tests\NullRateLimiter;
use Carbon\Carbon;
use PHPUnit\Framework\TestCase;

/**
 * The PDF fixtures have had their embedded fonts and images emptied to keep them
 * small. The texts and their places are those of the originals.
 *
 * @author shimomo
 */
final class MiyajimaSourceTest extends TestCase
{
    use AssertsUnexpectedPage;

    private const string URL = 'https://www.boatrace-miyajima.com/yosousi/publication.php?mode=2&date=%s&save=1';

    /**
     * @param string $day
     * @param string|array{status: int} $fixture
     * @return MiyajimaSource
     */
    private function source(string $day, string|array $fixture): MiyajimaSource
    {
        return new MiyajimaSource(new Fetcher(
            MockBrowser::create([sprintf(self::URL, $day) => $fixture]),
            new NullRateLimiter(),
            new RetryPolicy(1, 0),
        ));
    }

    public function testReadsTheTwelveRacesOfThePaper(): void
    {
        $r = $this->source('20261227', 'miyajima-20261227.pdf')->scrapeDay(Carbon::parse('2026-12-27'), 17);

        $this->assertNotNull($r);
        $this->assertSame('miyajima', $r['source']);
        $this->assertSame(sprintf(self::URL, '20261227'), $r['url']);
        $this->assertSame('12月27日(日)', $r['page_date_source']);
        $this->assertSame('2026-12-27', $r['page_date']);
        $this->assertNull($r['missing_races']);
        $this->assertSame([5222, 3175, 3828, 4904, 5236, 5420], array_slice(array_keys($r['racers']), 0, 6));
        $this->assertCount(43, $r['racers']);

        // The comment runs over two lines of the column.
        $this->assertSame([
            'number_source' => '5222',
            'number' => 5222,
            'name' => '津田 陸翔',
            'rank_source' => 'A1',
            'rank_number' => 1,
            'comments' => [[
                'label_source' => null,
                'label' => 'previous_day',
                'text' => 'ターン付近が今一つですが、伸びは良いです。ペラ調整します。',
                'time_source' => null,
                'time' => null,
            ]],
        ], $r['racers'][5222]);
        $this->assertSame('吉原 快誓', $r['racers'][5420]['name']);
        $this->assertSame('B2', $r['racers'][5420]['rank_source']);

        foreach ($r['racers'] as $racer) {
            $this->assertCount(1, $racer['comments']);
        }
    }

    public function testReturnsNullForThePaperOfADayWithoutRaces(): void
    {
        $this->assertNull($this->source('20261229', 'miyajima-20261229.pdf')->scrapeDay(Carbon::parse('2026-12-29'), 17));
    }

    public function testReturnsNullWhenThePaperIsOfAnotherDay(): void
    {
        $this->assertNull($this->source('20261228', 'miyajima-20261227.pdf')->scrapeDay(Carbon::parse('2026-12-28'), 17));
    }

    public function testTellsTheYearsApartByTheDayOfTheWeek(): void
    {
        $this->assertNull($this->source('20251227', 'miyajima-20261227.pdf')->scrapeDay(Carbon::parse('2025-12-27'), 17));
    }

    public function testReturnsNullOnAFourHundred(): void
    {
        $this->assertNull($this->source('20261227', ['status' => 404])->scrapeDay(Carbon::parse('2026-12-27'), 17));
    }

    public function testThrowsWhenTheResponseIsNotAPdf(): void
    {
        $this->assertUnexpectedPage('The response is not a PDF', fn(): ?array => $this->source('20261227', 'maintenance.html')->scrapeDay(Carbon::parse('2026-12-27'), 17));
    }
}
