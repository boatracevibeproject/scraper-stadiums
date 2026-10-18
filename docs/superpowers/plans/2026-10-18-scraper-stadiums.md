# bvp/scraper-stadiums v0.1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 各場の公式サイトにしか無い「選手コメント」を、大村・唐津・芦屋の3ソースから日×選手の正規化配列で返す PHP ライブラリ `bvp/scraper-stadiums` v0.1 を作る。

**Architecture:** `Scraper` facade が `Registry` から場番号に合うソース記述子を引き、`Fetcher`（HttpBrowser＋ホスト別スロットル＋リトライ）を注入したソースクラスの `scrapeDay()` を呼ぶ。ソースは「骨格の検証 → ページが名乗る日付の突合 → 行の解析」の順で、取れない（例外）と無い（null）を区別する。永続化・スケジュール・キャッシュは持たない。

**Tech Stack:** PHP ^8.3、symfony/browser-kit・css-selector・http-client ^7||^8、nesbot/carbon、PHPUnit 12/13、Psalm 6、Pint、GitHub Actions（bvp/scraper の6本を複製）。

**Spec:** `docs/superpowers/specs/2026-10-18-scraper-stadiums-design.md`（同リポジトリ）。本計画はこの設計から引数・返り値・ソースの事実を取る。

## Global Constraints

- PHP `^8.3`。本体の `require` は `symfony/browser-kit`・`symfony/css-selector`・`symfony/http-client`（`^7.0 || ^8.0`）と `nesbot/carbon`（`^2.63 || ^3.0`）だけ。`bvp/*` は `require-dev` の `bvp/scraper: ^12.1`（Smoke 専用）以外に入れない。
- 名前空間 `BVP\Scraper\Stadiums\`（`src/`）、テストは `BVP\Scraper\Stadiums\Tests\`（`tests/`）。パッケージ名 `bvp/scraper-stadiums`。
- 日付は Asia/Tokyo。`CarbonImmutable` を使う。
- 返り値は `{field}_source`（生文字列）と変換済み値のペア。`racers` は登録番号キー、`comments` はリスト、`label` は `previous_day` / `same_day` / `after_race` / null。
- PCRE の `\R` を使わない。空白の畳み込みは U+3000 を含める。改行は `\n` で残す。
- 接続失敗・5xx・骨格不一致は `UnexpectedPageException`（RuntimeException）で再試行、4xx・非開催・日付不一致は `null`。
- ホストごとの最低間隔は既定 3.0 秒、下限 1.0 秒。cookie jar は毎リクエスト前に空にする。
- コードスタイルは `bvp/scraper` の `pint.json`、Psalm は errorLevel 1。全タスクの最後に `composer lint` と `vendor/bin/psalm --no-progress` を通す。
- 複製元: `/home/shimomo/github/boatracevibeproject/scraper`（bvp/scraper）、composer.json の型: `/home/shimomo/github/boatracevibeproject/scraper-teikokudb`。
- コミットメッセージは `feat:` / `test:` / `chore:` / `docs:` 接頭辞＋日本語。末尾に `Co-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>`。

## Review Focus

1. 大村に節の外の日付（非開催日・過去の節）を要求すると最新日のページが 200 で返る。期待: `null`（別の日のコメントを返さない）。→ Task 7 のテスト `testReturnsNullWhenThePageNamesAnotherDay`。
2. 唐津の非開催日は 200 で「非開催」ページが返る。期待: 例外ではなく `null`。→ Task 8 のテスト `testReturnsNullOnANonRaceDay`。
3. 氏名の詰め方が場で違う（大村「石 川  真 二」、唐津「松井　　　繁」）。期待: どれも「姓 名」。→ Task 5 のテスト `testNameNormalizesEveryPaddingStyle`。
4. 大村の当日更新は `<br>` と `<font color="red">` と `[HH:MM]` が混ざったセルに入る。期待: 本文と更新が別のコメントになり、時刻が取れ、改行が残る。→ Task 7 のテスト `testSplitsTheSameDayUpdateFromTheBaseComment`。
5. 当日限りのソース（芦屋）に過去日を要求したとき、ネットワークに出ずに `null`。期待: HTTP が1回も飛ばない。→ Task 10 のテスト `testDoesNotFetchWhenTheArchiveCannotCoverTheDate`。

---

### Task 1: 骨組み（composer・設定ファイル・Validator）

**Files:**
- Create: `composer.json`, `pint.json`, `phpunit.xml.dist`, `psalm.xml.dist`, `.editorconfig`, `.gitignore`, `LICENSE`, `README.md`（仮）
- Create: `src/Validators/Validator.php`
- Test: `tests/Validators/ValidatorTest.php`

**Interfaces:**
- Produces: `Validator::validateStadiumNumber(int $stadiumNumber): void`（1〜24 以外は `\ValueError`）

- [ ] **Step 1: 設計文書をコミットする**

```bash
git add docs && git commit -m "docs: 設計文書と実装計画を追加"
```

- [ ] **Step 2: 設定ファイルを複製する**

`pint.json`・`phpunit.xml.dist`・`psalm.xml.dist`・`.editorconfig`・`.gitignore`・`LICENSE` を bvp/scraper からコピーする。`phpunit.xml.dist` の testsuite 名は `Boatrace Vibe Project` のまま、`tests/Smoke` の除外も残す。`LICENSE` の年は 2026。

- [ ] **Step 3: composer.json を書く**

`scraper-teikokudb/composer.json` を型にして、`name: bvp/scraper-stadiums`、`description: BVP Scraper Stadiums`、`support` の URL を `boatracevibeproject/scraper-stadiums`、`require` と `require-dev` を Global Constraints のとおり、`autoload` を `BVP\\Scraper\\Stadiums\\` → `src/`、`autoload-dev` を `BVP\\Scraper\\Stadiums\\Tests\\` → `tests/`。`scripts` は `lint` / `lint:fix` / `test` の3つ。

- [ ] **Step 4: 失敗するテストを書く**

```php
// tests/Validators/ValidatorTest.php
public function testAcceptsOneThroughTwentyFour(): void
{ Validator::validateStadiumNumber(1); Validator::validateStadiumNumber(24); $this->addToAssertionCount(2); }

