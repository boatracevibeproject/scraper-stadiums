<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums;

use Closure;

/**
 * @author shimomo
 */
final readonly class SourceDescriptor
{
    /**
     * @param string                                                  $key
     * @param Kind                                                    $kind
     * @param list<int<1,24>>                                         $stadiumNumbers
     * @param array<int<1,24>, string>                                $hosts
     * @param Archive                                                 $archive
     * @param bool                                                    $liveOnly
     * @param bool                                                    $datedPage
     * @param \Closure(\BVP\Scraper\Stadiums\Http\Fetcher): object    $factory
     */
    public function __construct(
        public string $key,
        public Kind $kind,
        public array $stadiumNumbers,
        public array $hosts,
        public Archive $archive,
        public bool $liveOnly,
        public bool $datedPage,
        public Closure $factory,
    ) {
    }

    /**
     * @param int $stadiumNumber
     * @return bool
     */
    public function serves(int $stadiumNumber): bool
    {
        return in_array($stadiumNumber, $this->stadiumNumbers, true);
    }
}
