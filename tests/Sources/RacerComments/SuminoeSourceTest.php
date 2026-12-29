<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\Sources\RacerComments;

use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\Retry\RetryPolicy;
use BVP\Scraper\Stadiums\Sources\RacerComments\SuminoeSource;
use BVP\Scraper\Stadiums\Tests\AssertsUnexpectedPage;
use BVP\Scraper\Stadiums\Tests\MockBrowser;
use BVP\Scraper\Stadiums\Tests\NullRateLimiter;
use Carbon\Carbon;
use PHPUnit\Framework\Attributes\TestWith;
use PHPUnit\Framework\TestCase;

/**
 * @author shimomo
 */
final class SuminoeSourceTest extends TestCase
{
    use AssertsUnexpectedPage;

    private const string URL = 'https://boatrace-sp.jp/suminoe_yosou_comment/get_data.php?target=&race_no=%d&date=%s';

    /**
     * @param string $day
     * @param array<int, string> $documents
     * @return SuminoeSource
     */
    private function source(string $day, array $documents): SuminoeSource
    {
        $fixtures = [];

        foreach (range(1, 12) as $race) {
            $fixtures[sprintf(self::URL, $race, $day)] = $documents[$race] ?? ['status' => 404];
        }

        return new SuminoeSource(new Fetcher(MockBrowser::create($fixtures), new NullRateLimiter(), new RetryPolicy(1, 0)));
    }

    public function testReadsADay(): void
    {
        $r = $this->source('2026-12-28', [1 => 'suminoe-20261228-1.json', 8 => 'suminoe-20261228-8.json'])
            ->scrapeDay(Carbon::parse('2026-12-28'), 12);

        $this->assertNotNull($r);
        $this->assertSame('suminoe', $r['source']);
        $this->assertSame(sprintf(self::URL, 1, '2026-12-28'), $r['url']);
        $this->assertSame('2026年12月28日', $r['page_date_source']);
        $this->assertSame('2026-12-28', $r['page_date']);
        $this->assertSame([2, 3, 4, 5, 6, 7, 9, 10, 11, 12], $r['missing_races']);
        $this->assertSame([
            'number_source' => '3611',
            'number' => 3611,
            'name' => '岩崎 芳美',
            'rank_source' => 'A2',
            'rank_number' => 2,
            'comments' => [[
                'label_source' => null,
                'label' => 'previous_day',
                'text' => '良かった。２周１Ｍのあの入り方ができるのは、エンジンにパワーがあるからだと思う。乗り心地はもうちょっとだけど、レース足がいい感じですね。微調整します。',
                'time_source' => null,
                'time' => null,
            ]],
        ], $r['racers'][3611]);
    }

    public function testLeavesOutAFrameWhoseRacerIsAbsent(): void
    {
        // Frame 5 of race 8 has 欠場 for a name and a dash for a number.
        $r = $this->source('2026-12-28', [8 => 'suminoe-20261228-8.json'])->scrapeDay(Carbon::parse('2026-12-28'), 12);

        $this->assertNotNull($r);
        $this->assertCount(5, $r['racers']);
    }

    /**
     * @param string $day
     * @param string $document
     */
    #[TestWith(['2026-12-20', 'suminoe-20261220-1.json'], 'without a race')]
    #[TestWith(['2025-12-28', 'suminoe-20251228-1.json'], 'with a race but no meeting')]
    public function testReturnsNullWithoutRequestingLaterRacesOnADayThatIsNotCovered(string $day, string $document): void
    {
        // Only race 1 is mapped: asking for race 2 would fail the test.
        $source = new SuminoeSource(new Fetcher(
            MockBrowser::create([sprintf(self::URL, 1, $day) => $document]),
            new NullRateLimiter(),
            new RetryPolicy(1, 0),
        ));

        $this->assertNull($source->scrapeDay(Carbon::parse($day), 12));
    }

    public function testReturnsNullWhileTheRacersAreOutButNoCommentIs(): void
    {
        $source = $this->source('2026-12-29', [1 => 'suminoe-20261229-1.json']);

        $this->assertNull($source->scrapeDay(Carbon::parse('2026-12-29'), 12));
    }

    public function testReturnsNullWhileTheFramesAreEmpty(): void
    {
        $source = $this->source('2026-12-30', [1 => 'suminoe-20261230-1.json']);

        $this->assertNull($source->scrapeDay(Carbon::parse('2026-12-30'), 12));
    }

    public function testReturnsNullWhenTheDocumentNamesAnotherDay(): void
    {
        $source = $this->source('2026-12-29', array_fill(1, 12, 'suminoe-20261228-1.json'));

        $this->assertNull($source->scrapeDay(Carbon::parse('2026-12-29'), 12));
    }

    public function testThrowsWhenTheResponseIsNotTheDocument(): void
    {
        $source = $this->source('2026-12-28', array_fill(1, 12, 'maintenance.html'));

        $this->assertUnexpectedPage('The JSON layout has changed', fn(): ?array => $source->scrapeDay(Carbon::parse('2026-12-28'), 12));
    }
}
