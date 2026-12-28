# bvp/scraper-stadiums 設計（2026-10-18）

## 1. 何を作るか、なぜ作るか

**作るもの**: 各場の公式サイト（と、場が導線を張る周辺媒体）にしか無い情報を取得する PHP ライブラリ `bvp/scraper-stadiums`。GitHub は `boatracevibeproject/scraper-stadiums`、名前空間は `BVP\Scraper\Stadiums`。最初の版は「選手コメント」1種類だが、前検タイム・人の気配・記者のモーター評価・水面情報など、**場サイト固有の情報全般を載せる器**として設計する。

**なぜ新しい器が要るか**

- `bvp/scraper` は boatrace.jp 専用。過去日を不変とみなすキャッシュ方針、`(date, stadium, race)` の契約、ページ骨格の検証、すべてが公式サイト前提。場サイトは保持がローリングで、403 が「非公開」と「非開催」の両義で、URL の日付を無視して当日を返す場もある。同じ器に入れると前提が壊れるし、壊れやすいパーサを安定ライブラリの版に巻き込みたくない。
- 旧世代の各場専用 scraper（kiryu-scraper ほか8本、scraper-core 依存）は場単位で分かれていて、どれも api から使われていない。分割の自然な単位は「場」ではなく「サイトのテンプレ」で、共通 CMS なら1パーサで10〜15場取れる（api/docs/stadium-sites-scraping-survey.md §10.0）。場ごとにリポジトリを割ると同じパーサを複製する。
- api 内には場サイト系スクレイパーが4系統育った（日刊・江戸川の記者予想、江戸川の潮と風、児島・丸亀のライブ気象、`app/Support/` 配下で約1,600行）が、api 以外から使えない。api に限らない利用先を想定するので、パッケージに出す。

**決定事項（ユーザー判断、2026-10-18）**

- 1本の新パッケージにする。`bvp/scraper` にも各場専用 scraper にも入れない。
- 場サイト固有の情報全般の器として作る。
- 新規ソースだけで始める。api の既存4系統の移行は別のタイミングで行う。
- 置き場所は boatracevibeproject 配下、名前は scraper-stadiums。
- scraper-core と旧各場 scraper 群はアーカイブする。本パッケージが旧 `CommentScraper` の後継になる。

## 2. ゴール・非ゴール・アンチゴール

**ゴール**

- 利用側は場番号と日付（とレース番号）を渡すだけで、その場で取れる情報が正規化された配列で返る。どのサイトのどの URL かは知らなくてよい。
- ソースを1つ足す作業が「テンプレ1クラス＋レジストリ1行＋fixture」で閉じる。
- 利用側が自分でスケジュール・永続化・PIT 判定を組めるよう、ソースのメタデータ（対応場、保持の深さ、ライブ限定か、ページが日付を名乗るか）をコードから引ける。
- `bvp/scraper` と同じ流儀で使える。インスタンスベース、`{field}_source` と変換済み値のペア、ページに載っている選手を登録番号キーで全部返す、fixtures テスト＋夜間の live smoke。

**非ゴール（この版ではやらない）**

- 永続化、cron、`programs` との突合、締切前の窓の計算。すべて利用側の責務。
- キャッシュ。場サイトは「過去日は不変」が成り立たない（ローリング保持・当日のみ・事後改訂）ので持たない。必要なら利用側で。
- api の既存4系統の移行。別のタイミングで、このパッケージの契約が固まってから。
- 日刊スポーツの9場拡張。api の config 追加で済むので、既存系統の移行時にまとめる。
- boatrace.jp の情報。`bvp/scraper` の領分。
- PDF の OCR。福岡 PDF は文字抽出のみ（v0.2）。

**アンチゴール（できても失敗と見なす形）**

- 場ごとにクラスが増殖し、共通 CMS のパーサが複製されている。
- 「取れなかった」と「無かった」が区別できず、全部 null の配列が静かに返る。`bvp/scraper` が `requestAndAssertPage()` で避けている事故と同じ。
- 利用側が各ソースの URL や保持期間をハードコードしないと使えない。
- ホストごとのレート制御が無く、小さな場サイトを連打して遮断される。
- 常滑・下関型（URL の日付を無視して当日を返す）のページを素通しして、別の日のデータを返す。

