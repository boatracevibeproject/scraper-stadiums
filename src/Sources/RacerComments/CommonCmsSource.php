<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Sources\RacerComments;

use BVP\Scraper\Stadiums\Contracts\RacerCommentSource;
use BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException;
use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\Normalizers\Normalizer;
use BVP\Scraper\Stadiums\SourceDescriptor;
use Carbon\CarbonInterface;
use Symfony\Component\DomCrawler\Crawler;

/**
 * Reads the race pages of the CMS that many of the official sites share.
 *
 * The sites differ in the table, the columns, the place of the comment and the
 * way the page names its day. Only those are left to the subclasses.
 *
 * @psalm-import-type RacerComment from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentRacer from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentsResult from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 *
 * @author shimomo
 */
abstract class CommonCmsSource implements RacerCommentSource
{
    /**
     * Takes the day (YYYYMMDD) and the race number. Each stadium has its own.
     *
     * @var string
     */
    public const string URL_FORMAT = '';

    /** Stands for the day of a page whose comments are not those of the day asked for. */
    private const string NOT_OUT = '';

    private const string CLOSED = '次節開催までしばらくお待ちください';

    private const string PENDING = '更新までしばらくお待ちください';

    /**
     * @param \BVP\Scraper\Stadiums\Http\Fetcher $fetcher
     */
    final public function __construct(private readonly Fetcher $fetcher)
    {
    }

    /**
     * @return \BVP\Scraper\Stadiums\SourceDescriptor
     */
    abstract public static function descriptor(): SourceDescriptor;

    /**
     * @return string
     */
    abstract protected function table(): string;

    /**
     * @return list<string>
     */
    abstract protected function headers(): array;

    /**
     * The raw text in which the page names its day, or null when it does not name one.
     *
     * @param \Symfony\Component\DomCrawler\Crawler $crawler
     * @param \Carbon\CarbonInterface $date
     * @param array<int, RacerCommentRacer> $racers The racers read from the page.
     * @return ?string
     */
    abstract protected function pageDateSource(Crawler $crawler, CarbonInterface $date, array $racers): ?string;

    /**
     * @param \Symfony\Component\DomCrawler\Crawler $rows The table rows of one racer.
     * @return list<RacerComment>
     */
    abstract protected function comments(Crawler $rows): array;

    /**
     * @param \Carbon\CarbonInterface $date
     * @param int $stadiumNumber
     * @return ?RacerCommentsResult
     * @throws \BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException
     */
    #[\Override]
    final public function scrapeDay(CarbonInterface $date, int $stadiumNumber): ?array
    {
        return RaceLoop::run(
            static::descriptor()->key,
            $this->url($date, 1),
            $date,
            $stadiumNumber,
            fn(int $race): RaceReading => $this->race($date, $this->url($date, $race)),
        );
    }

    /**
     * Whether the page may stand without a date. Such a source must not be asked for another day than today.
     *
     * @return bool
     */
    protected function undated(): bool
    {
        return false;
    }

    /**
     * Reads the day from the day tabs that an inline script writes into the parent page.
     *
     * @param \Symfony\Component\DomCrawler\Crawler $crawler
     * @return ?string
     */
    final protected function dateInDayTabs(Crawler $crawler): ?string
    {
        foreach ($crawler->filter('script') as $node) {
            if (preg_match('/tab_nthday_item\b[^"]*\bcurrent\b[^"]*"\s+day=\\\\?"(\d{8})/', $node->textContent, $matches) === 1) {
                return $matches[1];
            }
        }

        return null;
    }

    /**
     * Looks up the comments shown on the page in the dated entries of the comment histories. An
     * entry for the day is not enough, as a history goes on past the day of the page: the entries
     * for the day have to be the comments shown. Most of them, as a racer may repeat the words of
     * another day and a single entry may lag behind.
     *
     * @param \Symfony\Component\DomCrawler\Crawler $crawler
     * @param \Carbon\CarbonInterface $date
     * @param array<int, RacerCommentRacer> $racers
     * @param string $selector The cells that hold the days.
     * @return ?string
     */
    final protected function dateInHistories(Crawler $crawler, CarbonInterface $date, array $racers, string $selector): ?string
    {
        $days = $crawler->filter($selector);

        if ($days->count() === 0) {
            return null;
        }

        $day = $date->format('Y/m/d');
        $entries = '';

        foreach ($days as $node) {
            if (Normalizer::text($node->textContent) === $day) {
                $entries .= $this->entry(new Crawler($node)) . "\n";
            }
        }

        $shown = 0;
        $found = 0;

        foreach ($racers as $racer) {
            foreach ($racer['comments'] as $comment) {
                $shown++;
                $found += str_contains($entries, $this->squash($comment['text'])) ? 1 : 0;
            }
        }

        return $found * 2 > $shown ? $day : self::NOT_OUT;
    }