public function testRejectsZeroAndTwentyFive(): void
{ $this->expectException(ValueError::class); Validator::validateStadiumNumber(25); }
```

- [ ] **Step 5: 失敗を確認する**

Run: `composer install && vendor/bin/phpunit --filter ValidatorTest`
Expected: FAIL（`Validator` が無い）

- [ ] **Step 6: `Validator` を実装する**

`src/Validators/Validator.php`。bvp/scraper の `Validator::validateStadiumNumber()` を複製し、`validateRaceNumber()` は持ち込まない。

- [ ] **Step 7: 通す**

Run: `vendor/bin/phpunit --filter ValidatorTest && composer lint && vendor/bin/psalm --no-progress && composer normalize --dry-run`
Expected: PASS、Pint 指摘なし、Psalm エラー 0

- [ ] **Step 8: Commit**

```bash
git add -A && git commit -m "chore: パッケージの骨組みと Validator を追加"
```

---

### Task 2: 複製する基盤（HttpBrowserFactory・RetryPolicy・例外）

**Files:**
- Create: `src/Factories/HttpBrowserFactory.php`, `src/Retry/RetryPolicy.php`
- Create: `src/Exceptions/UnexpectedPageException.php`（`extends \RuntimeException`）, `src/Exceptions/UnsupportedSourceException.php`（`extends \LogicException`）
- Test: `tests/Factories/HttpBrowserFactoryTest.php`, `tests/Retry/RetryPolicyTest.php`

**Interfaces:**
- Produces: `HttpBrowserFactory::create(array $extraParameters = [], ?HttpClientInterface $httpClient = null): HttpBrowser`、`HttpBrowserFactory::chromeMajorVersion(?CarbonInterface $now = null): int`
- Produces: `RetryPolicy::__construct(int $maxAttempts = 3, int $retryDelaySeconds = 3)`、`RetryPolicy::run(callable $callback): mixed`（`RuntimeException` だけ再試行）

- [ ] **Step 1: テストを複製する**

bvp/scraper の `tests/Factories/HttpBrowserFactoryTest.php` と `tests/Retry/RetryPolicyTest.php` を名前空間を変えてコピーする。

- [ ] **Step 2: 失敗を確認する**

Run: `vendor/bin/phpunit --filter 'HttpBrowserFactoryTest|RetryPolicyTest'`
Expected: FAIL（クラスが無い）

- [ ] **Step 3: 4ファイルを実装する**

`HttpBrowserFactory` と `RetryPolicy` は bvp/scraper から名前空間だけ変えて複製する（`ANCHOR_DATE` などの定数もそのまま）。1点だけ足す: `create()` の `$httpClient` が null のときは `HttpClient::create(['timeout' => 10, 'max_duration' => 30])` を渡す（設計 §4.5 の接続 10 秒・全体 30 秒）。例外2つは空のクラス。

- [ ] **Step 4: 通す**

Run: `vendor/bin/phpunit --filter 'HttpBrowserFactoryTest|RetryPolicyTest' && composer lint && vendor/bin/psalm --no-progress`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: HttpBrowserFactory・RetryPolicy・例外クラスを bvp/scraper から複製"
```

---

### Task 3: HostRateLimiter

**Files:**
- Create: `src/RateLimiting/RateLimiterInterface.php`, `src/RateLimiting/HostRateLimiter.php`
- Test: `tests/RateLimiting/HostRateLimiterTest.php`

**Interfaces:**
- Produces: `interface RateLimiterInterface { public function throttle(string $host): void; }`
- Produces: `HostRateLimiter::__construct(float $minCallIntervalSeconds = 3.0)`（1.0 未満は `\InvalidArgumentException`）、`getMinCallIntervalSeconds(): float`、`throttle(string $host): void`（ホストごとに前回呼び出し時刻を持ち、不足分だけ `usleep`）

- [ ] **Step 1: 失敗するテストを書く**

```php
public function testRejectsIntervalsBelowOneSecond(): void
{ $this->expectException(InvalidArgumentException::class); new HostRateLimiter(0.5); }

public function testWaitsBetweenCallsToTheSameHost(): void
{
    $limiter = new HostRateLimiter(1.0);
    $limiter->throttle('a.example'); $start = microtime(true); $limiter->throttle('a.example');
    $this->assertGreaterThanOrEqual(0.9, microtime(true) - $start);
}

public function testDoesNotWaitBetweenDifferentHosts(): void
{
    $limiter = new HostRateLimiter(1.0);
    $limiter->throttle('a.example'); $start = microtime(true); $limiter->throttle('b.example');
    $this->assertLessThan(0.5, microtime(true) - $start);
}
```

- [ ] **Step 2: 失敗を確認する**

Run: `vendor/bin/phpunit --filter HostRateLimiterTest`
Expected: FAIL

- [ ] **Step 3: 実装する**

bvp/scraper の `ThrottleRateLimiter` の待ち方を、`array<string, float>` のホスト別 `lastCallAt` に広げる。`usleep` の引数は `(int) round($remaining * 1_000_000)`。

- [ ] **Step 4: 通す**

