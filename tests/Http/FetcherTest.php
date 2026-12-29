<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\Http;

use BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException;
use BVP\Scraper\Stadiums\Http\Fetcher;
use BVP\Scraper\Stadiums\RateLimiting\RateLimiterInterface;
use BVP\Scraper\Stadiums\Retry\RetryPolicy;
use InvalidArgumentException;
use PHPUnit\Framework\TestCase;
use Symfony\Component\BrowserKit\HttpBrowser;
use Symfony\Component\HttpClient\MockHttpClient;
use Symfony\Component\HttpClient\Response\MockResponse;
use Symfony\Contracts\HttpClient\Exception\TransportExceptionInterface;

/**
 * @author shimomo
 */
final class FetcherTest extends TestCase
{
    public function testReturnsACrawlerOnSuccessAndThrottlesByHost(): void
    {
        $spy = $this->spy();
        $fetcher = $this->fetcher(new MockHttpClient([new MockResponse('<html><body>ok</body></html>')]), $spy);

        $crawler = $fetcher->get('https://www.example.jp/page');

        $this->assertNotNull($crawler);
        $this->assertSame('ok', $crawler->filter('body')->text());
        $this->assertSame(['www.example.jp'], $spy->hosts);
    }

    public function testReturnsTheRawBodyOnSuccess(): void
    {
        $spy = $this->spy();
        $fetcher = $this->fetcher(new MockHttpClient([
            new MockResponse('{"a":"<b>"}', ['response_headers' => ['content-type' => 'application/json']]),
            new MockResponse('not found', ['http_code' => 404]),
        ]), $spy);

        $this->assertSame('{"a":"<b>"}', $fetcher->getContent('https://www.example.jp/data.json'));
        $this->assertNull($fetcher->getContent('https://www.example.jp/none.json'));
        $this->assertSame(['www.example.jp', 'www.example.jp'], $spy->hosts);
    }

    public function testLowercasesTheHostBeforeThrottling(): void
    {
        $spy = $this->spy();
        $fetcher = $this->fetcher(new MockHttpClient([new MockResponse('<html></html>')]), $spy);

        $fetcher->get('https://WWW.Example.JP/page');

        $this->assertSame(['www.example.jp'], $spy->hosts);
    }

    public function testReturnsNullOnFourHundredsWithoutRetrying(): void
    {
        $client = new MockHttpClient([new MockResponse('not found', ['http_code' => 404]), new MockResponse('unused')]);

        $this->assertNull($this->fetcher($client, $this->spy())->get('https://www.example.jp/page'));
        $this->assertSame(1, $client->getRequestsCount());
    }

    public function testRetriesFiveHundredsThenThrows(): void
    {
        $client = new MockHttpClient([
            new MockResponse('error', ['http_code' => 500]),
            new MockResponse('error', ['http_code' => 500]),
        ]);

        try {
            $this->fetcher($client, $this->spy())->get('https://www.example.jp/page');
            $this->fail('UnexpectedPageException was not thrown.');
        } catch (UnexpectedPageException $exception) {
            $this->assertStringContainsString('500', $exception->getMessage());
            $this->assertStringContainsString('https://www.example.jp/page', $exception->getMessage());
        }

        $this->assertSame(2, $client->getRequestsCount());
    }

    public function testWrapsTransportFailuresAndRetriesThem(): void
    {
        $client = new MockHttpClient([
            new MockResponse('', ['error' => 'simulated connection failure']),
            new MockResponse('', ['error' => 'simulated connection failure']),
        ]);

        try {
            $this->fetcher($client, $this->spy())->get('https://www.example.jp/page');
            $this->fail('UnexpectedPageException was not thrown.');
        } catch (UnexpectedPageException $exception) {
            $this->assertStringContainsString('https://www.example.jp/page', $exception->getMessage());
            $this->assertStringContainsString('simulated connection failure', $exception->getMessage());
            $this->assertInstanceOf(TransportExceptionInterface::class, $exception->getPrevious());
        }

        $this->assertSame(2, $client->getRequestsCount());
    }

    public function testRecoversWhenTheRetrySucceeds(): void
    {
        $client = new MockHttpClient([
            new MockResponse('down', ['http_code' => 503]),
            new MockResponse('<html><body>ok</body></html>'),
        ]);

        $crawler = $this->fetcher($client, $this->spy())->get('https://www.example.jp/page');

        $this->assertNotNull($crawler);
        $this->assertSame('ok', $crawler->filter('body')->text());
        $this->assertSame(2, $client->getRequestsCount());
    }

    public function testRejectsAUrlWithoutHost(): void
    {
        $spy = $this->spy();

        $this->expectException(InvalidArgumentException::class);

        try {
            $this->fetcher(new MockHttpClient([]), $spy)->get('/relative');
        } finally {
            $this->assertSame([], $spy->hosts);
        }
    }

    private function fetcher(MockHttpClient $client, SpyRateLimiter $rateLimiter): Fetcher
    {
        return new Fetcher(new HttpBrowser($client), $rateLimiter, new RetryPolicy(2, 0));
    }

    private function spy(): SpyRateLimiter
    {
        return new SpyRateLimiter();
    }
}

/**
 * @author shimomo
 */
final class SpyRateLimiter implements RateLimiterInterface
{
    /** @var list<string> */
    public array $hosts = [];

    #[\Override]
    public function throttle(string $host): void
    {
        $this->hosts[] = $host;
    }
}
