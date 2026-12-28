<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\Smoke;

use BVP\Scraper\Scraper as BaseScraper;
use BVP\Scraper\Stadiums\Kind;
use BVP\Scraper\Stadiums\Registry;
use BVP\Scraper\Stadiums\Scraper;
use Carbon\CarbonImmutable;
use PHPUnit\Framework\TestCase;
use Throwable;

/**
 * 各場の公式サイトを実際に叩く唯一のテスト。
 *
 * ほかのテストは tests/fixtures の固定バイトを読むだけなので、解析が退行して
 * いないことは分かっても、サイトの側が動いたことには気づけない。テンプレート
 * 変更や URL の移動のあとで、黙って null や空の結果を返し続ける取りこぼしを
 * 検知するのがこのテストの役目で、既定のテストスイートには含めず、
 * `--testsuite=Smoke` で毎朝 09:30 JST にだけ実行する。
 *
 * 見るのは「そのソースが保持しているはずの日」である。記述子ごとに、昨日と今日
 * のうち、保持が肯定されている日（`covers()` が `true`）か、当日（保持が不明
 * でも当日扱い）だけを順に見て、bvp/scraper（require-dev）の
 * scrapeStadium() でその日に開催していた対応場を選ぶ。推測で場を選ばないのは、
 * 非開催と URL 移動を区別するためである。開催していたと分かっている場で 4xx
 * や空の結果が返ったら、それが URL 移動・テンプレート変更の検知口なので失敗に
 * する。逆に、候補日にどの対応場も開催していないソースは失敗ではなく、確認でき
 * なかったものとして扱う（全ソースがそうなら Incomplete）。住之江は一部の節だけが
 * 対象の企画を読むので、開催していても null が正しいことがある。このソースの null
 * だけは失敗にせず、確認できなかったものに数える。
 *
 * @author shimomo
 */
final class LiveSiteSmokeTest extends TestCase
{
    private const array SOME_MEETINGS_ONLY = ['suminoe'];

    /**
     * @psalm-return void
     *
     * @return void
     */
    public function testEachSourceStillReadsADayItShouldCover(): void
    {
        $today = CarbonImmutable::today('Asia/Tokyo');
        $candidates = [$today->subDay(), $today];

        // 開催場の一覧は日付ごとに1回だけ取る。ホストのスロットルを共有するため、
        // Scraper も全ソースで1つを使い回す。
        $open = [];
        $baseScraper = new BaseScraper();
        $scraper = new Scraper();

        $skipped = [];
        $failures = [];
        $checked = 0;

        foreach (Registry::default()->sourcesFor(Kind::RacerComments) as $descriptor) {
            $target = null;

            foreach ($candidates as $date) {
                if ($descriptor->archive->covers($date, $today) !== true && !$date->isSameDay($today)) {
                    continue;
                }

                $key = $date->format('Y-m-d');
                $open[$key] ??= $baseScraper->scrapeStadium($date);

                foreach ($descriptor->stadiumNumbers as $stadiumNumber) {
                    if (array_key_exists($stadiumNumber, $open[$key])) {
                        $target = [$date, $stadiumNumber];
                        break 2;
                    }
                }
            }

            if ($target === null) {
                $skipped[] = sprintf('%s: skipped (no open stadium on candidate dates)', $descriptor->key);
                continue;
            }

            [$date, $stadiumNumber] = $target;
            $checked++;

            try {
                $result = $scraper->scrapeRacerComments($date, $stadiumNumber, source: $descriptor->key);
            } catch (Throwable $throwable) {
                $failures[] = sprintf(
                    '%s: %s stadium %d: %s: %s',
                    $descriptor->key,
                    $date->format('Y-m-d'),
                    $stadiumNumber,
                    $throwable::class,
                    $throwable->getMessage(),
                );
                continue;
            }

            if ($result === null && in_array($descriptor->key, self::SOME_MEETINGS_ONLY, true)) {
                $checked--;
                $skipped[] = sprintf('%s: skipped (null, the meeting may not be covered)', $descriptor->key);
            } elseif ($result === null) {
                $failures[] = sprintf(
                    '%s: %s stadium %d: returned null on a day the stadium was open',
                    $descriptor->key,
                    $date->format('Y-m-d'),
                    $stadiumNumber,
                );
            } elseif (count($result['racers']) === 0) {
                $failures[] = sprintf(
                    '%s: %s stadium %d: no racers in the page',
                    $descriptor->key,
                    $date->format('Y-m-d'),
                    $stadiumNumber,
                );
            }
        }

        if ($checked === 0) {
            $this->markTestIncomplete(implode("\n", $skipped));
        }

        $this->assertSame([], $failures, implode("\n", [...$failures, ...$skipped]));
    }
}