Run: `vendor/bin/phpunit --filter HostRateLimiterTest && composer lint && vendor/bin/psalm --no-progress`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: ホストごとに間隔を空ける HostRateLimiter を追加"
```

---

### Task 4: Fetcher（取得の共通経路）

**Files:**
- Create: `src/Http/Fetcher.php`
- Test: `tests/Http/FetcherTest.php`

**Interfaces:**
- Consumes: `RateLimiterInterface`（Task 3）、`RetryPolicy`・`UnexpectedPageException`（Task 2）
- Produces: `Fetcher::__construct(HttpBrowser $httpBrowser, RateLimiterInterface $rateLimiter, RetryPolicy $retryPolicy)`、`Fetcher::get(string $url): ?Crawler`

動作: URL のホストで `throttle()` → cookie jar を空にする → `GET` → ステータスが 5xx なら `UnexpectedPageException`、4xx なら `null`、それ以外は `Crawler`。全体を `RetryPolicy::run()` で包む（4xx の `null` は再試行しない。接続失敗は Symfony の `TransportException` が `RuntimeException` なので再試行される）。ホストが無い URL は `\InvalidArgumentException`。

- [ ] **Step 1: 失敗するテストを書く**

`MockHttpClient` に `MockResponse` の列を渡し、`RetryPolicy(maxAttempts: 2, retryDelaySeconds: 0)`、スパイの `RateLimiterInterface`（呼ばれたホストを配列に積む無名クラス）で組む。

```php
public function testReturnsACrawlerOnSuccessAndThrottlesByHost(): void
{ /* 200 '<html><body>ok</body></html>' → Crawler、スパイが ['www.example.jp'] */ }

public function testReturnsNullOnFourHundredsWithoutRetrying(): void
{ /* 404 → null、MockHttpClient の getRequestsCount() === 1 */ }

public function testRetriesFiveHundredsThenThrows(): void
{ /* 500, 500 → UnexpectedPageException、getRequestsCount() === 2 */ }

public function testRecoversWhenTheRetrySucceeds(): void
{ /* 503, 200 → Crawler */ }

public function testRejectsAUrlWithoutHost(): void
{ /* '/relative' → InvalidArgumentException */ }
```

- [ ] **Step 2: 失敗を確認する**

Run: `vendor/bin/phpunit --filter FetcherTest`
Expected: FAIL

- [ ] **Step 3: `Fetcher` を実装する**

ステータスは `$this->httpBrowser->getInternalResponse()->getStatusCode()` で取る。

- [ ] **Step 4: 通す**

Run: `vendor/bin/phpunit --filter FetcherTest && composer lint && vendor/bin/psalm --no-progress`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: スロットル・リトライ・4xx/5xx の振り分けを担う Fetcher を追加"
```

---

### Task 5: Normalizer

**Files:**
- Create: `src/Normalizers/Normalizer.php`
- Test: `tests/Normalizers/NormalizerTest.php`

**Interfaces:**
- Produces（すべて static）:
  - `text(?string $value): ?string` — `[ \t\x{3000}\x{00A0}]+` を半角1つに畳み、前後を削る。空なら null（`&nbsp;` 由来の U+00A0 も空白として扱う）
  - `multiline(string $html): string` — ソース整形の改行（`\r\n` / `\r` / `\n`）を半角空白に寄せてから `<br>` 系を `\n` に、タグを除去、実体参照を復号、行ごとに `text()`、空行3連以上を2つに、前後を削る
  - `name(?string $value): ?string` — 「姓 名」に揃える。U+3000 を空白にした後、**最長の空白連続**で姓と名を分け、各部の空白を除く。空白が1箇所だけならそこで分ける。空白が無ければそのまま
  - `number(?string $value): ?int` — 4桁の数字列だけを int に。それ以外は null
  - `rankNumber(?string $value): ?int` — A1→1、A2→2、B1→3、B2→4（全角英数は半角に寄せてから）。それ以外は null
  - `time(?string $value): ?string` — 最初の `H:MM` / `HH:MM` を `HH:MM` に揃えて返す。無ければ null

- [ ] **Step 1: 失敗するテストを書く**

```php
public function testNameNormalizesEveryPaddingStyle(): void
{
    $this->assertSame('石川 真二', Normalizer::name('石 川  真 二'));
    $this->assertSame('桑原 啓',   Normalizer::name('桑 原    啓'));
    $this->assertSame('松井 繁',   Normalizer::name('松井　　　繁'));
    $this->assertSame('角 ひとみ', Normalizer::name('角　　ひとみ'));
    $this->assertSame('マイケル田代', Normalizer::name('マイケル田代'));
    $this->assertNull(Normalizer::name(' '));
}

public function testMultilineKeepsParagraphBreaksAndDropsTags(): void
{
    $html = "操縦性がいいですね。&nbsp;\n<br />\n<font color=\"red\">「試運転では同じ。」 [19:12]</font>";
    $this->assertSame("操縦性がいいですね。\n「試運転では同じ。」 [19:12]", Normalizer::multiline($html));
}

public function testTimeAndRankAndNumber(): void
{
    $this->assertSame('19:12', Normalizer::time('[19:12]'));
    $this->assertSame('09:05', Normalizer::time('9:05現在'));
    $this->assertNull(Normalizer::time('なし'));
    $this->assertSame(1, Normalizer::rankNumber('A1')); $this->assertSame(4, Normalizer::rankNumber('Ｂ２')); $this->assertNull(Normalizer::rankNumber('X'));
    $this->assertSame(3415, Normalizer::number('3415')); $this->assertNull(Normalizer::number('341'));
}
```

- [ ] **Step 2: 失敗を確認する**

