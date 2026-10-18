<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests;

use BVP\Scraper\Stadiums\Archive;
use BVP\Scraper\Stadiums\Exceptions\UnsupportedSourceException;
use BVP\Scraper\Stadiums\Kind;
use BVP\Scraper\Stadiums\Registry;
use BVP\Scraper\Stadiums\Scraper;
use BVP\Scraper\Stadiums\SourceDescriptor;
use Carbon\CarbonImmutable;
use LogicException;
use PHPUnit\Framework\TestCase;
use ValueError;

/**
 * @author shimomo
 */
final class ScraperTest extends TestCase
{
    private int $factoryCalls = 0;

    public function testDispatchesToTheFirstSourceOfTheStadium(): void
    {
        $result = $this->scraper()->scrapeRacerComments('2026-10-18', 24);

        $this->assertNotNull($result);
        $this->assertSame('a', $result['source']);
    }

    public function testSelectsASourceByKey(): void
    {
        $result = $this->scraper()->scrapeRacerComments('2026-10-18', 24, source: 'b');

        $this->assertNotNull($result);
        $this->assertSame('b', $result['source']);
    }

    public function testAcceptsACarbonDate(): void
    {
        $result = $this->scraper()->scrapeRacerComments(CarbonImmutable::parse('2026-10-18 23:30', 'Asia/Tokyo'), 24);

        $this->assertNotNull($result);
        $this->assertSame('2026-10-18', $result['date']);
    }

    public function testConvertsTheDateToTokyoBeforeDispatch(): void
    {
        $fromCarbon = $this->scraper()->scrapeRacerComments(CarbonImmutable::parse('2026-10-18 20:00:00', 'UTC'), 24);
        $fromString = $this->scraper()->scrapeRacerComments('2026-10-18T20:00:00Z', 24);

        $this->assertNotNull($fromCarbon);
        $this->assertNotNull($fromString);
        $this->assertSame('2026-10-19', $fromCarbon['date']);
        $this->assertSame('2026-10-19', $fromString['date']);
    }

    public function testThrowsForAStadiumWithoutSource(): void
    {
        $this->expectException(UnsupportedSourceException::class);

        $this->scraper()->scrapeRacerComments('2026-10-18', 1);
    }

    public function testThrowsForAnUnregisteredKey(): void
    {
        try {
            $this->scraper()->scrapeRacerComments('2026-10-18', 24, source: 'nope');
            $this->fail('UnsupportedSourceException was not thrown.');
        } catch (UnsupportedSourceException $e) {
            $this->assertStringContainsString('"nope"', $e->getMessage());
            $this->assertStringContainsString('stadium 24', $e->getMessage());
        }
    }

    public function testThrowsForARegisteredKeyThatDoesNotServeTheStadium(): void
    {
        try {
            $this->scraper()->scrapeRacerComments('2026-10-18', 1, source: 'a');
            $this->fail('UnsupportedSourceException was not thrown.');
        } catch (UnsupportedSourceException $e) {
            $this->assertStringContainsString('"a"', $e->getMessage());
            $this->assertStringContainsString('stadium 1', $e->getMessage());
        }
    }

    public function testThrowsWhenAFactoryReturnsSomethingElse(): void
    {
        $registry = new Registry();
        $registry->register($this->descriptor('bad', Archive::unknown(), static fn() => new \stdClass()));
        $scraper = new Scraper(MockBrowser::create([]), new NullRateLimiter(), registry: $registry);

        try {
            $scraper->scrapeRacerComments('2026-10-18', 24);
            $this->fail('UnsupportedSourceException was not thrown.');
        } catch (UnsupportedSourceException $e) {
            $this->assertStringContainsString('bad', $e->getMessage());
            $this->assertStringContainsString('stdClass', $e->getMessage());
        }
    }

    public function testDoesNotFetchWhenTheArchiveCannotCoverTheDate(): void
    {
        $registry = new Registry();
        $registry->register($this->descriptor(
            'today',
            Archive::todayOnly(),
            static fn() => throw new LogicException('factory must not be called'),
        ));
        $scraper = new Scraper(MockBrowser::create([]), new NullRateLimiter(), registry: $registry);

        $this->assertNull($scraper->scrapeRacerComments(CarbonImmutable::today('Asia/Tokyo')->subDay(), 24));
    }

    public function testCachesTheSourceInstancePerDescriptor(): void
    {
        $scraper = $this->scraper();
        $scraper->scrapeRacerComments('2026-10-18', 24);
        $scraper->scrapeRacerComments('2026-10-17', 24);

        $this->assertSame(1, $this->factoryCalls);
    }

    public function testRejectsStadiumNumberOutOfRange(): void
    {
        $this->expectException(ValueError::class);

        $this->scraper()->scrapeRacerComments('2026-10-18', 25);
    }

    public function testSupportsAndSourcesReflectTheRegistry(): void
    {
        $scraper = $this->scraper();

        $this->assertTrue($scraper->supports(Kind::RacerComments, 24));
        $this->assertFalse($scraper->supports(Kind::RacerComments, 1));
        $this->assertSame(
            ['a', 'b'],
            array_map(static fn(SourceDescriptor $d): string => $d->key, $scraper->sources(Kind::RacerComments, 24)),
        );
    }

    private function scraper(): Scraper
    {
        $registry = new Registry();
        $registry->register($this->descriptor('a', Archive::unknown(), function (): FakeRacerCommentSource {
            $this->factoryCalls++;

            return new FakeRacerCommentSource('a');
        }));
        $registry->register($this->descriptor('b', Archive::unknown(), static fn() => new FakeRacerCommentSource('b')));

        return new Scraper(MockBrowser::create([]), new NullRateLimiter(), registry: $registry);
    }

    /**
     * @param string                                                 $key
     * @param Archive                                                $archive
     * @param \Closure(\BVP\Scraper\Stadiums\Http\Fetcher): object $factory
     */
    private function descriptor(string $key, Archive $archive, \Closure $factory): SourceDescriptor
    {
        return new SourceDescriptor($key, Kind::RacerComments, [24], [24 => 'example.test'], $archive, false, true, $factory);
    }
}
