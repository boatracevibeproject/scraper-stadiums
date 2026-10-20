<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests;

use BVP\Scraper\Stadiums\Kind;
use BVP\Scraper\Stadiums\Registry;
use PHPUnit\Framework\TestCase;

/**
 * @author shimomo
 */
final class RegistryDefaultTest extends TestCase
{
    public function testDefaultRegistryServesTheFourStadiums(): void
    {
        $registry = Registry::default();

        $this->assertSame(
            ['omura', 'karatsu', 'ashiya', 'wakamatsu'],
            array_map(static fn($d) => $d->key, $registry->sourcesFor(Kind::RacerComments)),
        );
        $this->assertSame([24], $registry->sourcesFor(Kind::RacerComments, 24)[0]->stadiumNumbers);
        $karatsu = $registry->find(Kind::RacerComments, 'karatsu');
        $this->assertNotNull($karatsu);
        $this->assertSame('www.boatrace-karatsu.jp', $karatsu->hosts[23]);
        $this->assertSame('wakamatsu', $registry->sourcesFor(Kind::RacerComments, 20)[0]->key);
        $this->assertSame('www.wmb.jp', $registry->sourcesFor(Kind::RacerComments, 20)[0]->hosts[20]);
    }

    public function testEachCallReturnsANewInstance(): void
    {
        $this->assertNotSame(Registry::default(), Registry::default());
    }
}
