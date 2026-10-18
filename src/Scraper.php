<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums;

use BVP\Scraper\Stadiums\Contracts\RacerCommentSource;
use BVP\Scraper\Stadiums\Exceptions\UnsupportedSourceException;
use BVP\Scraper\Stadiums\Factories\HttpBrowserFactory;
use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\RateLimiting\HostRateLimiter;
use BVP\Scraper\Stadiums\RateLimiting\RateLimiterInterface;
use BVP\Scraper\Stadiums\Retry\RetryPolicy;
use BVP\Scraper\Stadiums\Validators\Validator;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;
use Symfony\Component\BrowserKit\HttpBrowser;
use ValueError;

/**
 * @psalm-import-type RacerCommentsResult from Contracts\RacerCommentSource
 *
 * @author shimomo
 */
final class Scraper
{
    private const TIMEZONE = 'Asia/Tokyo';

    private readonly Fetcher $fetcher;

    private readonly Registry $registry;

    /**
     * @var array<string, RacerCommentSource>
     */
    private array $racerCommentSources = [];

    /**
     * @param ?HttpBrowser          $httpBrowser
     * @param ?RateLimiterInterface $rateLimiter
     * @param RetryPolicy           $retryPolicy
     * @param ?Registry             $registry
     */
    public function __construct(
        ?HttpBrowser $httpBrowser = null,
        ?RateLimiterInterface $rateLimiter = null,
        RetryPolicy $retryPolicy = new RetryPolicy(),
        ?Registry $registry = null,
    ) {
        $this->fetcher = new Fetcher(
            $httpBrowser ?? HttpBrowserFactory::create(),
            $rateLimiter ?? new HostRateLimiter(),
            $retryPolicy,
        );
        $this->registry = $registry ?? Registry::default();
    }

    /**
     * @param CarbonInterface|string $date
     * @param int                    $stadiumNumber
     * @param ?string                $source
     * @return ?RacerCommentsResult
     *
     * @throws ValueError
     * @throws UnsupportedSourceException
     */
    public function scrapeRacerComments(CarbonInterface|string $date, int $stadiumNumber, ?string $source = null): ?array
    {
        Validator::validateStadiumNumber($stadiumNumber);

        $date = $date instanceof CarbonInterface
            ? CarbonImmutable::instance($date)->setTimezone(self::TIMEZONE)->startOfDay()
            : CarbonImmutable::parse($date, self::TIMEZONE)->setTimezone(self::TIMEZONE)->startOfDay();

        $descriptor = $this->resolve($stadiumNumber, $source);

        if ($descriptor->archive->covers($date) === false) {
            return null;
        }

        return $this->racerCommentSource($descriptor)->scrapeDay($date, $stadiumNumber);
    }

    /**
     * @param Kind $kind
     * @param int  $stadiumNumber
     * @return bool
     *
     * @throws ValueError
     */
    public function supports(Kind $kind, int $stadiumNumber): bool
    {
        Validator::validateStadiumNumber($stadiumNumber);

        return $this->registry->sourcesFor($kind, $stadiumNumber) !== [];
    }

    /**
     * @param Kind $kind
     * @param ?int $stadiumNumber
     * @return list<SourceDescriptor>
     */
    public function sources(Kind $kind, ?int $stadiumNumber = null): array
    {
        return $this->registry->sourcesFor($kind, $stadiumNumber);
    }

    /**
     * @param int     $stadiumNumber
     * @param ?string $source
     * @return SourceDescriptor
     *
     * @throws UnsupportedSourceException
     */
    private function resolve(int $stadiumNumber, ?string $source): SourceDescriptor
    {
        $kind = Kind::RacerComments;

        $descriptor = $source !== null
            ? $this->registry->find($kind, $source)
            : ($this->registry->sourcesFor($kind, $stadiumNumber)[0] ?? null);

        if ($descriptor === null || !$descriptor->serves($stadiumNumber)) {
            throw new UnsupportedSourceException(sprintf(
                'No source for kind "%s" serves stadium %d%s.',
                $kind->value,
                $stadiumNumber,
                $source !== null ? sprintf(' with key "%s"', $source) : '',
            ));
        }

        return $descriptor;
    }

    /**
     * @param SourceDescriptor $descriptor
     * @return RacerCommentSource
     *
     * @throws UnsupportedSourceException
     */
    private function racerCommentSource(SourceDescriptor $descriptor): RacerCommentSource
    {
        if (!isset($this->racerCommentSources[$descriptor->key])) {
            $instance = ($descriptor->factory)($this->fetcher);

            if (!$instance instanceof RacerCommentSource) {
                throw new UnsupportedSourceException(sprintf(
                    'The factory of source "%s" returned %s instead of a RacerCommentSource.',
                    $descriptor->key,
                    $instance::class,
                ));
            }

            $this->racerCommentSources[$descriptor->key] = $instance;
        }

        return $this->racerCommentSources[$descriptor->key];
    }
}
