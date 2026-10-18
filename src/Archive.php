<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums;

use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;
use InvalidArgumentException;

/**
 * How far back a source keeps data.
 *
 * @author shimomo
 */
final readonly class Archive
{
    private const TIMEZONE = 'Asia/Tokyo';

    /**
     * @param string  $type
     * @param int     $days
     * @param ?string $since
     */
    private function __construct(
        private string $type,
        private int $days = 0,
        private ?string $since = null,
    ) {
    }

    /**
     * @return self
     */
    public static function todayOnly(): self
    {
        return new self('today_only');
    }

    /**
     * @return self
     */
    public static function currentMeeting(): self
    {
        return new self('current_meeting');
    }

    /**
     * @param int $days
     * @return self
     *
     * @throws InvalidArgumentException
     */
    public static function rolling(int $days): self
    {
        if ($days < 1) {
            throw new InvalidArgumentException('days must be at least 1.');
        }

        return new self('rolling', $days);
    }

    /**
     * @param string $date
     * @return self
     */
    public static function since(string $date): self
    {
        return new self('since', 0, CarbonImmutable::parse($date, self::TIMEZONE)->format('Y-m-d'));
    }

    /**
     * @return self
     */
    public static function unknown(): self
    {
        return new self('unknown');
    }

    /**
     * Whether $date is within the archive, or null when that cannot be known.
     *
     * @param CarbonInterface  $date
     * @param ?CarbonInterface $today
     * @return ?bool
     */
    public function covers(CarbonInterface $date, ?CarbonInterface $today = null): ?bool
    {
        $today = CarbonImmutable::instance($today ?? CarbonImmutable::today(self::TIMEZONE))
            ->setTimezone(self::TIMEZONE)
            ->startOfDay();
        $date = CarbonImmutable::instance($date)->setTimezone(self::TIMEZONE)->startOfDay();

        return match ($this->type) {
            'today_only' => $date->equalTo($today),
            'rolling' => $date->greaterThan($today->subDays($this->days)) && $date->lessThanOrEqualTo($today),
            'since' => $date->greaterThanOrEqualTo(CarbonImmutable::parse((string) $this->since, self::TIMEZONE)->startOfDay())
                && $date->lessThanOrEqualTo($today),
            default => null,
        };
    }

    /**
     * @return string
     */
    public function label(): string
    {
        return match ($this->type) {
            'today_only' => '当日のみ',
            'current_meeting' => '開催中の節のみ',
            'rolling' => '直近' . $this->days . '日',
            'since' => (string) $this->since . '以降',
            default => '未測定',
        };
    }
}
