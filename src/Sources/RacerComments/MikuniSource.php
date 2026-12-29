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
 * Reads the racer comments in the race cards of the Mikuni official site.
 *
 * @author shimomo
 */
final class MikuniSource extends CommonCmsSource
{
    public const string URL_FORMAT = 'https://www.boatrace-mikuni.jp/modules/yosou/group-syussou.php?day=%s&race=%d&if=1';

    /**
     * @return \BVP\Scraper\Stadiums\SourceDescriptor
     */
    #[\Override]
    public static function descriptor(): SourceDescriptor
    {
        return new SourceDescriptor(
            key: 'mikuni',
            kind: Kind::RacerComments,
            stadiumNumbers: [10],
            hosts: [10 => 'www.boatrace-mikuni.jp'],
            archive: Archive::unknown(),
            liveOnly: false,
            datedPage: true,
            factory: static fn(Fetcher $fetcher): self => new self($fetcher),
        );
    }

    #[\Override]
    protected function table(): string
    {
        return 'table.par-table01.syussou';
    }

    #[\Override]
    protected function headers(): array
    {
        return [
            '評価', '枠', '級別/登録番号選手名支部/出身地/年齢', 'FL', '平均ST', '全国', '当地', 'モーター',
            'ボート', '選手コメント', '早見', '勝率2連対率', 'No.2連対率',
        ];
    }

    #[\Override]
    protected function pageDateSource(Crawler $crawler, CarbonInterface $date, array $racers): ?string
    {
        return $this->dateInHistories($crawler, $date, $racers, 'div.comment_history th.col1');
    }

    #[\Override]
    protected function comments(Crawler $rows): array
    {
        return $this->previousDayComment($rows, 'td.col10');
    }
}
