<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Contracts;

use Carbon\CarbonInterface;

/**
 * @psalm-type RacerComment = array{label_source: ?string, label: ?string, text: string, time_source: ?string, time: ?string}
 * @psalm-type RacerCommentRacer = array{number_source: string, number: int, name: ?string, rank_source: ?string, rank_number: ?int, comments: list<RacerComment>}
 * @psalm-type RacerCommentsResult = array{source: string, url: string, fetched_at: string, date: string, stadium_number: int, page_date_source: ?string, page_date: ?string, missing_races: ?list<int>, racers: array<int, RacerCommentRacer>}
 *
 * @author shimomo
 */
interface RacerCommentSource
{
    /**
     * @param CarbonInterface $date
     * @param int             $stadiumNumber
     * @return ?RacerCommentsResult
     */
    public function scrapeDay(CarbonInterface $date, int $stadiumNumber): ?array;
}
