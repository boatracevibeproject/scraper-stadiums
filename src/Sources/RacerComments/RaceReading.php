<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Sources\RacerComments;

/**
 * What one race page turned out to be.
 *
 * @psalm-import-type RacerCommentRacer from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 *
 * @author shimomo
 */
final readonly class RaceReading
{
    /**
     * @param bool $closed
     * @param array<int, RacerCommentRacer> $racers
     * @param ?string $pageDateSource
     */
    private function __construct(
        public bool $closed,
        public array $racers = [],
        public ?string $pageDateSource = null,
    ) {
    }

    /**
     * The site has nothing for the whole day, so the other races need not be asked for.
     *
     * @return self
     */
    public static function closed(): self
    {
        return new self(true);
    }

    /**
     * This race is not out, or not out yet.
     *
     * @return self
     */
    public static function missing(): self
    {
        return new self(false);
    }

    /**
     * @param array<int, RacerCommentRacer> $racers
     * @param ?string $pageDateSource
     * @return self
     */
    public static function of(array $racers, ?string $pageDateSource): self
    {
        return new self(false, $racers, $pageDateSource);
    }
}