Run: `vendor/bin/phpunit --filter NormalizerTest`
Expected: FAIL

- [ ] **Step 3: 実装する**

`multiline()` の `<br>` 置換は `preg_replace('/<br\s*\/?>/iu', "\n", ...)`、改行の正規化は `str_replace(["\r\n", "\r"], "\n", ...)`（`\R` は使わない）。

- [ ] **Step 4: 通す**

Run: `vendor/bin/phpunit --filter NormalizerTest && composer lint && vendor/bin/psalm --no-progress`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: 氏名・複数行コメント・時刻・級別の Normalizer を追加"
```

---

### Task 6: Archive・Kind・SourceDescriptor・Registry

**Files:**
- Create: `src/Archive.php`, `src/Kind.php`, `src/SourceDescriptor.php`, `src/Registry.php`, `src/Contracts/RacerCommentSource.php`
- Test: `tests/ArchiveTest.php`, `tests/RegistryTest.php`

**Interfaces:**
- Produces: `enum Kind: string { case RacerComments = 'racer_comments'; }`
- Produces: `Archive`（`final readonly`）: `todayOnly()`, `currentMeeting()`, `rolling(int $days)`, `since(string $date)`, `unknown()`, `covers(CarbonInterface $date, ?CarbonInterface $today = null): ?bool`, `label(): string`
  - `covers`: todayOnly → 同日か / rolling(n) → `today-n < date <= today` / since(d) → `d <= date <= today` / currentMeeting・unknown → null。`$today` 省略時は `CarbonImmutable::today('Asia/Tokyo')`
  - `label`: `当日のみ` / `開催中の節のみ` / `直近{n}日` / `{Y-m-d}以降` / `未測定`
- Produces: `SourceDescriptor` は設計 §4.2 のコンストラクタどおり（`key, kind, stadiumNumbers, hosts, archive, liveOnly, datedPage, factory`）
- Produces: `Registry::register(SourceDescriptor $d): void`、`sourcesFor(Kind $kind, ?int $stadiumNumber = null): array`（登録順）、`find(Kind $kind, string $key): ?SourceDescriptor`。`Registry::default()` は Task 10 で足す
- Produces: `interface RacerCommentSource { public function scrapeDay(CarbonInterface $date, int $stadiumNumber): ?array; }`。インターフェースの docblock に `@psalm-type RacerCommentsResult = array{source: string, url: string, fetched_at: string, date: string, stadium_number: int, page_date_source: ?string, page_date: ?string, racers: array<int, array{number_source: string, number: int, name: ?string, rank_source: ?string, rank_number: ?int, comments: list<array{label_source: ?string, label: ?string, text: string, time_source: ?string, time: ?string}>}>}` を置き、`scrapeDay` の `@return` に使う

- [ ] **Step 1: 失敗するテストを書く**

```php
// ArchiveTest
public function testTodayOnlyCoversOnlyToday(): void
{ $t = Carbon::parse('2026-10-18'); $a = Archive::todayOnly();
  $this->assertTrue($a->covers($t, $t)); $this->assertFalse($a->covers($t->subDay(), $t)); $this->assertFalse($a->covers($t->addDay(), $t)); }
public function testRollingAndSinceAndUnknown(): void
{ $t = Carbon::parse('2026-10-18');
  $this->assertTrue(Archive::rolling(3)->covers($t->subDays(2), $t)); $this->assertFalse(Archive::rolling(3)->covers($t->subDays(3), $t));
  $this->assertTrue(Archive::since('2017-09-01')->covers(Carbon::parse('2017-09-01'), $t)); $this->assertFalse(Archive::since('2017-09-01')->covers(Carbon::parse('2017-08-31'), $t));
  $this->assertNull(Archive::unknown()->covers($t, $t)); $this->assertNull(Archive::currentMeeting()->covers($t, $t)); }
public function testLabels(): void
{ $this->assertSame('直近3日', Archive::rolling(3)->label()); $this->assertSame('2017-09-01以降', Archive::since('2017-09-01')->label()); }

// RegistryTest（factory はダミーの無名クラスを返すクロージャ）
public function testSourcesForFiltersByKindAndStadiumInRegistrationOrder(): void
public function testFindReturnsNullForUnknownKey(): void
```

- [ ] **Step 2: 失敗を確認する**

Run: `vendor/bin/phpunit --filter 'ArchiveTest|RegistryTest'`
Expected: FAIL

- [ ] **Step 3: 5ファイルを実装する**

- [ ] **Step 4: 通す**

Run: `vendor/bin/phpunit --filter 'ArchiveTest|RegistryTest' && composer lint && vendor/bin/psalm --no-progress`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: Archive・Kind・SourceDescriptor・Registry とソース契約を追加"
```

---

### Task 7: MockBrowser と大村ソース

**Files:**
- Create: `tests/MockBrowser.php`, `tests/fixtures/omura-20261014.html`, `tests/fixtures/omura-20261017.html`
- Create: `src/Sources/RacerComments/OmuraSource.php`
- Test: `tests/Sources/RacerComments/OmuraSourceTest.php`

**Interfaces:**
- Consumes: `Fetcher`（Task 4）、`Normalizer`（Task 5）、`SourceDescriptor`・`Archive`・`Kind`・`RacerCommentSource`（Task 6）
- Produces: `MockBrowser::create(array $fixturesByUrl): HttpBrowser` — `['https://…' => 'omura-20261017.html']` の対応表。値が `['status' => 404]` のような配列ならその状態コードで空本文を返す。表に無い URL は `\RuntimeException`
- Produces: `OmuraSource::__construct(Fetcher $fetcher)`、`OmuraSource::descriptor(): SourceDescriptor`（key `omura`、場 `[24]`、hosts `[24 => 'www.omurakyotei.jp']`、`Archive::currentMeeting()`、liveOnly false、datedPage true、factory `fn(Fetcher $f) => new self($f)`）、`OmuraSource::URL_FORMAT = 'https://www.omurakyotei.jp/yosou/comment.php?day=%s'`、`scrapeDay()`

