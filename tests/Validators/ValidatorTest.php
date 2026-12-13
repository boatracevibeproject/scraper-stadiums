<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\Validators;

use BVP\Scraper\Stadiums\Validators\Validator;
use PHPUnit\Framework\Attributes\DoesNotPerformAssertions;
use PHPUnit\Framework\TestCase;
use ValueError;

/**
 * @author shimomo
 */
final class ValidatorTest extends TestCase
{
    #[DoesNotPerformAssertions]
    public function testAcceptsOneThroughTwentyFour(): void
    {
        foreach ([1, 24] as $stadiumNumber) {
            Validator::validateStadiumNumber($stadiumNumber);
        }
    }

    public function testRejectsZero(): void
    {
        $this->expectException(ValueError::class);
        Validator::validateStadiumNumber(0);
    }

    public function testRejectsTwentyFive(): void
    {
        $this->expectException(ValueError::class);
        Validator::validateStadiumNumber(25);
    }
}
