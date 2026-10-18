<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests;

use BVP\Scraper\Stadiums\Contracts\RacerCommentSource;
use Carbon\CarbonInterface;

/**
 * A source that answers with where the call was routed, for facade tests.
 *
 * @author shimomo
 */
final class FakeRacerCommentSource implements RacerCommentSource
{
    /**
     * @param string $key
     */
    public function __construct(private readonly string $key)
    {
    }

    /**
     * @param CarbonInterface $date
     * @param int             $stadiumNumber
     * @return array<string, mixed>
     *
     * @psalm-suppress LessSpecificImplementedReturnType, InvalidReturnStatement, InvalidReturnType
     */
    #[\Override]
    public function scrapeDay(CarbonInterface $date, int $stadiumNumber): ?array
    {
        return ['source' => $this->key, 'date' => $date->toDateString(), 'stadium_number' => $stadiumNumber];
    }
}
