# BVP Scraper Stadiums

[![php](https://poser.pugx.org/bvp/scraper-stadiums/require/php)](https://packagist.org/packages/bvp/scraper-stadiums)
[![stable](https://poser.pugx.org/bvp/scraper-stadiums/v/stable)](https://packagist.org/packages/bvp/scraper-stadiums)
[![license](https://poser.pugx.org/bvp/scraper-stadiums/license)](https://packagist.org/packages/bvp/scraper-stadiums)

[![test](https://github.com/boatracevibeproject/scraper-stadiums/actions/workflows/test.yml/badge.svg)](https://github.com/boatracevibeproject/scraper-stadiums/actions/workflows/test.yml)
[![lint](https://github.com/boatracevibeproject/scraper-stadiums/actions/workflows/lint.yml/badge.svg)](https://github.com/boatracevibeproject/scraper-stadiums/actions/workflows/lint.yml)
[![psalm](https://github.com/boatracevibeproject/scraper-stadiums/actions/workflows/psalm.yml/badge.svg)](https://github.com/boatracevibeproject/scraper-stadiums/actions/workflows/psalm.yml)
[![audit](https://github.com/boatracevibeproject/scraper-stadiums/actions/workflows/audit.yml/badge.svg)](https://github.com/boatracevibeproject/scraper-stadiums/actions/workflows/audit.yml)
[![smoke](https://github.com/boatracevibeproject/scraper-stadiums/actions/workflows/smoke.yml/badge.svg)](https://github.com/boatracevibeproject/scraper-stadiums/actions/workflows/smoke.yml)
[![keepalive](https://github.com/boatracevibeproject/scraper-stadiums/actions/workflows/keepalive.yml/badge.svg)](https://github.com/boatracevibeproject/scraper-stadiums/actions/workflows/keepalive.yml)
[![dependabot-updates](https://github.com/boatracevibeproject/scraper-stadiums/actions/workflows/dependabot/dependabot-updates/badge.svg)](https://github.com/boatracevibeproject/scraper-stadiums/actions/workflows/dependabot/dependabot-updates)

## 概要

BVP Scraper Stadiums は、各ボートレース場が自前の公式サイトで公開している情報を取得するための PHP ライブラリです。現在の版（0.x）が読むのは**選手コメント**で、公式の導線に選手コメントがある 17 場に対応しています。残る 7 場（桐生・戸田・江戸川・平和島・多摩川・びわこ・丸亀）には、読める選手コメントがありません（理由は「[対応していない場](#対応していない場)」）。

boatrace.jp を読む [bvp/scraper](https://github.com/boatracevibeproject/scraper) とは別パッケージです。場ごとにサイトの構造も保持期間も違い、boatrace.jp のように全場を同じ形で読めないため、ソースを場ごとに登録する別の仕組みを持たせました。

選手コメントの単位は**「日×選手」**です。大村・唐津・芦屋と、予想紙の PDF を読む宮島は、その日の出場選手全員が登録番号つきで 1 つの文書に載っています。そのほかの場はレースごとのページに載っているため、その日の 12 レースを順に読み、登録番号でまとめます。どのソースも、返り値にレース番号や艇番は入りません。そのため引数は `(日付, 場番号)`、返り値は登録番号をキーにした選手の配列です。

レースへの割り当ては、利用側が出走表の登録番号と突き合わせて行ってください。

このライブラリが**持たないもの**は次のとおりです。

- 永続化、cron、キャッシュ（同じ日を 2 回呼べば 2 回取りに行きます）
- boatrace.jp の読み取り（出走表や結果は bvp/scraper を使ってください）

## 📦 Requirements

- php: ^8.3
- nesbot/carbon: ^2.63 || ^3.0
- smalot/pdfparser: ^2.12
- symfony/browser-kit: ^7.0 || ^8.0
- symfony/css-selector: ^7.0 || ^8.0
- symfony/http-client: ^7.0 || ^8.0

## 💾 Installation

```bash
composer require bvp/scraper-stadiums
```

## ⚡ Usage

### サポートメソッド一覧

| メソッド | 説明 | 引数 |
|---|---|---|
| `scrapeRacerComments($date, $stadiumNumber, $source = null)` | 選手コメントを 1 日ぶん取得。返り値は下記のレスポンス形式の配列、または `null` | `$date` : Carbon 対応日付文字列または Carbon インスタンス<br>`$stadiumNumber` : 1〜24<br>`$source` : ソースのキー（省略時はその場の先頭のソース） |
| `supports($kind, $stadiumNumber)` | その種類のソースがその場にあるか（`bool`） | `$kind` : `Kind::RacerComments`<br>`$stadiumNumber` : 1〜24 |
| `sources($kind, $stadiumNumber = null)` | 記述子（`SourceDescriptor`）の一覧 | `$kind` : `Kind::RacerComments`<br>`$stadiumNumber` : 省略時は全ソース |

### 基本的な使い方

```php
<?php

require __DIR__ . '/vendor/autoload.php';

use BVP\Scraper\Stadiums\Kind;
use BVP\Scraper\Stadiums\Scraper;

$scraper = new Scraper();

// 1日ぶん（大村は1リクエスト）。ソースを省略すると、その場に登録された先頭のソースを使う
$day = $scraper->scrapeRacerComments('2026-10-17', 24);

// ソースを明示する
$day = $scraper->scrapeRacerComments('2026-10-17', 24, source: 'omura');

// メタデータ
$scraper->supports(Kind::RacerComments, 24);   // bool
$scraper->sources(Kind::RacerComments, 24);    // list<SourceDescriptor>（その場のソース）
$scraper->sources(Kind::RacerComments);        // list<SourceDescriptor>（全ソース）
```

`Scraper` のコンストラクタは、すべて省略可能な 4 つの引数 `httpBrowser` / `rateLimiter` / `retryPolicy` / `registry` を取ります。レート制御は実際に叩く URL のホストごとです。

- 呼び出し間隔はホストごとに数え、既定は 3.0 秒（下限 1.0 秒）です。変えるときは `rateLimiter` 引数に `new HostRateLimiter(5.0)` のように渡します。
- 対応するソースが無い場を渡すと `UnsupportedSourceException` を投げます（再試行しません）。
- `scrapeRacerComments()` と `supports()` は、場番号が 1〜24 の範囲外なら `ValueError` を投げます（`sources()` は場番号を検証しません）。
- `$date` は Carbon 対応の日付文字列または Carbon インスタンスです。

### 記述子

`sources()` が返す `SourceDescriptor` は、呼び出し側が自前のスケジュールを組むための情報です。公開フィールドは次のとおりです。

- `key`: ソースのキー
- `kind`: 種類（`Kind`）
- `stadiumNumbers`: 対応する場番号のリスト
- `hosts`: 叩くホストのリスト
- `archive`: 保持範囲（`Archive`）
- `liveOnly`: 締切前の窓にしか存在しないか
- `datedPage`: ページが日付を名乗るか

`Archive::covers($date, $today)` は、その日付が保持範囲に入るかを `true` / `false` で返し、事前に分からないときは `null` を返します。`Archive::label()` は保持範囲の文字列表現です。

## ソース一覧

この表は `Registry::default()` の記述子と各ソースの実装から起こしています。

| キー | 場 | 入口 URL | 保持 | ライブ限定 | 日付を名乗るか | コメントの種類と `label` |
|---|---|---|---|---|---|---|
| `omura` | 24 大村 | `https://www.omurakyotei.jp/yosou/comment.php?day={YYYYMMDD}` | 開催中の節のみ | いいえ | 名乗る | 本文 → `previous_day`<br>赤字（当日の更新）→ `same_day`<br>赤字が「レース後」で始まり、末尾に `[HH:MM]` の時刻があるもの → `after_race`<br>（`same_day` も、末尾に `[HH:MM]` があれば `time` に入る。「レース後」で始まっても時刻が無ければ `same_day`） |
| `karatsu` | 23 唐津 | `https://www.boatrace-karatsu.jp/sp/index.php?page=raceinfo-racers_comment&day={YYYYMMDD}` | 未測定 | いいえ | 名乗る | 前日 → `previous_day`（`label_source` は「前日」）<br>直前 → `same_day`（`label_source` は「直前」。`time` は末尾の「（HH：MM現在）」から取る） |
| `ashiya` | 21 芦屋 | `https://www.boatrace-ashiya.com/modules/raceinfo/?page=index_racers_comment` | 当日のみ | いいえ | 名乗る | `previous_day` のみ（常にこの値。公式サイトの注記「コメントは前日のものになります」に基づく固定値で、`label_source` は `null`） |
| `wakamatsu` | 20 若松 | `https://www.wmb.jp/modules/yosou/group-syussou.php?day={YYYYMMDD}&race={N}&if=1`（`N` は 1〜12） | 未測定 | いいえ | 名乗る | 前日 → `previous_day`（`label_source` は「前日」）<br>直前 → `same_day`（`label_source` は「直前」） |
| `hamanako` | 06 浜名湖 | `https://www.boatrace-hamanako.jp/modules/yosou/group-syussou.php?day={YYYYMMDD}&race={N}&if=1` | 未測定 | いいえ | 名乗る | 前日 → `previous_day`（`label_source` は「前日」）<br>当日 → `same_day`（`label_source` は「当日」。公式サイトの注記では「選手コメント又は記者コメント」で、どちらかは区別できない） |
| `gamagori` | 07 蒲郡 | `https://www.gamagori-kyotei.com/asp/gamagori/kyogi/kyogihtml/js/comment{YYYYMMDD}07.js` と `…/comment/comment{YYYYMMDD}07{NN}.htm` | 未測定 | いいえ | 名乗る | 前日記事 → `previous_day`（`label_source` は「前日記事」）<br>本日記事 → `same_day`（`label_source` は「本日記事」）<br>レース前の談話 → `same_day`（`label_source` は「2R前」など） |
| `tokoname` | 08 常滑 | `https://www.boatrace-tokoname.jp/modules/yosou/group-syussou.php?day={YYYYMMDD}&race={N}&kind=1&if=1` | 未測定 | いいえ | 名乗る | 前日 → `previous_day`（`label_source` は「前日」）<br>直前 → `same_day`（`label_source` は「直前」）<br>記者 → `null`（`label_source` は「記者」）<br>注記つきは下記 |
| `tsu` | 09 津 | `https://www.boatrace-tsu.com/modules/yosou/group-syussou.php?day={YYYYMMDD}&race={N}&kind=1&if=1` | 未測定 | いいえ | 名乗る | `previous_day`（`label_source` は `null`）<br>注記つきは下記 |
| `mikuni` | 10 三国 | `https://www.boatrace-mikuni.jp/modules/yosou/group-syussou.php?day={YYYYMMDD}&race={N}&if=1` | 未測定 | いいえ | 名乗る | `previous_day`（`label_source` は `null`） |
| `suminoe` | 12 住之江 | `https://boatrace-sp.jp/suminoe_yosou_comment/get_data.php?target=&race_no={N}&date={YYYY-MM-DD}` | 未測定 | いいえ | 名乗る | `previous_day`（`label_source` は `null`） |
| `amagasaki` | 13 尼崎 | `https://www.boatrace-amagasaki.jp/modules/yosou/group-syussou.php?day={YYYYMMDD}&race={N}&if=1` | 未測定 | いいえ | 名乗る | 前日 → `previous_day`（`label_source` は「前日」）<br>当日 → `same_day`（`label_source` は「当日」）<br>注記つきは下記 |
| `naruto` | 14 鳴門 | `https://www.n14.jp/modules/yosou/group-syussou.php?day={YYYYMMDD}&race={N}&if=1` | 当日のみ | いいえ | **名乗らない** | `previous_day`（`label_source` は `null`） |
| `kojima` | 16 児島 | `https://www.kojimaboat.jp/asp/kyogi/16/pc/syusso01{NN}.htm` | 当日のみ | いいえ | 名乗る | `previous_day`（`label_source` は `null`） |
| `miyajima` | 17 宮島 | `https://www.boatrace-miyajima.com/yosousi/publication.php?mode=2&date={YYYYMMDD}&save=1` | 未測定 | いいえ | 名乗る | `previous_day`（`label_source` は `null`） |
| `tokuyama` | 18 徳山 | `https://www.boatrace-tokuyama.jp/modules/yosou/syussou.php?day={YYYYMMDD}&race={N}&if=1` | 未測定 | いいえ | 名乗る | `previous_day`（`label_source` は `null`） |
| `shimonoseki` | 19 下関 | `https://www.boatrace-shimonoseki.jp/modules/yosou/group-cyokuzen.php?day={YYYYMMDD}&race={N}&kind=3&if=1` | 未測定 | いいえ | 名乗る | `previous_day`（見出し「前日コメント」に基づく固定値で、`label_source` は `null`） |
| `fukuoka` | 22 福岡 | `https://www.boatrace-fukuoka.com/modules/yosou/syussou.php?day={YYYYMMDD}&race={N}&if=1&nowmode=1` | 未測定 | いいえ | 名乗る | `previous_day`（`label_source` は `null`） |

- `{N}` は 1〜12、`{NN}` は 01〜12 です。
- 「ライブ限定」は、締切前の窓にしか存在しないかどうかです。どのソースも「いいえ」です。
- 「保持」は `Archive::label()` の文字列です。「開催中の節のみ」と「未測定」は、その日付を要求して意味があるか事前には分からないため、実際に取りに行きます。「当日のみ」のソースは、当日以外の日付では取りに行かずに `null` を返します。
- 「未測定」の場でも、過去の日付を読めることがあります。2026-12-29 に試した範囲では、浜名湖・蒲郡・津・三国・尼崎・宮島・下関・福岡は 2025 年 12 月の開催日が読め、蒲郡は 2023 年 1 月、宮島は 2020 年 1 月のファイルも残っていました。常滑と徳山は 2026-12-05 は読めましたが、2025 年 12 月の開催日は「次節開催まで」「更新まで」の表示になっていて `null` でした。若松の 2025 年 12 月は、出走表だけでコメントが残っていませんでした。いつまで残るかをサイトが約束しているわけではありません。
- 芦屋と児島の入口 URL に日付は入りません（毎日上書きされるページです）。
- レースごとに読むソースは、1 日に 12 リクエスト（蒲郡と児島は 13）を送ります。既定の呼び出し間隔（3.0 秒）では 1 日ぶんに 30 秒あまりかかります（若松の 2026-10-21 の実測で 31 秒）。同じ選手が複数のレースに出ている場合、ラベルと本文が同じコメントは 1 件にまとめます。
- 大村・唐津などはモーター評価も載せていますが、現在の版では読みません。

### ページの日付の突合

ページが名乗る日付が要求した日付と食い違うときは `null` を返します。返り値が `null` でないとき、`page_date` / `page_date_source` に突合したページ側の日付が入ります。日付の在りかは場ごとに違います。

- 若松・浜名湖・常滑: ページ内のスクリプトが書き込む日付タブ（`current` の付いた `day="YYYYMMDD"`）
- 津・三国・尼崎・下関・福岡: 選手ごとの過去コメント欄にある、要求した日付の項目。欄には後の日の分も入るため、項目があるだけでは足りず、画面のコメントの過半がその日の項目と同じ文であることを確かめます。そうでないレースは、まだ出ていないものとして `missing_races` に入れます
- 徳山: 潮見表の見出し（「2026年12月28日の潮見」）
- 蒲郡: レース別ページの選手リンクの ID（`sensyu202612281201`）。コメントの入ったスクリプト自体は日付を名乗りません
- 住之江: JSON の `date`（「2026年12月28日」）
- 児島: 出走表は日付を名乗らないため、先に隣のスタート展示ページ（`st0101.htm`）を読み、映像の URL の `raceDate` で確かめます
- 宮島: 紙面の「12月27日(日)」。年が無いので曜日でも確かめます
- **鳴門は日付を名乗りません**。`page_date` / `page_date_source` は `null` で、当日だけを読みます。サイトは過去の日付にも応えますが、別の日のページを取り違えても気づけないため、要求されても取りに行きません

### ラベルの決め方

- 津・三国・住之江・鳴門・児島・宮島・徳山・福岡のコメントには、前日か当日かの表示がありません。次の 2 点から前日の談話と判断し、`previous_day` に固定しています（2026-12-29 に確認）。1 つは、同じ日に 2 走する選手のコメントが、1 走目と 2 走目のページで 1 件も違わなかったことです。もう 1 つは、開催のあった津・三国・鳴門・児島・福岡で、発走前の午前 7 時に当日分が載っていたことです。
- 本文の頭に注記があるときは、注記でラベルを決め、`label_source` に注記をそのまま入れます。本文からは取り除きません。
  - 「（１レース後）」「（１走後）」など → `after_race`（常滑・尼崎）。「（特訓後）」はレース前なので `same_day` のままです
  - 「（記者の目）」「（気配）」→ `null`。選手ではなく記者の文です（尼崎・津）。常滑の「記者」タグも同じ扱いです
- 蒲郡の「前日記事」は、前日のページの「本日記事」と同じ文です（2026-12-28 と 12-29 で、両日に出た 42 人全員が一致）。どちらもサイトの呼び名に従っています。

### 対応していない場

2026-12-29 に公式サイト（PC 版・SP 版・予想紙 PDF）と公式の導線にある予想サイトを調べ、選手本人の談話が見つからなかった場です。

| 場 | 載っているもの |
|---|---|
| 01 桐生 | 「記者コメント」（記者の短評） |
| 02 戸田 | 「記者寸評」 |
| 03 江戸川 | SP 版の「特注情報」（記者の短評） |
| 04 平和島 | 「前日気配・短評」（記者の短評） |
| 05 多摩川 | 選手ごとの談話の欄が無い |
| 11 びわこ | 選手ごとの談話の欄が無い |
| 15 丸亀 | 選手ごとの談話の欄が無い（非開催日だったため、過去のレース日のページで確認） |

記者の短評は選手コメントとは別物なので、`Kind::RacerComments` には入れていません。これらの場を渡すと `UnsupportedSourceException` になります。

## レスポンス形式

```php
[
    'source' => 'omura',
    'url' => 'https://www.omurakyotei.jp/yosou/comment.php?day=20261017',   // 実際に取得した URL（監査用）
    'fetched_at' => '2026-10-18 12:20:31',           // 取得時刻（Asia/Tokyo）
    'date' => '2026-10-17',                          // 要求した日付
    'stadium_number' => 24,
    'page_date_source' => '20261017',                // ページが名乗る日付の生文字列
    'page_date' => '2026-10-17',
    'missing_races' => null,                         // 読めなかったレース番号。1 つの文書で 1 日ぶんを読むソースでは null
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

- `missing_races` は、レースごとのページを読むソースでは、読めなかったレース番号のリストです（全レース読めれば空リスト）。1 つの文書で 1 日ぶんを読むソース（大村・唐津・芦屋・宮島）では常に `null` です。出走表は出ていても、そのレースの誰にもコメントが無いときは、まだ出ていないものとしてここに入ります。R12 が「更新までしばらくお待ちください」のとき、まだ出ていないのか、その日にそのレースが無いのかは区別できず、どちらもここに入ります。
- `comments` は**リスト**です。ソースごとにコメントの種類が違うため、固定列にすると「無い」と「そのソースに無い」が混ざります。
- `label` は `previous_day` / `same_day` / `after_race` のいずれか、または `null` です。`label_source` はページ上の手がかりの生文字列で、ページ全体の注記から決めた場合は `null` です。
- `after_race` は事後情報です。レース前の時点で使える情報に限りたい用途では落としてください。
- 改行は `\n` に正規化して残します。空白は U+3000 を含めて畳み、選手名は「姓 名」に揃えます（ページが姓と名を空けずに書いているときは、そのままです。児島の 5 文字の氏名など）。
- 各フィールドは生の文字列（`*_source`）と変換済みの値のペアで返ります。

## 「取れない」と「無い」の区別

| 状況 | 振る舞い |
|---|---|
| 接続失敗、5xx | `UnexpectedPageException`（`RuntimeException`）。リトライを使い切るまで再試行し、尽きたら呼び出し側へ伝播する（接続失敗は `getPrevious()` に元の例外が付く） |
| 2xx だがページの骨格が想定と違う、見出し行（列構成）が想定と違う、行はあるのに選手が 1 人も読めない | `UnexpectedPageException`。**再試行しない**（テンプレート変更は待っても直らないため） |
| 4xx（403 も 404 も。場のサイトでは非公開・非開催・保持範囲外のどれでも返る） | `null`。再試行しない |
| 唐津の「非開催」表示（`hikaisai`） | `null` |
| コメントの表が空（大村・唐津・芦屋）、表が無い（芦屋） | `null` |
| 表が無い（大村・唐津） | `UnexpectedPageException`（骨格が無いものとして扱う。芦屋だけは `null`） |
| 大村で、日付が合い表に選手の行はあるのに 1 人も読めない | `UnexpectedPageException` |
| ページが名乗る日付が要求と食い違う | `null`。大村は節の外の日付を要求すると最新日を返すため、これで弾く |
| ページが日付を名乗っていない（鳴門を除く） | 大村・唐津・芦屋は `null`。レースごとに読むソースと宮島は、コメントがあるのに日付が見つからなければ `UnexpectedPageException` |
| 唐津の PC 版は `day` を無視して当日を返す | `day` を見る SP 版を入口にしている |
| 芦屋は当日のみ（`day` を無視する） | 当日以外を要求すると取りに行かずに `null` |
| 2xx で骨格は正しく、選手の一部にコメントが無い | 返す。その選手の `comments` は空リスト |
| 「次節開催までしばらくお待ちください」（非開催。若松など共通の CMS の 10 場） | `null`。残りのレースは取りに行かない（日付の食い違いも同じ。過去コメント欄で照合する 5 場は、食い違いでも 12 レースとも取りに行く） |
| 児島の「ただいまデータはございません」、住之江の対象外の節（`setsu_id` が空）、選手の載っていない宮島の紙面 | `null` |
| レースごとに読むソースで、一部のレースが読めない（接続失敗・5xx・4xx・骨格や見出し行の崩れ・選手が 1 人も読めない・「更新までしばらくお待ちください」・誰のコメントもまだ無い） | 読めたレースのぶんだけ返し、読めなかったレース番号を `missing_races` に入れる |
| レースごとに読むソースで、1 レースも読めない | 接続失敗や骨格の崩れが 1 つでもあれば、最初に起きた `UnexpectedPageException`。そうでなければ `null` |

- 各ソースは、ページの骨格と表の見出し行を固定して持ち、想定と違えば `UnexpectedPageException` にします（レースごとに読むソースはそのレースを `missing_races` に回し、全レースがそうなら例外にします）。全項目が `null` の配列を返す経路はありません。
- **URL の移動や廃止は 4xx になり、ライブラリの中では非開催と区別できません**。これを検知するのは smoke（後述）で、開催していたと分かっている場を叩いて、`null` や空の結果なら失敗にします。

## ⚠️ Notes

- 利用時は、各場の公式サイトの利用規約を遵守してください。
- **大村**は、開催中の節の外の日付を要求すると、その日付ではなく最新日のページを返します。ページが名乗る日付で弾くため、このライブラリは節の外では `null` を返します。
- **唐津の直前コメント**のマークアップは、2026-10-18 に実ページで確認しています（`<p class='cComment u-accent'>` で、末尾に「（HH：MM現在）」の時刻が付きます）。
- **住之江**は、場の公式サイトに選手コメントが無く、公式サイトのお知らせが案内する「関西スポーツ新聞5社 選手コメント」を読みます。対象の節だけの企画なので、それ以外の開催日は `null` になります。当日分は朝 7 時の時点ではまだ空でした（2026-12-29）。
- **宮島**は予想紙の PDF から、文字の座標で列を切り分けて読みます。列の位置が変わると `UnexpectedPageException` になります。PDF の解析に、メモリを 70MB ほど使います。
- Windows の PHP で `certificate verify failed` になるときは、php.ini の `openssl.cafile` と `curl.cainfo` に CA 証明書のファイルを設定してください（浜名湖と三国で確認。サイトの証明書は正しく、PHP が参照するルート証明書が足りないために起きます）。
- スクレイピング対象のサイトの構造が変更された場合、正しくデータを取得できなくなる可能性があります。通常のテストは固定した fixture を読むため、その検知は smoke が担います。
- smoke（`vendor/bin/phpunit --testsuite=Smoke`）は、各ソースが保持しているはずの日を実際に叩く唯一のテストで、GitHub Actions で毎朝 09:30 JST に回します。GitHub のホステッドランナーは日本国外の IP のため、場のサイトに遮断されることがあります。その場合は smoke を手動実行（`workflow_dispatch` のみ）に切り替えます。住之江だけは、開催日でも対象外の節なら `null` が正しいので、`null` を失敗とみなしません。
- ライブラリはキャッシュを持ちません。蓄積や再利用が要る場合は、利用側で保存してください。
- 0.x の間は、返り値の形が変わる変更をマイナーバージョンで行い、この欄に記載します。
  - 0.3.0: 浜名湖・蒲郡・常滑・津・三国・住之江・尼崎・鳴門・児島・宮島・徳山・下関・福岡に対応しました（依存に `smalot/pdfparser` を追加）。返り値の形は変わりません。若松は、出走表が出ていてもまだ誰のコメントも無いレースを、`comments` が空の選手としてではなく `missing_races` で返し、コメントがあるのに日付が見つからないページを `null` ではなく例外にするようになりました。curl の CA 設定が無い Windows で、大村・芦屋・若松などの取得が時間切れになる不具合を直しました（`Connection: keep-alive` を送るのをやめました）。
  - 0.2.0: 返り値に `missing_races` を追加しました（大村・唐津・芦屋では常に `null`）。若松に対応しました。

## 📄 License

BVP Scraper Stadiums は [MIT license](LICENSE) の下で公開されています。
