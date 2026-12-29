<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Sources\RacerComments;

use BVP\Scraper\Stadiums\Archive;
use BVP\Scraper\Stadiums\Contracts\RacerCommentSource;
use BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException;
use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\Kind;
use BVP\Scraper\Stadiums\Normalizers\Normalizer;
use BVP\Scraper\Stadiums\SourceDescriptor;
use Carbon\CarbonInterface;
use Symfony\Component\DomCrawler\Crawler;

/**
 * Reads ピットの声 of the Gamagori official site.
 *
 * The words of all the racers of a day are in one script, keyed by registration
 * number. The script does not name its day, so the race pages that load it are
 * read as well. They name the day and carry the names and the ranks.
 *
 * @psalm-import-type RacerComment from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentRacer from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentsResult from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 *
 * @author shimomo
 */
final class GamagoriSource implements RacerCommentSource
{
    public const string URL_FORMAT = 'https://www.gamagori-kyotei.com/asp/gamagori/kyogi/kyogihtml/js/comment%s07.js';

    public const string RACE_URL_FORMAT = 'https://www.gamagori-kyotei.com/asp/gamagori/kyogi/kyogihtml/comment/comment%s07%02d.htm';

    private const string TABLE = 'table.ta_kyogi';

    private const array HEADERS = [
        '予想', '枠番', '選手名登番（期）支部 / 年齢', '級別', 'モーターパワー(10段階)', '出足', '伸び', '回り足', 'コメント',
    ];

    /** The images that the page puts beside the words read 前日記事 and 本日記事. */
    private const string PREVIOUS_DAY = '前日記事';

    private const string SAME_DAY = '本日記事';

    private const string STRING = "'((?:[^'\\\\]|\\\\.)*)'";

    /**
     * @param \BVP\Scraper\Stadiums\Http\Fetcher $fetcher
     */
    public function __construct(private readonly Fetcher $fetcher)
    {
    }

    /**
     * @return \BVP\Scraper\Stadiums\SourceDescriptor
     */
    public static function descriptor(): SourceDescriptor
    {
        return new SourceDescriptor(
            key: 'gamagori',
            kind: Kind::RacerComments,
            stadiumNumbers: [7],
            hosts: [7 => 'www.gamagori-kyotei.com'],
            archive: Archive::unknown(),
            liveOnly: false,
            datedPage: true,
            factory: static fn(Fetcher $fetcher): self => new self($fetcher),
        );
    }

    /**
     * @param \Carbon\CarbonInterface $date
     * @param int $stadiumNumber
     * @return ?RacerCommentsResult
     * @throws \BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException
     */
    #[\Override]
    public function scrapeDay(CarbonInterface $date, int $stadiumNumber): ?array
    {
        $url = sprintf(self::URL_FORMAT, $date->format('Ymd'));
        $script = $this->fetcher->getContent($url);

        if ($script === null) {
            return null;
        }

        $comments = $this->comments($script, $url);

        return RaceLoop::run(
            'gamagori',
            $url,
            $date,
            $stadiumNumber,
            fn(int $race): RaceReading => $this->race($date, $race, $comments),
        );
    }

