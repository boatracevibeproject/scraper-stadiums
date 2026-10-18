<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Http;

use BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException;
use BVP\Scraper\Stadiums\RateLimiting\RateLimiterInterface;
use BVP\Scraper\Stadiums\Retry\RetryPolicy;
use InvalidArgumentException;
use Symfony\Component\BrowserKit\HttpBrowser;
use Symfony\Component\DomCrawler\Crawler;
use Symfony\Contracts\HttpClient\Exception\TransportExceptionInterface;

/**
 * @author shimomo
 */
final class Fetcher
{
    /**
     * @param HttpBrowser          $httpBrowser
     * @param RateLimiterInterface $rateLimiter
     * @param RetryPolicy          $retryPolicy
     */
    public function __construct(
        private readonly HttpBrowser $httpBrowser,
        private readonly RateLimiterInterface $rateLimiter,
        private readonly RetryPolicy $retryPolicy,
    ) {
    }

    /**
     * Fetches $url and returns a Crawler on 2xx, null on 4xx.
     * 5xx and transport failures are retried, then thrown as UnexpectedPageException.
     *
     * @param string $url
     * @return ?\Symfony\Component\DomCrawler\Crawler
     *
     * @throws InvalidArgumentException
     * @throws UnexpectedPageException
     */
    public function get(string $url): ?Crawler
    {
        $host = parse_url($url, PHP_URL_HOST);

        if (!is_string($host) || $host === '') {
            throw new InvalidArgumentException('The URL must contain a host: ' . $url);
        }

        $host = strtolower($host);

        return $this->retryPolicy->run(function () use ($host, $url): ?Crawler {
            $this->rateLimiter->throttle($host);
            $this->httpBrowser->getCookieJar()->clear();

            try {
                $crawler = $this->httpBrowser->request('GET', $url);
            } catch (TransportExceptionInterface $exception) {
                throw new UnexpectedPageException(
                    'Transport failure for ' . $url . ': ' . $exception->getMessage(),
                    0,
                    $exception,
                );
            }

            $status = $this->httpBrowser->getInternalResponse()->getStatusCode();

            if ($status >= 500) {
                throw new UnexpectedPageException('Unexpected response status ' . $status . ' for ' . $url);
            }

            if ($status >= 400) {
                return null;
            }

            return $crawler;
        });
    }
}
