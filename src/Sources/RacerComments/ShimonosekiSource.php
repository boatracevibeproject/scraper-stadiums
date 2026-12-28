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
 * Reads the comment tab in the pre-race pages of the Shimonoseki official site.
 *
 * @author shimomo
 */
final class ShimonosekiSource extends CommonCmsSource
{
    public const string URL_FORMAT = 'https://www.boatrace-shimonoseki.jp/modules/yosou/group-cyokuzen.php?day=%s&race=%d&kind=3&if=1';

    /**
     * @return \BVP\Scraper\Stadiums\SourceDescriptor
     */
    #[\Override]
    public static function descriptor(): SourceDescriptor
    {
        return new SourceDescriptor(
            key: 'shimonoseki',
            kind: Kind::RacerComments,
            stadiumNumbers: [19],
            hosts: [19 => 'www.boatrace-shimonoseki.jp'],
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
            '枠', '級別/登録番号選手名支部/出身地/年齢', '前日コメント', '過去コメント',
        ];
    }

    #[\Override]
    protected function pageDateSource(Crawler $crawler, CarbonInterface $date, array $racers): ?string
    {
        return $this->dateInHistories($crawler, $date, $racers, 'table.history th.col1');
    }

    #[\Override]
    protected function comments(Crawler $rows): array
    {
        return $this->previousDayComment($rows, 'td.col3');
    }
}