解析の決め事（設計 §4.6）:
- 骨格: `#tblcomment` が無い、または `h1` に「全選手コメント」を含まない → `UnexpectedPageException`
- ページの日付: 最初の `a[href*="comment_past.php?day="]` の `day=(\d{8})`。無ければ null を返す（行が無い）。要求日と違えば null
- 行: `#tblcomment tr` のうち `a[href*="toban="]` を持つもの。登録番号は `toban=(\d{4})`、氏名はそのアンカーの文字列を `Normalizer::name()`。コメントセルは2番目の `td` の HTML を `<font color="red">` で前後に割る。前半を `Normalizer::multiline()` → 空でなければ `label previous_day / label_source null`。後半（font の中身）は `multiline()` の後、`/^(レース後)?「?(.*?)」?\s*\[(\d{1,2}:\d{2})\]\s*$/su` で本文と時刻に割る。「レース後」で始まれば `label after_race / label_source 'レース後'`、それ以外は `same_day / null`。`time_source` は `[18:10]`、`time` は `Normalizer::time()`。正規表現に合わない赤字は本文全体を `text` にして `same_day`・時刻 null
- `rank_source` / `rank_number` は null（ページに無い）

- [ ] **Step 1: fixture を置く**

セッションのスクラッチパッドにある実ページを使う。無ければ curl で取り直す（UA は bvp/scraper の HttpBrowserFactory と同じ Chrome 文字列）。

```bash
P=/tmp/claude-1000/-home-shimomo-github-boatracevibeproject/5e9e47db-793c-4019-8567-6a7a17c67997/scratchpad/probe
cp $P/omura-20261014.html tests/fixtures/omura-20261014.html
cp $P/omura-20261017.html tests/fixtures/omura-20261017.html
# 取り直す場合: curl -sS -L -A '<UA>' 'https://www.omurakyotei.jp/yosou/comment.php?day=20261017' -o tests/fixtures/omura-20261017.html
```

`omura-20261014.html` は 44 選手、`omura-20261017.html` は 42 選手。先頭は 3473 石川真二。

- [ ] **Step 2: MockBrowser と失敗するテストを書く**

```php
private function source(array $fixtures): OmuraSource
{ return new OmuraSource(new Fetcher(MockBrowser::create($fixtures), new class implements RateLimiterInterface { public function throttle(string $host): void {} }, new RetryPolicy(1, 0))); }

public function testReadsEveryRacerOfTheDay(): void
{
    $r = $this->source(['https://www.omurakyotei.jp/yosou/comment.php?day=20261017' => 'omura-20261017.html'])->scrapeDay(Carbon::parse('2026-10-17'), 24);
    $this->assertSame('omura', $r['source']); $this->assertSame('2026-10-17', $r['date']); $this->assertSame('20261017', $r['page_date_source']); $this->assertSame('2026-10-17', $r['page_date']);
    $this->assertCount(42, $r['racers']); $this->assertSame(3473, array_key_first($r['racers']));
    $this->assertSame('石川 真二', $r['racers'][3473]['name']); $this->assertSame('3473', $r['racers'][3473]['number_source']); $this->assertNull($r['racers'][3473]['rank_number']);
    $this->assertSame([['label_source' => null, 'label' => 'previous_day', 'text' => '回り足とかピット離れもいい時はあったけど、すごくいいことはなかった。', 'time_source' => null, 'time' => null]], $r['racers'][3473]['comments']);
}

public function testSplitsTheSameDayUpdateFromTheBaseComment(): void
{
    // 3613 角谷健吾: 本文 + 赤字「試運転では…」[19:12] / 3687 花田和明: 本文 + レース後「前半レースは…」[18:10]
    $r = $this->source([...])->scrapeDay(Carbon::parse('2026-10-17'), 24);
    $c = $r['racers'][3613]['comments']; $this->assertCount(2, $c); $this->assertSame('same_day', $c[1]['label']); $this->assertSame('19:12', $c[1]['time']); $this->assertSame('[19:12]', $c[1]['time_source']); $this->assertStringStartsWith('試運転では昨日と同じ感じでした。', $c[1]['text']);
    $c = $r['racers'][3687]['comments']; $this->assertSame('after_race', $c[1]['label']); $this->assertSame('レース後', $c[1]['label_source']); $this->assertSame('18:10', $c[1]['time']); $this->assertStringStartsWith('前半レースは重かったです。', $c[1]['text']);
}

public function testReturnsNullWhenThePageNamesAnotherDay(): void
{ // 2026-10-18 を要求しても最新日(10/17)のページが返る＝null
  $this->assertNull($this->source(['…?day=20261018' => 'omura-20261017.html'])->scrapeDay(Carbon::parse('2026-10-18'), 24)); }

public function testReturnsNullOnFourHundreds(): void
{ $this->assertNull($this->source(['…?day=20261017' => ['status' => 404]])->scrapeDay(Carbon::parse('2026-10-17'), 24)); }

public function testThrowsWhenTheSkeletonIsGone(): void
{ $this->expectException(UnexpectedPageException::class); $this->source(['…?day=20261017' => 'maintenance.html'])->scrapeDay(Carbon::parse('2026-10-17'), 24); }
```

