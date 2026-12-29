<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\Sources\RacerComments;

use BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException;
use BVP\Scraper\Stadiums\Sources\RacerComments\CommentLabel;
use BVP\Scraper\Stadiums\Sources\RacerComments\RaceLoop;
use BVP\Scraper\Stadiums\Sources\RacerComments\RaceReading;
use BVP\Scraper\Stadiums\Tests\AssertsUnexpectedPage;
use Carbon\Carbon;
use PHPUnit\Framework\TestCase;

/**
 * @psalm-import-type RacerCommentsResult from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 *
 * @author shimomo
 */
final class RaceLoopTest extends TestCase
{
    use AssertsUnexpectedPage;

    /**
     * @param callable(int): RaceReading $read
     * @return ?RacerCommentsResult
     */
    private function run12(callable $read): ?array
    {
        return RaceLoop::run('key', 'https://www.example.jp/', Carbon::parse('2026-12-29'), 1, $read);
    }

    /**
     * @param string ...$texts
     * @return RaceReading
     */
    private function reading(string ...$texts): RaceReading
    {
        return RaceReading::of([4001 => [
            'number_source' => '4001',
            'number' => 4001,
            'name' => null,
            'rank_source' => null,
            'rank_number' => null,
            'comments' => array_map(static fn(string $text): array => CommentLabel::comment(null, null, $text), array_values($texts)),
        ]], '20261229');
    }

    public function testCountsARaceWithoutAnyCommentAsMissing(): void
    {
        $r = $this->run12(fn(int $race): RaceReading => $race === 3 ? $this->reading() : $this->reading('a'));

        $this->assertNotNull($r);
        $this->assertSame([3], $r['missing_races']);
    }

    public function testReturnsNullWhenTheRacersAreOutButNoCommentIs(): void
    {
        $this->assertNull($this->run12(fn(): RaceReading => $this->reading()));
    }

    public function testKeepsEachCommentOnce(): void
    {
        $r = $this->run12(fn(int $race): RaceReading => $race === 12 ? $this->reading('a', 'b') : $this->reading('a'));

        $this->assertNotNull($r);
        $this->assertSame(['a', 'b'], array_column($r['racers'][4001]['comments'], 'text'));
    }

    public function testThrowsTheFirstFailureWhenNothingCouldBeRead(): void
    {
        $this->assertUnexpectedPage('race 2', fn(): ?array => $this->run12(static fn(int $race): RaceReading => $race === 1
            ? RaceReading::missing()
            : throw new UnexpectedPageException('race ' . $race)));
    }
}