## 3. 制約

- PHP `^8.3`（`bvp/scraper` と同じ床）。`symfony/browser-kit`・`symfony/css-selector`・`symfony/http-client` は `^7.0 || ^8.0`、`nesbot/carbon` は `^2.63 || ^3.0`。
- 本体は `bvp/*` に依存しない。`bvp/scraper` とも `bvp/stadium` とも版を独立に上げたい。場は `int` 1〜24 として扱い、場名は持たない。HttpBrowserFactory・RateLimiter・RetryPolicy は `bvp/scraper` から**コピー**して持つ（依存ではなく複製。同じ流儀を保ちつつ版を切り離すため）。例外は `require-dev` の `bvp/scraper` で、Smoke テストが「その日に開催していた場」を知るためだけに使う（§4.7）。
- 日付は Asia/Tokyo で解釈する（api の `APP_TIMEZONE` と `bvp/scraper` の DateBasedCachePolicy に揃える）。
- ツールは `bvp/scraper` と揃える。Pint（`pint.json` をコピー）、Psalm errorLevel 1、PHPUnit 12/13 で `Smoke` suite を既定から除外、`composer normalize`、GitHub Actions は audit / keepalive / lint / psalm / test / smoke の6本を SHA 固定で。
- 対象サイトの利用規約を守る。ホストごとに最低間隔を空ける（既定 3.0 秒、下限 1.0 秒）。User-Agent は `bvp/scraper` の HttpBrowserFactory と同じ Chrome 偽装（暦から自動で版が進むもの）を使う。
- ライセンス MIT、著者 shimomo <bvp@shimomo.net>、composer.json の形は `bvp/scraper-teikokudb` に揃える。

## 4. 決めた「どう作るか」

### 4.1 公開 API

```php
use BVP\Scraper\Stadiums\Scraper;

$scraper = new Scraper(
    httpBrowser: null,              // 省略時は HttpBrowserFactory::create()
    rateLimiter: null,              // 省略時は HostRateLimiter（ホストごと 3.0 秒）
    retryPolicy: new RetryPolicy(), // 3 回・3 秒、bvp/scraper と同じ
    registry: null,                 // 省略時は Registry::default()。テストで差し替える
);

// 種類ごとにメソッドを分ける。引数の組も返り値の形も種類で違うため。
$day = $scraper->scrapeRacerComments('2026-10-17', 24);                   // 1日ぶん（1リクエスト）、主ソース
$day = $scraper->scrapeRacerComments('2026-10-17', 24, source: 'omura');  // ソースを明示

// メタデータ
$scraper->supports(Kind::RacerComments, 24);   // bool
$scraper->sources(Kind::RacerComments, 24);    // list<SourceDescriptor>
$scraper->sources(Kind::RacerComments);        // 全ソース
```

- **種類ごとにメソッドを分ける**。粒度が3つある（日×選手、節×選手またはモーター、場×時刻）ので、`scrape($kind, ...)` の汎用1本にすると引数も返り値も `mixed` になる。将来の例: `scrapeInspectionTimes($meetStartDate, $stadium)`、`scrapeWaterCondition($stadium)`。
- **選手コメントの自然な単位は「日×選手」で、レース×艇ではない**（2026-10-18 に大村・唐津・芦屋の実ページで確認）。3場とも「その日の出場選手全員」が登録番号つきで1ページに載り、レース番号も艇番も載らない。したがってこの種類の引数は `(date, stadiumNumber)`、返り値は**登録番号をキーにした選手の配列**にする。レースへの割り当ては利用側が出走表（api なら `program_racers.number`）と突合して行う。パッケージは boatrace.jp を読まない。設計当初の「レース×艇で返す」案はこの実測で取り下げた。
- 1つの場に同じ種類のソースが複数あってよい（住之江は将来、日刊と5社サイトの両方）。`source` を省略するとレジストリ登録順の先頭を使う。全部欲しい利用側は `sources()` を回す。
- インスタンス内のメモ化は持たない。「キャッシュを持たない」の方針どおりで、同じ日を2回呼べば2回取りに行く。
- 対応ソースが無い場・種類を渡したら `UnsupportedSourceException`（`LogicException`）。再試行しない。
- 場番号の範囲外は `ValueError`（`bvp/scraper` の Validator と同じ）。

