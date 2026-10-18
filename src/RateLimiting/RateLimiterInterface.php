<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\RateLimiting;

/**
 * @author shimomo
 */
interface RateLimiterInterface
{
    /**
     * @param string $host
     * @return void
     */
    public function throttle(string $host): void;
}