    /**
     * The text of a history entry: the row of the day and the rows after it, up to the next day.
     *
     * @param \Symfony\Component\DomCrawler\Crawler $day
     * @return string
     */
    private function entry(Crawler $day): string
    {
        $row = $day->closest('tr, ul');

        if ($row === null) {
            return '';
        }

        $text = $this->squash($row->text('', false));

        foreach ($row->nextAll() as $node) {
            $next = $this->squash($node->textContent);

            if (preg_match('#^\d{4}/\d{2}/\d{2}#', $next) === 1) {
                break;
            }

            $text .= $next;
        }

        return $text;
    }

    /**
     * @param string $text
     * @return string
     */
    private function squash(string $text): string
    {
        return preg_replace('/\s+|＜ｂｒ＞/iu', '', $text) ?? '';
    }

    /**
     * Reads the lines that carry a tag such as 前日 next to the words.
     *
     * @param \Symfony\Component\DomCrawler\Crawler $rows
     * @param string $line
     * @param string $tag
     * @param string $body
     * @param array<string, string> $labels
     * @return list<RacerComment>
     */
    final protected function taggedComments(Crawler $rows, string $line, string $tag, string $body, array $labels): array
    {
        $comments = [];

        foreach ($rows->filter($line) as $node) {
            $crawler = new Crawler($node);
            $words = $crawler->filter($body);

            if ($words->count() === 0) {
                continue;
            }

            $text = $this->words($words->first()->html());

            if ($text === '') {
                continue;
            }

            $source = $crawler->filter($tag);
            $labelSource = $source->count() > 0 ? Normalizer::text($source->first()->text('', false)) : null;

            $comments[] = CommentLabel::comment($labelSource, $labelSource !== null ? $labels[$labelSource] ?? null : null, $text);
        }

        return $comments;
    }

    /**
     * Reads the one untagged comment of a site that shows what the racer said the day before.
     *
     * @param \Symfony\Component\DomCrawler\Crawler $rows
     * @param string $cell
     * @return list<RacerComment>
     */
    final protected function previousDayComment(Crawler $rows, string $cell): array
    {
        $words = $rows->filter($cell);

        if ($words->count() === 0) {
            return [];
        }

        $html = preg_replace('/<div class="comment_history">.*$/su', '', $words->first()->html()) ?? '';
        $text = $this->words($html);

        return $text === '' ? [] : [CommentLabel::comment(null, 'previous_day', $text)];
    }

    /**
     * Some of the comments hold a line break that was typed in full width and so never became a tag.
     *
     * @param string $html
     * @return string
     */
    private function words(string $html): string
    {
        return Normalizer::multiline(preg_replace('/＜ｂｒ＞/iu', '<br>', $html) ?? '');
    }

    /**
     * @param \Carbon\CarbonInterface $date
     * @param int $race
     * @return string
     */
    private function url(CarbonInterface $date, int $race): string
    {
        return sprintf(static::URL_FORMAT, $date->format('Ymd'), $race);
    }