### 4.2 レジストリとソース記述子

```php
enum Kind: string { case RacerComments = 'racer_comments'; /* 以降は実装時に足す */ }

final readonly class SourceDescriptor
{
    public function __construct(
        public string $key,              // 'omura' / 'karatsu' / 'ashiya'
        public Kind $kind,
        public array $stadiumNumbers,    // list<int<1,24>>
        public array $hosts,             // array<int<1,24>, string>。場→ホスト
        public Archive $archive,         // todayOnly() / currentMeeting() / rolling(days) / since('2017-09-01') / unknown()
        public bool $liveOnly,           // 締切前の窓にしか存在しないか
        public bool $datedPage,          // ページが自分の日付を名乗るか
        public Closure $factory,         // fn(Fetcher): RacerCommentSource
    ) {}
}

final class Registry
{
    public static function default(): self;                       // 同梱ソースを全部登録
    public function register(SourceDescriptor $d): void;
    /** @return list<SourceDescriptor> */
    public function sourcesFor(Kind $kind, ?int $stadiumNumber = null): array;
    public function find(Kind $kind, string $key): ?SourceDescriptor;
}
```

- 種類ごとに Contract インターフェースを1つ置く。v0.1 は `Contracts\RacerCommentSource` だけで、`scrapeDay(CarbonInterface $date, int $stadiumNumber): ?array`。
- ソースクラスには生の HttpBrowser ではなく `Fetcher`（HttpBrowser＋ホスト別スロットル＋リトライ）を注入する。レート制御は**実際に叩く URL のホスト**で都度キーを引くので、facade が事前にホストを知る必要がない。記述子の `hosts` は README のソース一覧表と「どこを叩くか」の宣言のためにある。
- 唐津と芦屋は同じ CMS 家系だが、列構成も日付の扱いも違う（§4.6）。記述子もクラスも分ける（`karatsu` / `ashiya`）。共通部分（`zComment` セルの読み方・U+3000 の正規化）は Normalizer に寄せる。
- `Archive` は小さな値オブジェクト。利用側が「この日付を要求して意味があるか」を `Archive::covers(CarbonInterface $date): ?bool` で引ける。`unknown` と `currentMeeting`（節の中の日付だけ出る。節は取ってみないと分からない）は null。facade は `covers() === false` のとき取りに行かずに null を返す。

### 4.3 返り値の形（RacerComments）

```php
[
    'source' => 'omura',
    'url' => 'https://www.omurakyotei.jp/yosou/comment.php?day=20261017',   // 実際に取得した URL（監査用）
    'fetched_at' => '2026-10-18 12:20:31',           // 取得時刻（Asia/Tokyo）。PIT 判定の材料
    'date' => '2026-10-17',                          // 要求した日付
    'stadium_number' => 24,
    'page_date_source' => '20261017',                // ページが名乗る日付の生文字列（突合に使った値）。名乗らなければ null
    'page_date' => '2026-10-17',
    'racers' => [
        3473 => [                                    // キーは登録番号。並びはページどおり
            'number_source' => '3473', 'number' => 3473,
            'name' => '石川 真二',                     // 「姓 名」。載っていなければ null
            'rank_source' => 'A1', 'rank_number' => 1, // 級別。載らないソースでは両方 null
            'comments' => [
                ['label_source' => null,     'label' => 'previous_day', 'text' => '回り足とかピット離れも…', 'time_source' => null,      'time' => null],
                ['label_source' => 'レース後', 'label' => 'after_race',   'text' => '前半レースは重かったです。…', 'time_source' => '[18:10]', 'time' => '18:10'],
            ],
        ],
        // … その日の出場選手ぶん
    ],
]
```

- `comments` は**リスト**にする。ソースごとにコメントの種類が違い（芦屋は前日のみ、唐津は前日と直前、大村は前日と当日の時刻つき更新）、固定列にすると「無い」と「そのソースに無い」が混ざる。`label` は `previous_day` / `same_day` / `after_race` の3値か null。利用側（api）は `previous_day` → `comment_previous_day`、`same_day` → `comment_same_day` に写し、`after_race` は事後情報なので PIT 用途では落とす。
- `label` の決め方はソースごとに固定する（§4.6）。`label_source` はページ上の手がかりの生文字列で、ページ全体の注記から決めた場合は null。
- 改行は `\n` に正規化して残す。段落が意味を持つ（複数レースへの言及など）ので潰さない。空白は U+3000 を含めて畳む。選手名はページの詰め方が場で違う（大村は1字ごとに空白、唐津・芦屋は U+3000 詰め）ので、Normalizer が「姓 名」に揃える。
- **PCRE の `\R` は使わない**（多バイト文字を改行と誤認する既知の罠、survey §4）。

