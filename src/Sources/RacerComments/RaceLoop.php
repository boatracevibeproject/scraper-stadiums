<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Sources\RacerComments;

use BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;

/**
 * Reads a day race by race and merges the racers by registration number.
 *
 * A race that cannot be read is skipped and listed in missing_races, and so is
 * a race whose racers are out while none of their comments is. When no race can
 * be read, the first failure is thrown, or null is returned if none of the
 * races failed.
 *
 * @psalm-import-type RacerCommentRacer from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 * @psalm-import-type RacerCommentsResult from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 *
 * @author shimomo
 */
final class RaceLoop
{
    private const int RACES = 12;

    /**
     * @param string $source
     * @param string $url
     * @param \Carbon\CarbonInterface $date
     * @param int $stadiumNumber
     * @param callable(int): \BVP\Scraper\Stadiums\Sources\RacerComments\RaceReading $read
     * @return ?RacerCommentsResult
     * @throws \BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException
     */
    public static function run(string $source, string $url, CarbonInterface $date, int $stadiumNumber, callable $read): ?array
    {
        $racers = [];
        $missingRaces = [];
        $failure = null;
        $pageDateSource = null;

        foreach (range(1, self::RACES) as $race) {
            try {
                $reading = $read($race);
            } catch (UnexpectedPageException $exception) {
                $failure ??= $exception;
                $missingRaces[] = $race;
                continue;
            }

            if ($reading->closed) {
                return null;
            }

            if (!self::hasComment($reading->racers)) {
                $missingRaces[] = $race;
                continue;
            }

            $pageDateSource = $reading->pageDateSource;
            $racers = self::merge($racers, $reading->racers);
        }

        if ($racers === []) {
            if ($failure !== null) {
                throw $failure;
            }

            return null;
        }

        return [
            'source' => $source,
            'url' => $url,
            'fetched_at' => CarbonImmutable::now('Asia/Tokyo')->format('Y-m-d H:i:s'),
            'date' => $date->format('Y-m-d'),
            'stadium_number' => $stadiumNumber,
            'page_date_source' => $pageDateSource,
            'page_date' => $pageDateSource === null ? null : $date->format('Y-m-d'),
            'missing_races' => $missingRaces,
            'racers' => $racers,
        ];
    }

    /**
     * @param array<int, RacerCommentRacer> $racers
     * @return bool
     */
    private static function hasComment(array $racers): bool
    {
        foreach ($racers as $racer) {
            if ($racer['comments'] !== []) {
                return true;
            }
        }

        return false;
    }

    /**
     * Adds the racers of one race, keeping the first-seen order and dropping comments already held.
     *
     * @param array<int, RacerCommentRacer> $racers
     * @param array<int, RacerCommentRacer> $raceRacers
     * @return array<int, RacerCommentRacer>
     */
    private static function merge(array $racers, array $raceRacers): array
    {
        foreach ($raceRacers as $number => $racer) {
            if (!array_key_exists($number, $racers)) {
                $racers[$number] = $racer;
                continue;
            }

            foreach ($racer['comments'] as $comment) {
                if (!in_array($comment, $racers[$number]['comments'], true)) {
                    $racers[$number]['comments'][] = $comment;
                }
            }
        }

        return $racers;
    }
}