`tests/fixtures/maintenance.html` は `<html><body>ただいまメンテナンス中です</body></html>` を手で置く。`fetched_at` は `Y-m-d H:i:s` 形式であることだけを正規表現で確認する。

- [ ] **Step 3: 失敗を確認する**

Run: `vendor/bin/phpunit --filter OmuraSourceTest`
Expected: FAIL

- [ ] **Step 4: `MockBrowser` と `OmuraSource` を実装する**

`MockBrowser` は bvp/scraper の `tests/MockBrowser.php` を元に、URL 解決を対応表の完全一致に置き換える。

- [ ] **Step 5: 通す**

Run: `vendor/bin/phpunit --filter OmuraSourceTest && composer lint && vendor/bin/psalm --no-progress`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: 大村の全選手コメントを読む OmuraSource を追加"
```

---

### Task 8: 唐津ソース

**Files:**
- Create: `tests/fixtures/karatsu-20261018.html`（開催日・50 選手）, `tests/fixtures/karatsu-20261017.html`（非開催）, `tests/fixtures/karatsu-20261018-live.html`（直前コメントあり。下記）
- Create: `src/Sources/RacerComments/KaratsuSource.php`
- Test: `tests/Sources/RacerComments/KaratsuSourceTest.php`

**Interfaces:**
- Produces: `KaratsuSource::descriptor()`（key `karatsu`、場 `[23]`、hosts `[23 => 'www.boatrace-karatsu.jp']`、`Archive::unknown()`、liveOnly false、datedPage true）、`URL_FORMAT = 'https://www.boatrace-karatsu.jp/sp/index.php?page=raceinfo-racers_comment&day=%s'`、`scrapeDay()`

解析の決め事（設計 §4.6）:
- 骨格: `h2.category-pagettl` の文字列に「全選手コメント」を含まない → `UnexpectedPageException`
- 非開催: `#js-global` が class `hikaisai` を持つ、または `table.com-table01 tbody tr` が 0 行 → null
- ページの日付: 最初の `a.history-btn` の `data-day`（YYYYMMDD）。要求日と違えば null
- 行: `td.col1 span.toban-kyu` の「3415 / A1」を `/(\d{4})\s*\/\s*(\S+)/u` で登録番号と `rank_source` に。氏名は `td.col1` の文字列から span の文字列を除いて `Normalizer::name()`
- コメント: `td.col2` の中で class に `u-accent` を**含まない** `p.zComment` の最初の1つ → `previous_day / label_source '前日'`。class に `u-accent` を含む要素（`p` でも `span` でも）の文字列 → `same_day / '直前'`。どちらも `Normalizer::multiline()` で空なら積まない
- 時刻は無い（`time_source` / `time` は null）

- [ ] **Step 1: fixture を置く**

```bash
P=/tmp/claude-1000/-home-shimomo-github-boatracevibeproject/5e9e47db-793c-4019-8567-6a7a17c67997/scratchpad/probe
cp $P/karatsu-sp.html tests/fixtures/karatsu-20261018.html
cp $P/karatsu-sp-20261017.html tests/fixtures/karatsu-20261017.html
```

直前コメント入りの fixture: 唐津の開催日（2026-10-18〜23 は開催）の 12:30〜16:00 JST に `…&day={当日}` を取得して `karatsu-{当日}-live.html` として保存し、`tbody` の中に `u-accent` があることを確認する。その時間帯に実行できない場合は、`karatsu-20261018.html` の先頭行の `td.col2` に `<p class='zComment u-accent'>直前の談話です。</p>` を手で足した `karatsu-20261018-live.html` を作り、ファイル先頭に `<!-- hand-edited: u-accent row added -->` と書く。実際の直前の markup は Task 11 の smoke（開催日の午後に手動実行）で確かめ、違っていればこの fixture と解析を直す。

- [ ] **Step 2: 失敗するテストを書く**

```php
public function testReadsEveryRacerWithRankAndPreviousDayComment(): void
{
    $r = $this->source(['…&day=20261018' => 'karatsu-20261018.html'])->scrapeDay(Carbon::parse('2026-10-18'), 23);
    $this->assertCount(50, $r['racers']); $this->assertSame('20261018', $r['page_date_source']);
    $x = $r['racers'][3415]; $this->assertSame('松井 繁', $x['name']); $this->assertSame('A1', $x['rank_source']); $this->assertSame(1, $x['rank_number']);
    $this->assertSame([['label_source' => '前日', 'label' => 'previous_day', 'text' => 'まだはっきりは分からないけど悪くはなくて普通かな。', 'time_source' => null, 'time' => null]], $x['comments']);
}
public function testReadsTheSameDayCommentWhenPresent(): void
{ /* karatsu-20261018-live.html の先頭行: comments が2件で [1] が same_day / '直前' */ }
public function testReturnsNullOnANonRaceDay(): void
{ $this->assertNull($this->source(['…&day=20261017' => 'karatsu-20261017.html'])->scrapeDay(Carbon::parse('2026-10-17'), 23)); }
public function testReturnsNullWhenThePageNamesAnotherDay(): void
{ $this->assertNull($this->source(['…&day=20261019' => 'karatsu-20261018.html'])->scrapeDay(Carbon::parse('2026-10-19'), 23)); }
public function testThrowsWhenTheSkeletonIsGone(): void
```

- [ ] **Step 3: 失敗を確認する**

Run: `vendor/bin/phpunit --filter KaratsuSourceTest`
Expected: FAIL

- [ ] **Step 4: `KaratsuSource` を実装する**

- [ ] **Step 5: 通す**