    /**
     * @param \Carbon\CarbonInterface $date
     * @param string $url
     * @return \BVP\Scraper\Stadiums\Sources\RacerComments\RaceReading
     * @throws \BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException
     */
    private function race(CarbonInterface $date, string $url): RaceReading
    {
        $crawler = $this->fetcher->get($url);

        if ($crawler === null) {
            return RaceReading::missing();
        }

        $text = $crawler->filter('body')->text('', false);

        if (str_contains($text, self::CLOSED)) {
            return RaceReading::closed();
        }

        if (str_contains($text, self::PENDING)) {
            return RaceReading::missing();
        }

        $table = $crawler->filter($this->table());

        if ($table->count() === 0) {
            throw new UnexpectedPageException('The page skeleton is gone: ' . $url);
        }

        $rows = $this->rows($table->first());

        if ($this->headerTexts($rows) !== $this->headers()) {
            throw new UnexpectedPageException('The column layout has changed: ' . $url);
        }

        $racers = $this->racers($rows);

        if ($racers === []) {
            throw new UnexpectedPageException('No racer row could be read: ' . $url);
        }

        $pageDateSource = $this->pageDateSource($crawler, $date, $racers);

        if ($pageDateSource === self::NOT_OUT) {
            return RaceReading::missing();
        }

        if ($pageDateSource !== null && !$this->isSameDay($pageDateSource, $date)) {
            return RaceReading::closed();
        }

        // Without any comment there is nothing to date yet, and RaceLoop takes the race as missing.
        if ($pageDateSource === null && !$this->undated() && array_filter(array_column($racers, 'comments')) !== []) {
            throw new UnexpectedPageException('The page no longer names its day: ' . $url);
        }

        return RaceReading::of($racers, $pageDateSource);
    }

    /**
     * @param string $pageDateSource
     * @param \Carbon\CarbonInterface $date
     * @return bool
     */
    private function isSameDay(string $pageDateSource, CarbonInterface $date): bool
    {
        return preg_replace('/\D/', '', $pageDateSource) === $date->format('Ymd');
    }

    /**
     * The rows of the table itself, without those of the tables nested in its cells.
     *
     * @param \Symfony\Component\DomCrawler\Crawler $table
     * @return list<\Symfony\Component\DomCrawler\Crawler>
     */
    private function rows(Crawler $table): array
    {
        $rows = [];

        foreach ($table->filter('tr') as $node) {
            $row = new Crawler($node);

            if ($row->closest('table')?->getNode(0) === $table->getNode(0)) {
                $rows[] = $row;
            }
        }

        return $rows;
    }

    /**
     * @param list<\Symfony\Component\DomCrawler\Crawler> $rows
     * @return list<string>
     */
    private function headerTexts(array $rows): array
    {
        $headers = [];

        foreach ($rows as $row) {
            foreach ($row->children('th') as $node) {
                $headers[] = trim(preg_replace('/\s+/u', ' ', $node->textContent) ?? '');
            }
        }

        return $headers;
    }

    /**
     * A racer takes one row or several. A row that names a racer starts the next one.
     *
     * @param list<\Symfony\Component\DomCrawler\Crawler> $rows
     * @return array<int, RacerCommentRacer>
     */
    private function racers(array $rows): array
    {
        /** @var list<\Symfony\Component\DomCrawler\Crawler> $groups */
        $groups = [];

        foreach ($rows as $row) {
            if ($row->filter('li.com-rname')->count() > 0) {
                $groups[] = $row;
            } elseif ($groups !== []) {
                $groups[array_key_last($groups)]->add($row->getNode(0));
            }
        }

        $racers = [];

        foreach ($groups as $group) {
            $racer = $this->racer($group);

            if ($racer !== null) {
                $racers[$racer['number']] = $racer;
            }
        }

        return $racers;
    }

    /**
     * The registration number and the rank stand beside the name in one of the smaller lines,
     * whose order and separators vary by site.
     *
     * @param \Symfony\Component\DomCrawler\Crawler $rows
     * @return ?RacerCommentRacer
     */
    private function racer(Crawler $rows): ?array
    {
        $lines = [];

        foreach ($rows->filter('li.com-toban, li.com-subinfo') as $node) {
            $lines[] = preg_replace('/<[^>]*>/', ' ', (new Crawler($node))->html()) ?? '';
        }

        $line = implode(' ', $lines);

        if (preg_match('/(?<!\d)\d{4}(?!\d)/', $line, $matches) !== 1) {
            return null;
        }

        $number = Normalizer::number($matches[0]);

        if ($number === null) {
            return null;
        }

        $rankSource = preg_match('/(?<![A-Z0-9])[AB][12](?!\d)/', $line, $rank) === 1 ? $rank[0] : null;

        return [
            'number_source' => $matches[0],
            'number' => $number,
            'name' => Normalizer::name($rows->filter('li.com-rname')->first()->text('', false)),
            'rank_source' => $rankSource,
            'rank_number' => Normalizer::rankNumber($rankSource),
            'comments' => $this->comments($rows),
        ];
    }
}
