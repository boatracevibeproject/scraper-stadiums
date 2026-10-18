<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\RateLimiting;

use BVP\Scraper\Stadiums\RateLimiting\HostRateLimiter;
use InvalidArgumentException;
use PHPUnit\Framework\TestCase;

/**
 * @author shimomo
 */
final class HostRateLimiterTest extends TestCase
{
    /**
     * @return void
     */
    public function testRejectsIntervalsBelowOneSecond(): void
    {
        $this->expectException(InvalidArgumentException::class);

        new HostRateLimiter(0.5);
    }

    /**
     * @return void
     */
    public function testWaitsBetweenCallsToTheSameHost(): void
    {
        $limiter = new HostRateLimiter(1.0);
        $limiter->throttle('a.example');
        $start = microtime(true);
        $limiter->throttle('a.example');

        $this->assertGreaterThanOrEqual(0.9, microtime(true) - $start);
    }

    /**
     * @return void
     */
    public function testDoesNotWaitBetweenDifferentHosts(): void
    {
        $limiter = new HostRateLimiter(1.0);
        $limiter->throttle('a.example');
        $start = microtime(true);
        $limiter->throttle('b.example');

        $this->assertLessThan(0.5, microtime(true) - $start);
    }
}