Run: `vendor/bin/phpunit --filter KaratsuSourceTest && composer lint && vendor/bin/psalm --no-progress`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: 唐津の全選手コメント（SP 版）を読む KaratsuSource を追加"
```

---

### Task 9: 芦屋ソース

**Files:**
- Create: `tests/fixtures/ashiya-20261018.html`（41 選手）
- Create: `src/Sources/RacerComments/AshiyaSource.php`
- Test: `tests/Sources/RacerComments/AshiyaSourceTest.php`

**Interfaces:**
- Produces: `AshiyaSource::descriptor()`（key `ashiya`、場 `[21]`、hosts `[21 => 'www.boatrace-ashiya.com']`、`Archive::todayOnly()`、liveOnly false、datedPage true）、`URL = 'https://www.boatrace-ashiya.com/modules/raceinfo/?page=index_racers_comment'`（日付パラメータ無し）、`scrapeDay()`

解析の決め事（設計 §4.6）:
- 骨格: `h1` の文字列に「選手コメント」を含まない、または `.racers_comment` が無い → `UnexpectedPageException`
- ページの日付: `dt.month` と `dd.day.current span.item_day` を要求日の年と組み合わせて `Y-m-d`。`page_date_source` は `'10/18'` の形。要求日と違えば null。`table.par-table01 tbody tr` が 0 行なら null
- 行: `td.col1` 登録番号、`td.col2` 氏名（`Normalizer::name()`）、`td.col3` 級別、`td.col4 p.zComment` → `previous_day / label_source null`（注記「コメントは前日のものになります」による）

- [ ] **Step 1: fixture を置く**

```bash
P=/tmp/claude-1000/-home-shimomo-github-boatracevibeproject/5e9e47db-793c-4019-8567-6a7a17c67997/scratchpad/probe
cp $P/ashiya-pc-20261017.html tests/fixtures/ashiya-20261018.html   # 10/18 に取得した当日ページ（current=18）
```

- [ ] **Step 2: 失敗するテストを書く**

```php
public function testReadsEveryRacerAsAPreviousDayComment(): void
{
    $r = $this->source([AshiyaSource::URL => 'ashiya-20261018.html'])->scrapeDay(Carbon::parse('2026-10-18'), 21);
    $this->assertCount(41, $r['racers']); $this->assertSame('10/18', $r['page_date_source']); $this->assertSame('2026-10-18', $r['page_date']);
    $x = $r['racers'][3334]; $this->assertSame('角 ひとみ', $x['name']); $this->assertSame(2, $x['rank_number']);
    $this->assertSame([['label_source' => null, 'label' => 'previous_day', 'text' => '回ったあとのつながりは悪くない', 'time_source' => null, 'time' => null]], $x['comments']);
}
public function testReturnsNullWhenThePageNamesAnotherDay(): void
{ $this->assertNull($this->source([AshiyaSource::URL => 'ashiya-20261018.html'])->scrapeDay(Carbon::parse('2026-10-17'), 21)); }
public function testThrowsWhenTheSkeletonIsGone(): void
```

- [ ] **Step 3: 失敗を確認する**

Run: `vendor/bin/phpunit --filter AshiyaSourceTest`
Expected: FAIL

- [ ] **Step 4: `AshiyaSource` を実装する**

- [ ] **Step 5: 通す**

Run: `vendor/bin/phpunit --filter AshiyaSourceTest && composer lint && vendor/bin/psalm --no-progress`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: 芦屋の選手コメントを読む AshiyaSource を追加"
```

---

### Task 10: Scraper facade と Registry::default()

**Files:**
- Create: `src/Scraper.php`
- Modify: `src/Registry.php`（`default()` を追加）
- Test: `tests/ScraperTest.php`, `tests/RegistryDefaultTest.php`

**Interfaces:**
- Produces: `Scraper::__construct(?HttpBrowser $httpBrowser = null, ?RateLimiterInterface $rateLimiter = null, RetryPolicy $retryPolicy = new RetryPolicy(), ?Registry $registry = null)`
- Produces: `Scraper::scrapeRacerComments(CarbonInterface|string $date, int $stadiumNumber, ?string $source = null): ?array`
- Produces: `Scraper::supports(Kind $kind, int $stadiumNumber): bool`、`Scraper::sources(Kind $kind, ?int $stadiumNumber = null): array`
- Produces: `Registry::default(): Registry`（Omura → Karatsu → Ashiya の順で登録）

`scrapeRacerComments` の手順: `Validator::validateStadiumNumber()` → `CarbonImmutable::parse($date, 'Asia/Tokyo')->startOfDay()` → `$source` 指定なら `find()`、無ければ `sourcesFor(kind, stadium)` の先頭。見つからない、または指定ソースがその場に対応していない → `UnsupportedSourceException` → `archive->covers($date) === false` なら null → 記述子の `factory($this->fetcher)` でソースを作り（記述子キーごとにインスタンスを保持）`scrapeDay()` を返す。

- [ ] **Step 1: 失敗するテストを書く**