### 4.4 「取れなかった」と「無かった」の区別

| 状況 | 振る舞い |
|---|---|
| 接続失敗、5xx、2xx だがページの骨格が想定と違う（テンプレ変更・メンテ・エラーページ） | `UnexpectedPageException`（`RuntimeException`）を投げる。RetryPolicy が再試行し、尽きたら呼び出し側へ伝播 |
| 4xx（403 も 404 も。場サイトでは非公開・非開催・保持範囲外のどれでも返る） | `null` を返す。再試行しない |
| 2xx で骨格は正しいが、その日・そのレースのデータが無い（「開催なし」等のマーカー、空の表） | `null` を返す |
| ページが名乗る日付が要求と食い違う | `null` を返す。URL の日付を無視して当日や最新日を返す場（常滑・下関型。**大村も節の外の日付でこれになる**）を素通ししない |
| 2xx で骨格は正しく、選手の一部にコメントが無い | 返す。その選手の `comments` は空リスト |

- 各ソースは骨格の検証（`bvp/scraper` の `baseXPath` に相当するアンカー）を必ず持つ。全 null の配列を返す経路を作らない。
- **URL の移動や廃止は 4xx になり、ライブラリの中では非開催と区別できない**。403 と 404 を分けても場サイトでは両方が「無い」の意味で返りうるので、分けない。検知は §4.7 の smoke が「開催していたと分かっている場」を叩くことで担う。ライブラリ本体に検知口を作らないのは意図した割り切り。
- `datedPage = false` のソース（ページが日付を名乗らない）は、当日以外の要求に対しては `null` を返す。過去日を要求して当日のデータが返る経路を塞ぐため。

### 4.5 HTTP 層

- `HttpBrowserFactory`: `bvp/scraper` のものを複製（Chrome UA の自動追従込み）。タイムアウトは全体 30 秒・接続 10 秒を既定にする（api の HttpFetcher の実績値）。
- `HostRateLimiter`: ホストごとに `ThrottleRateLimiter` を持つ。既定 3.0 秒、下限 1.0 秒。レジストリの `host` が単位。
- 毎リクエスト前に cookie jar を空にする（`bvp/scraper` と同じ既定）。cookie が要るソースが出たらソース側で明示的に上書きする。
- `RetryPolicy`: `bvp/scraper` のものを複製。`RuntimeException` だけを再試行する。

### 4.6 v0.1 のソース（選手コメント）

2026-10-18 に実ページで確認した事実。セレクタの細部と保持の深さの実測は builder が詰め、記述子と README に記録する。

| キー | 場 | 入口 | 日付 | 分かっていること |
|---|---|---|---|---|
| `omura` | 24 大村 | `https://www.omurakyotei.jp/yosou/comment.php?day={YYYYMMDD}` | `day` は**節の中の日付だけ**効く。節の外（非開催日・過去の節）は**最新日を黙って返す**。ページは `comment_past.php?day=` リンクで自分の日付を名乗る | `table#tblcomment` の行ごとに、登録番号（boatrace.jp のプロフィールリンクの `toban=`）、氏名（1字ごと空白）、コメント本文、当日の更新（`<font color="red">`、`[HH:MM]` の時刻つき、「レース後」で始まることがある）、モーター評価（N点・号機。v0.1 は読まない）。`label`: 本文 → `previous_day`、赤字 → `same_day`、赤字が「レース後」で始まれば `after_race`。`Archive::currentMeeting()` |
| `karatsu` | 23 唐津 | `https://www.boatrace-karatsu.jp/sp/index.php?page=raceinfo-racers_comment&day={YYYYMMDD}` | **SP 版だけが `day` を見る**（PC 版 `/modules/raceinfo/?page=index_racers_comment` は無視して当日を返す）。非開催日は `hikaisai` 付きで「非開催」と名乗る。ページは `p.item-date`（月/日）と履歴ボタンの `data-day`（YYYYMMDD）で日付を名乗る | `table.com-table01 tbody tr` の行ごとに、`span.toban-kyu`「3415 / A1」、氏名（U+3000 詰め）、`p.zComment`。見出しは「選手コメント（前日 / 直前）」で、直前は `u-accent` で強調される。`label`: 前日 → `previous_day`（`label_source` '前日'）、直前 → `same_day`（'直前'）。モーター評価（出足・伸び足・素性）は v0.1 は読まない。保持の深さは未測定（`unknown`） |
| `ashiya` | 21 芦屋 | `https://www.boatrace-ashiya.com/modules/raceinfo/?page=index_racers_comment` | **当日のみ**。`day` は無視される。SP 版は別スラッグで未特定。ページは `dt.month` と `dd.day.current` で月/日を名乗る | `table.par-table01 tbody tr` に 登録番号・氏名（U+3000 詰め）・級別・`p.zComment`。注記「コメントは前日のものになります」により `label` は `previous_day`（`label_source` null）。`Archive::todayOnly()` |