    /**
     * @param \Carbon\CarbonInterface $date
     * @param int $race
     * @param array<int, list<RacerComment>> $comments
     * @return \BVP\Scraper\Stadiums\Sources\RacerComments\RaceReading
     * @throws \BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException
     */
    private function race(CarbonInterface $date, int $race, array $comments): RaceReading
    {
        $url = sprintf(self::RACE_URL_FORMAT, $date->format('Ymd'), $race);
        $crawler = $this->fetcher->get($url);

        if ($crawler === null) {
            return RaceReading::missing();
        }

        $table = $crawler->filter(self::TABLE);

        if ($table->count() === 0) {
            throw new UnexpectedPageException('The page skeleton is gone: ' . $url);
        }

        $headers = [];

        foreach ($table->first()->filter('th') as $node) {
            $headers[] = trim(preg_replace('/\s+/u', ' ', $node->textContent) ?? '');
        }

        if ($headers !== self::HEADERS) {
            throw new UnexpectedPageException('The column layout has changed: ' . $url);
        }

        $racers = [];
        $pageDateSource = null;

        foreach ($table->first()->filter('tr') as $node) {
            $row = new Crawler($node);
            $anchor = $row->filter('div.name a');
            $line = $row->filter('div.number');

            // The link opens the profile by an id made of the day, the race and the frame.
            if (
                $anchor->count() === 0
                || $line->count() === 0
                || preg_match('/sensyu(\d{8})\d{4}/', (string) $anchor->first()->attr('onclick'), $day) !== 1
                || preg_match('/^\s*(\d{4})(?!\d)/', $line->first()->text('', false), $matches) !== 1
            ) {
                continue;
            }

            $number = Normalizer::number($matches[1]);

            if ($number === null) {
                continue;
            }

            $pageDateSource ??= $day[1];
            $rank = $row->filter('td.class');
            $rankSource = $rank->count() > 0 ? Normalizer::text($rank->first()->text('', false)) : null;

            $racers[$number] = [
                'number_source' => $matches[1],
                'number' => $number,
                'name' => Normalizer::name($anchor->first()->text('', false)),
                'rank_source' => $rankSource,
                'rank_number' => Normalizer::rankNumber($rankSource),
                'comments' => $comments[$number] ?? [],
            ];
        }

        if ($racers === []) {
            throw new UnexpectedPageException('No racer row could be read: ' . $url);
        }

        if ($pageDateSource !== $date->format('Ymd')) {
            return RaceReading::closed();
        }

        return RaceReading::of($racers, $pageDateSource);
    }

    /**
     * The script holds one function per kind of comment, each a chain of branches on the registration number.
     *
     * @param string $script
     * @param string $url
     * @return array<int, list<RacerComment>>
     * @throws \BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException
     */
    private function comments(string $script, string $url): array
    {
        $functions = [];

        foreach (preg_split('/^function\s+/m', $script) ?: [] as $function) {
            if (preg_match('/^(\w+)/', $function, $matches) === 1) {
                $functions[$matches[1]] = $function;
            }
        }

        if (!isset($functions['funcBeforeComment'], $functions['funcToDayComment'])) {
            throw new UnexpectedPageException('The script no longer holds the comments: ' . $url);
        }

        $comments = [];

        foreach ([
            [$functions['funcBeforeComment'], self::PREVIOUS_DAY, 'previous_day'],
            [$functions['funcToDayComment'], self::SAME_DAY, 'same_day'],
        ] as [$function, $labelSource, $label]) {
            foreach ($this->branches('strTouban', '\d{4}', $function) as [$number, $branch]) {
                $text = $this->assigned($branch, '/strComment = ' . self::STRING . '/su');

                if ($text !== '') {
                    $comments[(int) $number][] = CommentLabel::comment($labelSource, $label, $text);
                }
            }
        }

        // The site loads this one only when it is there. It holds what was said before a given race of the day.
        foreach ($this->branches('strTouban', '\d{4}', $functions['funcToDayNewComment'] ?? '') as [$number, $branch]) {
            foreach ($this->branches('strOrder', '\d', $branch) as [, $entry]) {
                $text = $this->assigned($entry, '/strType === \'1\'\s*\)\s*\{\s*strComment = ' . self::STRING . '/su');
                $race = $this->assigned($entry, '/strType === \'3\'\s*\)\s*\{\s*strComment = ' . self::STRING . '/su');

                if ($text === '') {
                    continue;
                }

                $comment = CommentLabel::comment($race === '' || $race === '0' ? null : $race . 'R前', 'same_day', $text);

                // A racer who runs twice has the same branch twice.
                if (!in_array($comment, $comments[(int) $number] ?? [], true)) {
                    $comments[(int) $number][] = $comment;
                }
            }
        }

        return $comments;
    }

    /**
     * @param string $variable
     * @param string $value
     * @param string $code
     * @return list<array{string, string}>
     */
    private function branches(string $variable, string $value, string $code): array
    {
        $parts = preg_split('/' . $variable . " === '(" . $value . ")'/", $code, -1, PREG_SPLIT_DELIM_CAPTURE) ?: [];
        $branches = [];

        for ($i = 1; $i + 1 < count($parts); $i += 2) {
            $branches[] = [$parts[$i], $parts[$i + 1]];
        }

        return $branches;
    }

    /**
     * @param string $code
     * @param non-empty-string $pattern
     * @return string
     */
    private function assigned(string $code, string $pattern): string
    {
        return preg_match($pattern, $code, $matches) === 1 ? Normalizer::multiline(stripslashes($matches[1] ?? '')) : '';
    }
}