```php
// ScraperTest: ダミー記述子（stadium 24、archive todayOnly、factory が「呼ばれたら配列を返す」無名 RacerCommentSource）を登録した Registry で組む
// 記述子 'a'（場 24）と 'b'（場 24）を登録。各 factory は ['source' => key, 'date' => $date->toDateString(), 'stadium_number' => $n] を返す無名 RacerCommentSource を作る
public function testDispatchesToTheFirstSourceOfTheStadium(): void
{ $this->assertSame('a', $scraper->scrapeRacerComments('2026-10-18', 24)['source']); }
public function testSelectsASourceByKey(): void
{ $this->assertSame('b', $scraper->scrapeRacerComments('2026-10-18', 24, source: 'b')['source']); }
public function testThrowsForAStadiumWithoutSource(): void
{ $this->expectException(UnsupportedSourceException::class); $scraper->scrapeRacerComments('2026-10-18', 1); }
public function testThrowsForAKeyThatDoesNotServeTheStadium(): void
{ $this->expectException(UnsupportedSourceException::class); $scraper->scrapeRacerComments('2026-10-18', 24, source: 'nope'); }
public function testDoesNotFetchWhenTheArchiveCannotCoverTheDate(): void
{ // archive todayOnly の記述子に昨日を要求。factory が呼ばれたら $this->fail() する → null が返る
  $this->assertNull($scraper->scrapeRacerComments(Carbon::today('Asia/Tokyo')->subDay(), 24)); }
public function testRejectsStadiumNumberOutOfRange(): void
{ $this->expectException(ValueError::class); $scraper->scrapeRacerComments('2026-10-18', 25); }
public function testSupportsAndSourcesReflectTheRegistry(): void
{ $this->assertTrue($scraper->supports(Kind::RacerComments, 24)); $this->assertFalse($scraper->supports(Kind::RacerComments, 1));
  $this->assertSame(['a', 'b'], array_map(fn($d) => $d->key, $scraper->sources(Kind::RacerComments, 24))); }

// RegistryDefaultTest
public function testDefaultRegistryServesTheThreeStadiums(): void
{ $r = Registry::default();
  $this->assertSame(['omura', 'karatsu', 'ashiya'], array_map(fn($d) => $d->key, $r->sourcesFor(Kind::RacerComments)));
  $this->assertSame([24], $r->sourcesFor(Kind::RacerComments, 24)[0]->stadiumNumbers);
  $this->assertSame('www.boatrace-karatsu.jp', $r->find(Kind::RacerComments, 'karatsu')->hosts[23]); }
```

- [ ] **Step 2: 失敗を確認する**

Run: `vendor/bin/phpunit --filter 'ScraperTest|RegistryDefaultTest'`
Expected: FAIL

- [ ] **Step 3: `Scraper` と `Registry::default()` を実装する**

- [ ] **Step 4: 全体を通す**

Run: `vendor/bin/phpunit && composer lint && vendor/bin/psalm --no-progress`
Expected: 全テスト PASS（Smoke は既定 suite に含まれない）

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: Scraper facade と既定レジストリを追加"
```

---

### Task 11: Smoke テスト・GitHub Actions・README

**Files:**
- Create: `tests/Smoke/LiveSiteSmokeTest.php`
- Create: `.github/workflows/{audit,keepalive,lint,psalm,test,smoke}.yml`
- Modify: `README.md`

**Interfaces:**
- Consumes: `\BVP\Scraper\Scraper::scrapeStadium(CarbonInterface|string $date): array<int<1,24>, non-empty-string>`（require-dev の bvp/scraper）、`Registry::default()`、`Scraper::scrapeRacerComments()`

Smoke の決め事（設計 §4.7）: 記述子ごとに、候補日 `[昨日, 今日]` のうち `archive->covers()` が false でない日を順に見て、bvp/scraper の `scrapeStadium()` でその日に開催していた場と記述子の場が重なる最初の組を選ぶ。選べた記述子は `scrapeRacerComments($date, $stadium, source: $key)` が **非 null かつ `racers` が 1 件以上** でなければ失敗（メッセージにキー・日付・場を入れる）。どの記述子も選べない日は `markTestIncomplete()`。1テストメソッドで全記述子を回し、失敗はまとめて報告する。

- [ ] **Step 1: Smoke テストを書く**

`public function testEachSourceStillReadsADayItShouldCover(): void`。bvp/scraper の `LiveSiteSmokeTest` の docblock の趣旨（骨格が消えたら失敗、非開催は失敗ではない）を日本語で書き直して載せる。

- [ ] **Step 2: ローカルで1回実行する**

Run: `vendor/bin/phpunit --testsuite=Smoke`
Expected: PASS か Incomplete。失敗したらメッセージの場・日付で実ページを確認し、解析ではなく選び方の問題（非開催の読み違い）なら Smoke 側を直す。

- [ ] **Step 3: workflows を複製する**

bvp/scraper の6本をコピーし、`smoke.yml` のステップ名と本文中の「boatrace.jp」を「各場の公式サイト」に、`keepalive.yml` の `gh workflow enable` に `lint.yml` と `smoke.yml` を足す。`test.yml` の PHP マトリクス（8.3 / 8.4 / 8.5）と `phpunit-version` はそのまま。

- [ ] **Step 4: README を書く**

日本語、bvp/scraper と同じ構成。見出し: 概要（何を取るか・なぜ日×選手か・何を持たないか）、Requirements、Installation、Usage（§4.1 のコード）、**ソース一覧表**（キー・場・入口 URL・保持〈`Archive::label()` の文字列〉・日付を名乗るか・コメントの種類と `label` の対応）、レスポンス形式（§4.3 の配列）、「取れない」と「無い」（§4.4 の表）、注意（利用規約・大村は節の外の日付で最新日が返る・唐津の直前の markup は手編集 fixture で仮置き・GitHub の海外 IP が遮断されたら smoke は手動実行）、License。

- [ ] **Step 5: 全体を通す**

Run: `vendor/bin/phpunit && composer lint && vendor/bin/psalm --no-progress && composer normalize --dry-run`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "test: live smoke と GitHub Actions を追加し README を書く"
```

---

## 計画外（この版ではやらない）

GitHub リポジトリの作成・Packagist 登録・旧 scraper 群のアーカイブ・組織プロフィール README の更新は、ユーザーが最後にまとめて行う。api 側のアダプタは別の設計で扱う。
