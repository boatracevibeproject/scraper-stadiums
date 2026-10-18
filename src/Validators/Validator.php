<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Validators;

use ValueError;

/**
 * @author shimomo
 */
final class Validator
{
    /**
     * @param int $stadiumNumber
     * @return void
     * @throws \ValueError
     */
    public static function validateStadiumNumber(int $stadiumNumber): void
    {
        if ($stadiumNumber <= 0 || $stadiumNumber >= 25) {
            throw new ValueError(
                sprintf('$stadiumNumber must be between 1 and 24, %d given.', $stadiumNumber)
            );
        }
    }
}
