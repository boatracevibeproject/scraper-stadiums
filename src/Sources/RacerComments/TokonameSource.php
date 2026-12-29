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
 * Reads the comment tab in the race cards of the Tokoname official site.
 *
 * The words tagged 記者 are those of a reporter and get no label.
 *
 * @author shimomo
 */
final class TokonameSource extends CommonCmsSource
{
    public const string URL_FORMAT = 'https://www.boatrace-tokoname.jp/modules/yosou/group-syussou.php?day=%s&race=%d&kind=1&if=1';

    /**
     * @return \BVP\Scraper\Stadiums\SourceDescriptor
     */
    #[\Override]
    public static function descriptor(): SourceDescriptor
    {
        return new SourceDescriptor(
            key: 'tokoname',
            kind: Kind::RacerComments,
            stadiumNumbers: [8],
            hosts: [8 => 'www.boatrace-tokoname.jp'],
            archive: Archive::unknown(),
            liveOnly: false,
            datedPage: true,
            factory: static fn(Fetcher $fetcher): self => new self($fetcher),
        );
    }

    #[\Override]
    protected function table(): string
    {
        return 'table.par-table01.syussou-comment';
    }

    #[\Override]
    protected function headers(): array
    {
        return [
            '枠', '級別/登録番号選手名支部/出身地/年齢', '選手コメント', '過去',
        ];
    }

    #[\Override]
    protected function pageDateSource(Crawler $crawler, CarbonInterface $date, array $racers): ?string
    {
        return $this->dateInDayTabs($crawler);
    }

    #[\Override]
    protected function comments(Crawler $rows): array
    {
        return $this->taggedComments(
            $rows,
            'tr',
            'td.comment-table01.tag span.par-ico_comment_tag',
            'td.comment-table01.comment',
            ['前日' => 'previous_day', '直前' => 'same_day'],
        );
    }
}
