<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\RateLimiting;

use InvalidArgumentException;

/**
 * Elapsed-time based throttle that spaces calls per host.
 *
 * Each host keeps its own last call time, so requests to different hosts
 * never delay one another.
 *
 * @author shimomo
 */
final class HostRateLimiter implements RateLimiterInterface
{
    /**
     * @var float
     */
    private const float DEFAULT_MIN_CALL_INTERVAL_SECONDS = 3.0;

    /**
     * @var float
     */
    private float $minCallIntervalSeconds;

    /**
     * @var array<string, float>
     */
    private array $lastCallAt = [];

    /**
     * @param float $minCallIntervalSeconds
     */
    public function __construct(float $minCallIntervalSeconds = self::DEFAULT_MIN_CALL_INTERVAL_SECONDS)
    {
        if ($minCallIntervalSeconds < 1.0) {
            throw new InvalidArgumentException('$minCallIntervalSeconds must be 1 or greater.');
        }

        $this->minCallIntervalSeconds = $minCallIntervalSeconds;
    }

    /**
     * @return float
     */
    public function getMinCallIntervalSeconds(): float
    {
        return $this->minCallIntervalSeconds;
    }

    /**
     * @param string $host
     * @return void
     */
    #[\Override]
    public function throttle(string $host): void
    {
        if (isset($this->lastCallAt[$host])) {
            $elapsedSeconds = microtime(true) - $this->lastCallAt[$host];
            $remainingSeconds = $this->minCallIntervalSeconds - $elapsedSeconds;

            if ($remainingSeconds > 0) {
                usleep((int) round($remainingSeconds * 1_000_000.0));
            }
        }

        $this->lastCallAt[$host] = microtime(true);
    }
}
