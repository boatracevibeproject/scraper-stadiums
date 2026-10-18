<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests;

use BVP\Scraper\Stadiums\RateLimiting\RateLimiterInterface;

/**
 * A rate limiter that never waits, for tests that must not sleep.
 *
 * @author shimomo
 */
final class NullRateLimiter implements RateLimiterInterface
{
    /**
     * @param string $host
     * @return void
     */
    #[\Override]
    public function throttle(string $host): void
    {
    }
}
