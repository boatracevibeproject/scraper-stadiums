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

/**
 * Reads the racer comments that five sports newspapers of Kansai publish for Suminoe.
 *
 * The Suminoe official site itself has no racer comments and points to this page,
 * which covers some of the meetings only. The page is filled from a JSON document
 * per race.
 *
 * @psalm-import-type RacerCommentRacer from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentsResult from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 *
 * @author shimomo
 */
final class SuminoeSource implements RacerCommentSource
{
    public const string URL_FORMAT = 'https://boatrace-sp.jp/suminoe_yosou_comment/get_data.php?target=&race_no=%d&date=%s';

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
            key: 'suminoe',
            kind: Kind::RacerComments,
            stadiumNumbers: [12],
            hosts: [12 => 'boatrace-sp.jp'],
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
        return RaceLoop::run(
            'suminoe',
            $this->url($date, 1),
            $date,
            $stadiumNumber,
            fn(int $race): RaceReading => $this->race($date, $this->url($date, $race)),
        );
    }

    /**
     * @param \Carbon\CarbonInterface $date
     * @param int $race
     * @return string
     */
    private function url(CarbonInterface $date, int $race): string
    {
        return sprintf(self::URL_FORMAT, $race, $date->format('Y-m-d'));
    }

    /**
     * @param \Carbon\CarbonInterface $date
     * @param string $url
     * @return \BVP\Scraper\Stadiums\Sources\RacerComments\RaceReading
     * @throws \BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException
     */
    private function race(CarbonInterface $date, string $url): RaceReading
    {
        $content = $this->fetcher->getContent($url);

        if ($content === null) {
            return RaceReading::missing();
        }

        /** @var mixed $data */
        $data = json_decode($content, true);

        if (
            !is_array($data)
            || !isset($data['date'], $data['setsu'], $data['race'], $data['program'])
            || !is_string($data['date'])
            || !is_array($data['setsu'])
            || !array_key_exists('setsu_id', $data['setsu'])
            || !is_array($data['race'])
            || !is_array($data['program'])
        ) {
            throw new UnexpectedPageException('The JSON layout has changed: ' . $url);
        }

        $pageDateSource = $data['date'];

        // A day outside the meetings covered belongs to no meeting, even when it lists a race.
        if ($data['setsu']['setsu_id'] === '' || $data['race'] === [] || $pageDateSource !== $date->format('Y年m月d日')) {
            return RaceReading::closed();
        }

        /** @var mixed $entries */
        $entries = $data['program'][0] ?? null;

        if (!is_array($entries) || $entries === []) {
            throw new UnexpectedPageException('No racer row could be read: ' . $url);
        }

        $racers = [];

        /** @var mixed $entry */
        foreach ($entries as $entry) {
            if (!is_array($entry) || !array_key_exists('racer_id', $entry) || !array_key_exists('comment', $entry)) {
                throw new UnexpectedPageException('The JSON layout has changed: ' . $url);
            }

            $racer = $this->racer($entry);

            if ($racer !== null) {
                $racers[$racer['number']] = $racer;
            }
        }

        // A race whose card is not out comes with six empty frames.
        return RaceReading::of($racers, $pageDateSource);
    }

    /**
     * @param array<array-key, mixed> $entry
     * @return ?RacerCommentRacer
     */
    private function racer(array $entry): ?array
    {
        $numberSource = $this->string($entry, 'racer_id');
        $number = Normalizer::number($numberSource);

        if ($number === null) {
            return null;
        }

        $rankSource = Normalizer::text($this->string($entry, 'racer_class'));
        $text = Normalizer::multiline($this->string($entry, 'comment'));

        return [
            'number_source' => $numberSource,
            'number' => $number,
            'name' => Normalizer::name($this->string($entry, 'racer_name')),
            'rank_source' => $rankSource,
            'rank_number' => Normalizer::rankNumber($rankSource),
            'comments' => $text === '' ? [] : [CommentLabel::comment(null, 'previous_day', $text)],
        ];
    }

    /**
     * @param array<array-key, mixed> $entry
     * @param string $key
     * @return string
     */
    private function string(array $entry, string $key): string
    {
        /** @var mixed $value */
        $value = $entry[$key] ?? null;

        return is_string($value) ? $value : '';
    }
}
