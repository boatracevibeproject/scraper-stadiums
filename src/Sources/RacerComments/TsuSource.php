<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Sources\RacerComments;

use BVP\Scraper\Stadiums\Archive;
use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\Kind;
use BVP\Scraper\Stadiums\SourceDescriptor;
use Carbon\CarbonInterface;
use Symfony\Component\DomCrawler\Crawler;

/**
 * Reads the comment tab in the race cards of the Tsu official site.
 *
 * @author shimomo
 */
final class TsuSource extends CommonCmsSource
{
    public const string URL_FORMAT = 'https://www.boatrace-tsu.com/modules/yosou/group-syussou.php?day=%s&race=%d&kind=1&if=1';

    /**
     * @return \BVP\Scraper\Stadiums\SourceDescriptor
     */
    #[\Override]
    public static function descriptor(): SourceDescriptor
    {
        return new SourceDescriptor(
            key: 'tsu',
            kind: Kind::RacerComments,
            stadiumNumbers: [9],
            hosts: [9 => 'www.boatrace-tsu.com'],
            archive: Archive::unknown(),
            liveOnly: false,
            datedPage: true,
            factory: static fn(Fetcher $fetcher): self => new self($fetcher),
        );
    }

    #[\Override]
    protected function table(): string
    {
        return 'table.par-table01.comment';
    }

    #[\Override]
    protected function headers(): array
    {
        return [
            '枠', '選手名登番/支部/年齢/級', '選手コメント', '過去コメント',
        ];
    }

    #[\Override]
    protected function pageDateSource(Crawler $crawler, CarbonInterface $date, array $racers): ?string
    {
        return $this->dateInHistories($crawler, $date, $racers, 'div.history td.col1');
    }

    #[\Override]
    protected function comments(Crawler $rows): array
    {
        return $this->previousDayComment($rows, 'td.col3 span.z_comment');
    }
}
