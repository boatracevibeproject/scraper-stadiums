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
    public function testDefaultRegistryServesTheStadiumsWithRacerComments(): void
    {
        $registry = Registry::default();

        $this->assertSame(
            [
                'omura' => [24],
                'karatsu' => [23],
                'ashiya' => [21],
                'wakamatsu' => [20],
                'hamanako' => [6],
                'gamagori' => [7],
                'tokoname' => [8],
                'tsu' => [9],
                'mikuni' => [10],
                'suminoe' => [12],
                'amagasaki' => [13],
                'naruto' => [14],
                'kojima' => [16],
                'miyajima' => [17],
                'tokuyama' => [18],
                'shimonoseki' => [19],
                'fukuoka' => [22],
            ],
            array_column($registry->sourcesFor(Kind::RacerComments), 'stadiumNumbers', 'key'),
        );
        $this->assertSame([24], $registry->sourcesFor(Kind::RacerComments, 24)[0]->stadiumNumbers);
        $karatsu = $registry->find(Kind::RacerComments, 'karatsu');
        $this->assertNotNull($karatsu);
        $this->assertSame('www.boatrace-karatsu.jp', $karatsu->hosts[23]);
        $this->assertSame('wakamatsu', $registry->sourcesFor(Kind::RacerComments, 20)[0]->key);
        $this->assertSame('www.wmb.jp', $registry->sourcesFor(Kind::RacerComments, 20)[0]->hosts[20]);
    }

    public function testEachSourceNamesAHostForItsStadium(): void
    {
        foreach (Registry::default()->sourcesFor(Kind::RacerComments) as $descriptor) {
            $this->assertSame($descriptor->stadiumNumbers, array_keys($descriptor->hosts), $descriptor->key);
        }
    }

    public function testEachCallReturnsANewInstance(): void
    {
        $this->assertNotSame(Registry::default(), Registry::default());
    }
}