v0.2 で足すもの（この文書の範囲内だが v0.1 には入れない）:

| キー | 場 | 入口 | 分かっていること |
|---|---|---|---|
| `fukuoka-pdf` | 22 福岡 | `/uploads/yosou_pdf/yosou_comment_YYYYMMDD.pdf` | 2017-09〜約9年。PDF の CreationDate が前夜 21:59 で PIT 証明になる。1選手1行で抽出可。PDF 文字抽出ライブラリの選定が要る |
| `suminoe-5sha` | 12 住之江 | `boatrace-sp.jp/suminoe_yosou_comment/` | 関西スポーツ5社の全選手コメント。対象節のみ、13〜14時更新 |

候補として記録だけしておくもの（survey §10.1 ③）: 共通 CMS の別ページ型 `group-syussou`（鳴門 2022-01〜、芦屋 2023〜、尼崎 2024-04〜、下関 2023-04〜）、蒲郡 `js/comment{YYYYMMDD}07.js`（当日夜の最終版しか残らない）、宮島の予想紙 PDF、唐津の履歴ポップアップ（JS が `data-day`/`data-toban` で別エンドポイントを叩く。過去日のコメントが取れる可能性）。

### 4.6.1 残りの場（0.3.0、2026-12-29 追記）

選手本人の談話が公式の導線にある 13 場（06〜10・12〜14・16〜19・22）を足し、17 場になった。入口・保持・ラベル・日付の在りか、対応しない 7 場の理由は README の「ソース一覧」にある。決めたことだけを残す。

- 若松と同じ CMS の 10 場は `CommonCmsSource` を継承し、URL・表・見出し行・日付の在りか・コメントのセルだけを場ごとに持つ（アンチゴール「パーサの複製」を避ける）。R1〜R12 を回して `missing_races` を作る部分は `RaceLoop` に置き、蒲郡・住之江・児島とも共有する。
- 日付の突合は必須。過去コメント欄で照合する場は、その日の項目があるだけでは通さず、画面のコメントとの一致を見る（欄には後の日の分も入るため、項目の有無だけだと別の日のページを通してしまう）。コメントがあるのに日付が見つからないページは `null` ではなく例外にする。
- 鳴門は日付を名乗らないので、4.4 の規則どおり `datedPage = false` かつ当日のみとする。
- 福岡は PDF（`fukuoka-pdf`）ではなく出走表の HTML を読む。PDF は 2017 年まで遡れるので、長い過去が要るなら別ソースとして足す余地がある。
- 宮島の PDF は `smalot/pdfparser` で文字と座標を取り出して列を切り分ける。
- 桐生・戸田・江戸川・平和島の記者の短評は選手コメントではないので `Kind::RacerComments` に入れない。読むなら別の種類を立てる。

### 4.7 テスト

