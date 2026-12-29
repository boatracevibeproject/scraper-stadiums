<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\Sources\RacerComments;

use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\Retry\RetryPolicy;
use BVP\Scraper\Stadiums\Sources\RacerComments\GamagoriSource;
use BVP\Scraper\Stadiums\Tests\AssertsUnexpectedPage;
use BVP\Scraper\Stadiums\Tests\MockBrowser;
use BVP\Scraper\Stadiums\Tests\NullRateLimiter;
use Carbon\Carbon;
use PHPUnit\Framework\TestCase;

/**
 * @author shimomo
 */
final class GamagoriSourceTest extends TestCase
{
    use AssertsUnexpectedPage;

    private const string BASE = 'https://www.gamagori-kyotei.com/asp/gamagori/kyogi/kyogihtml/';

    /**
     * @param string|array{status: int} $script
     * @param array<int, string> $pages
     * @param string $day
     * @return GamagoriSource
     */
    private function source(string|array $script, array $pages, string $day = '20261228'): GamagoriSource
    {
        $fixtures = [self::BASE . "js/comment{$day}07.js" => $script];

        foreach (range(1, 12) as $race) {
            $fixtures[self::BASE . sprintf('comment/comment%s07%02d.htm', $day, $race)] = $pages[$race] ?? ['status' => 404];
        }

        return new GamagoriSource(new Fetcher(MockBrowser::create($fixtures), new NullRateLimiter(), new RetryPolicy(1, 0)));
    }

    public function testJoinsTheScriptToTheRacersOfTheRacePages(): void
    {
        $r = $this->source('gamagori-20261228.js', [1 => 'gamagori-20261228-1.html', 8 => 'gamagori-20261228-8.html'])
            ->scrapeDay(Carbon::parse('2026-12-28'), 7);

        $this->assertNotNull($r);
        $this->assertSame('gamagori', $r['source']);
        $this->assertSame(self::BASE . 'js/comment2026122807.js', $r['url']);
        $this->assertSame('20261228', $r['page_date_source']);
        $this->assertSame('2026-12-28', $r['page_date']);
        $this->assertSame([2, 3, 4, 5, 6, 7, 9, 10, 11, 12], $r['missing_races']);
        $this->assertSame([5318, 4329, 4383, 5314, 4752, 3497], array_slice(array_keys($r['racers']), 0, 6));
        $this->assertCount(11, $r['racers']);

        // 5314 runs in both races. The words before race 8 are in the script only once for the day.
        $this->assertSame([
            'number_source' => '5314',
            'number' => 5314,
            'name' => '中曽 瑠華',
            'rank_source' => 'B1',
            'rank_number' => 3,
            'comments' => [
                ['label_source' => '前日記事', 'label' => 'previous_day', 'text' => 'エンジンはいいと思うけど、進んでいなかった。', 'time_source' => null, 'time' => null],
                ['label_source' => '本日記事', 'label' => 'same_day', 'text' => '乗りやすさはあったけど、足は分からなかった。', 'time_source' => null, 'time' => null],
                ['label_source' => '8R前', 'label' => 'same_day', 'text' => '思うように調整出来てない。モーター貰った時の方が〇。', 'time_source' => null, 'time' => null],
            ],
        ], $r['racers'][5314]);
        $this->assertCount(2, $r['racers'][4329]['comments']);
    }

    public function testReturnsNullWithoutRequestingARaceWhenThereIsNoScript(): void
    {
        $source = new GamagoriSource(new Fetcher(
            MockBrowser::create([self::BASE . 'js/comment2026010507.js' => ['status' => 404]]),
            new NullRateLimiter(),
            new RetryPolicy(1, 0),
        ));

        $this->assertNull($source->scrapeDay(Carbon::parse('2026-01-05'), 7));
    }

    public function testReturnsNullWhenTheRacePagesNameAnotherDay(): void
    {
        $source = $this->source('gamagori-20261228.js', [1 => 'gamagori-20261228-1.html'], '20261229');

        $this->assertNull($source->scrapeDay(Carbon::parse('2026-12-29'), 7));
    }

    public function testThrowsWhenTheScriptHoldsNoComments(): void
    {
        $source = $this->source('maintenance.html', []);

        $this->assertUnexpectedPage('The script no longer holds the comments', fn(): ?array => $source->scrapeDay(Carbon::parse('2026-12-28'), 7));
    }

    public function testThrowsWhenNoRacePageHasTheTable(): void
    {
        $source = $this->source('gamagori-20261228.js', array_fill(1, 12, 'maintenance.html'));

        $this->assertUnexpectedPage('The page skeleton is gone', fn(): ?array => $source->scrapeDay(Carbon::parse('2026-12-28'), 7));
    }
}
