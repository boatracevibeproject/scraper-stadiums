<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests;

use RuntimeException;
use Symfony\Component\BrowserKit\HttpBrowser;
use Symfony\Component\HttpClient\MockHttpClient;
use Symfony\Component\HttpClient\Response\MockResponse;

/**
 * Serves the pages saved under tests/fixtures in place of the live site. The
 * map names, for each URL, either a fixture file or a bare status. A request
 * for a URL that is not in the map fails rather than going out to the network.
 *
 * @author shimomo
 */
final class MockBrowser
{
    /**
     * @param array<string, string|array{status: int}|array{html: string}> $fixturesByUrl
     * @return \Symfony\Component\BrowserKit\HttpBrowser
     */
    public static function create(array $fixturesByUrl): HttpBrowser
    {
        return new HttpBrowser(new MockHttpClient(
            static fn(string $method, string $url): MockResponse => self::respond($url, $fixturesByUrl)
        ));
    }

    /**
     * @param string $url
     * @param array<string, string|array{status: int}|array{html: string}> $fixturesByUrl
     * @return \Symfony\Component\HttpClient\Response\MockResponse
     * @throws \RuntimeException
     */
    private static function respond(string $url, array $fixturesByUrl): MockResponse
    {
        if (!array_key_exists($url, $fixturesByUrl)) {
            throw new RuntimeException(sprintf('No fixture is mapped for `%s`.', $url));
        }

        $entry = $fixturesByUrl[$url];

        if (is_array($entry)) {
            return new MockResponse($entry['html'] ?? '', [
                'http_code' => $entry['status'] ?? 200,
                'response_headers' => ['content-type' => 'text/html; charset=utf-8'],
            ]);
        }

        $path = __DIR__ . '/fixtures/' . $entry;

        if (!is_file($path)) {
            throw new RuntimeException(sprintf('The fixture `%s` is missing for `%s`.', $entry, $url));
        }

        return new MockResponse((string) file_get_contents($path), [
            'response_headers' => ['content-type' => match (pathinfo($path, PATHINFO_EXTENSION)) {
                'js' => 'application/javascript',
                'json' => 'application/json',
                'pdf' => 'application/pdf',
                default => 'text/html; charset=utf-8',
            }],
        ]);
    }
}