- 単体は fixtures 方式。`tests/MockBrowser.php` が URL → `tests/fixtures/{source}-{YYYYMMDD}.html` の対応表を受け取って返す。fixture の無い URL は失敗させ、ネットワークに出さない。
- 異常系の fixture を手で作る。骨格崩れ（例外になること）、「非開催」（null になること）、日付不一致（null になること）、コメントの無い選手（`comments` が空になること）。
- live smoke は `tests/Smoke/` に置き、`--testsuite=Smoke` で夜間だけ回す。**どの場を叩くかは `bvp/scraper`（require-dev）の `scrapeStadium()` で「開催していた場」から選ぶ**。推測で場を選ぶと非開催と URL 移動が区別できないため。
  - 保持が前日をカバーするソース（`Archive::covers(yesterday) === true`）は、前日に開催していた対応場を1つ選び、**非 null かつ骨格あり**を要求する。ここで 4xx や null が返ったら失敗（URL 移動・テンプレ変更の検知口はここ）。
  - 当日限りのソース（`todayOnly`）は当日に開催している対応場を選ぶ。対応場がどこも開催していない日は `markTestIncomplete`（失敗ではない）。
  - 保持が `unknown` のソースは当日扱い。builder が保持を実測して記述子を埋めれば前日側に移る。
  - ソースごとに1リクエスト、全体で1分以内。
- GitHub ホステッドランナー（海外 IP）を場サイトが遮断している可能性がある。まずホステッドで試し、遮断されていたら smoke を `workflow_dispatch` のみに落として README に注記する。国内からの定期的な生存確認は利用側（api の VPS の cron）に任せる。セルフホストランナーや国内プロキシはこの版では用意しない。
- Psalm を通す。`bvp/scraper` の `ScraperPsalmType` のように返り値の形を型として1箇所に置く。

### 4.8 リポジトリ・公開

- `composer.json` は `bvp/scraper-teikokudb` を型にする（name / description / keywords / support / scripts）。`autoload` は `BVP\Scraper\Stadiums\` → `src/`、`autoload-dev` は `BVP\Scraper\Stadiums\Tests\` → `tests/`。
- README は日本語で `bvp/scraper` と同じ構成。サポートメソッド一覧、**ソース一覧表（キー・場・入口・保持の深さ・ライブ限定・日付を名乗るか）**、レスポンス形式、注意。ソース一覧表は記述子から機械的に起こせる内容にし、食い違いを作らない。
- 版は 0.x から始める。api の既存4系統の移行が終わって契約が固まったら 1.0。返り値の形が変わる変更は minor を上げ、README の注意欄に書く（`bvp/scraper` の v11/v12 と同じ作法）。
- 公開後、Packagist で旧パッケージ（`bvp/scraper-core`・旧各場 scraper 10本）を abandoned にし、replacement に `bvp/scraper-stadiums` を指定する。アーカイブ自体はパッケージの公開を待たずに行ってよい（依存している外部コードは無いことを確認済み）。

### 4.9 利用側（api）との接続（この文書の範囲外、前提の共有だけ）

api 側は `app/Support/RacerComments/` に薄いアダプタを置き、`sources()` で場を回して `program_reporter_racer_assessments` に `source` = 本パッケージのソースキーで書く、という形を想定している。`fetched_at` を `observed_at` に、`published_at` を PIT 判定の補助に使える。これは推測で、api 側の設計は移行の際に別途詰める。

## 5. builder に委ねること

- 各ソースの DOM セレクタ、URL パラメータ、ホスト名、「無データ」マーカー、骨格アンカー。実ページを叩いて決め、fixture を採る。
- 保持の深さの実測（過去日を何日か叩いて `Archive` に記録する）。
- `Registry` の内部表現、`Kind` enum と Contract の命名の細部。
- 文字正規化の細部（全角英数の扱い、記号）。改行を残す方針だけは固定。
- `HostRateLimiter` の既定秒数の微調整と、ソースごとの上書き手段。
- fixtures の採取日・件数。
- 福岡 PDF のライブラリ選定（v0.2）。候補は `smalot/pdfparser`。

## 6. 開いている点・将来

- 2番目の種類は前検タイム（共通 CMS `index_timerank` 14場＋個別5様式、survey §2「前検タイム・モーター抽選結果」）が自然。節単位の粒度をレジストリが扱えるかの検証になる。
- api の既存4系統の移行（別タイミング）。
- `group-syussou` 系ページで `common-cms` の対応場を増やす。
- times-web の気配（平和島・多摩川、ライブ限定）、住之江の希望コース PDF など、survey に挙がっている他の種類。
