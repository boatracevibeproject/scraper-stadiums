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
 * Reads the racer comments in the race cards of the Tokuyama official site.
 *
 * The page names its day in the heading of the tide table.
 *
 * @author shimomo
 */
final class TokuyamaSource extends CommonCmsSource
{
    public const string URL_FORMAT = 'https://www.boatrace-tokuyama.jp/modules/yosou/syussou.php?day=%s&race=%d&if=1';

    /**
     * @return \BVP\Scraper\Stadiums\SourceDescriptor
     */
    #[\Override]
    public static function descriptor(): SourceDescriptor
    {
        return new SourceDescriptor(
            key: 'tokuyama',
            kind: Kind::RacerComments,
            stadiumNumbers: [18],
            hosts: [18 => 'www.boatrace-tokuyama.jp'],
            archive: Archive::unknown(),
            liveOnly: false,
            datedPage: true,
            factory: static fn(Fetcher $fetcher): self => new self($fetcher),
        );
    }

    #[\Override]
    protected function table(): string
    {
        return 'table.c_table.syussou';
    }

    #[\Override]
    protected function headers(): array
    {
        return [
            '印', '枠', '級別/登録番号選手名支部/出身地/年齢', 'FL', '平均ST', '全国', '当地', 'モーター',
            'ボート', '選手コメント', 'モーター評価', '早見', '勝率2連対率', 'No2連対率',
        ];
    }

    #[\Override]
    protected function pageDateSource(Crawler $crawler, CarbonInterface $date, array $racers): ?string
    {
        $heading = $crawler->filter('span.tide_ttl');

        if ($heading->count() === 0) {
            return null;
        }

        return preg_match('/^\d{4}年\d{2}月\d{2}日/u', $heading->first()->text(), $matches) === 1 ? $matches[0] : null;
    }

    #[\Override]
    protected function comments(Crawler $rows): array
    {
        return $this->previousDayComment($rows, 'td.col10');
    }
}
