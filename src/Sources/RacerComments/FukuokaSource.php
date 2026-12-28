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
 * Reads the racer comments in the race cards of the Fukuoka official site.
 *
 * @author shimomo
 */
final class FukuokaSource extends CommonCmsSource
{
    public const string URL_FORMAT = 'https://www.boatrace-fukuoka.com/modules/yosou/syussou.php?day=%s&race=%d&if=1&nowmode=1';

    /**
     * @return \BVP\Scraper\Stadiums\SourceDescriptor
     */
    #[\Override]
    public static function descriptor(): SourceDescriptor
    {
        return new SourceDescriptor(
            key: 'fukuoka',
            kind: Kind::RacerComments,
            stadiumNumbers: [22],
            hosts: [22 => 'www.boatrace-fukuoka.com'],
            archive: Archive::unknown(),
            liveOnly: false,
            datedPage: true,
            factory: static fn(Fetcher $fetcher): self => new self($fetcher),
        );
    }

    #[\Override]
    protected function table(): string
    {
        return 'table.com-yosou-table.syussou';
    }

    #[\Override]
    protected function headers(): array
    {
        return [
            '印', '艇番', '級別/支部レーサー名登録番号/出身地/年齢', 'FL', '平均ST', '全国成績', '当地成績', 'モーター',
            'モーター評価', '早見', '過去コメント', '勝率2連対率', '勝率2連対率', '番号2連対率', '出足', 'まわり足',
            '伸び足',
        ];
    }

    #[\Override]
    protected function pageDateSource(Crawler $crawler, CarbonInterface $date, array $racers): ?string
    {
        return $this->dateInHistories($crawler, $date, $racers, 'li.item-date');
    }

    #[\Override]
    protected function comments(Crawler $rows): array
    {
        return $this->previousDayComment($rows, 'td.comment dd');
    }
}
