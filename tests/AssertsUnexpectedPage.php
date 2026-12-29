<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests;

use BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException;

/**
 * @psalm-require-extends \PHPUnit\Framework\TestCase
 *
 * @author shimomo
 */
trait AssertsUnexpectedPage
{
    /**
     * @param string $message
     * @param callable(): mixed $run
     * @return void
     */
    private function assertUnexpectedPage(string $message, callable $run): void
    {
        try {
            $run();
        } catch (UnexpectedPageException $exception) {
            $this->assertStringContainsString($message, $exception->getMessage());

            return;
        }

        $this->fail('No UnexpectedPageException was thrown.');
    }
}
