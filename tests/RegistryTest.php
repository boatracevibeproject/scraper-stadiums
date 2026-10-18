<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests;

use BVP\Scraper\Stadiums\Archive;
use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\Kind;
use BVP\Scraper\Stadiums\Registry;
use BVP\Scraper\Stadiums\SourceDescriptor;
use InvalidArgumentException;
use PHPUnit\Framework\TestCase;
use stdClass;

/**
 * @author shimomo
 */
final class RegistryTest extends TestCase
{
    /**
     * @param string    $key
     * @param list<int<1,24>> $stadiums
     * @return SourceDescriptor
     */
    private function descriptor(string $key, array $stadiums): SourceDescriptor
    {
        $hosts = [];
        foreach ($stadiums as $n) {
            $hosts[$n] = 'example.test';
        }

        return new SourceDescriptor(
            key: $key,
            kind: Kind::RacerComments,
            stadiumNumbers: $stadiums,
            hosts: $hosts,
            archive: Archive::unknown(),
            liveOnly: false,
            datedPage: true,
            factory: fn(Fetcher $f): object => new stdClass(),
        );
    }

    public function testSourcesForFiltersByKindAndStadiumInRegistrationOrder(): void
    {
        $registry = new Registry();
        $registry->register($this->descriptor('a', [24, 23]));
        $registry->register($this->descriptor('b', [24]));

        $keys = static fn(array $list): array => array_map(static fn(SourceDescriptor $d): string => $d->key, $list);

        $this->assertSame(['a', 'b'], $keys($registry->sourcesFor(Kind::RacerComments)));
        $this->assertSame(['a'], $keys($registry->sourcesFor(Kind::RacerComments, 23)));
        $this->assertSame([], $registry->sourcesFor(Kind::RacerComments, 1));
    }

    public function testFindReturnsNullForUnknownKey(): void
    {
        $registry = new Registry();
        $registry->register($this->descriptor('a', [24]));

        $this->assertNull($registry->find(Kind::RacerComments, 'zzz'));
        $this->assertSame('a', $registry->find(Kind::RacerComments, 'a')?->key);
    }

    public function testRegisterRejectsADuplicateKey(): void
    {
        $registry = new Registry();
        $registry->register($this->descriptor('a', [24]));

        $this->expectException(InvalidArgumentException::class);
        $registry->register($this->descriptor('a', [23]));
    }
}
