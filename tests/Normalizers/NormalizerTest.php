<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\Normalizers;

use BVP\Scraper\Stadiums\Normalizers\Normalizer;
use PHPUnit\Framework\TestCase;

/**
 * @author shimomo
 */
final class NormalizerTest extends TestCase
{
    public function testNameNormalizesEveryPaddingStyle(): void
    {
        $this->assertSame('石川 真二', Normalizer::name('石 川  真 二'));
        $this->assertSame('桑原 啓', Normalizer::name('桑 原    啓'));
        $this->assertSame('松井 繁', Normalizer::name('松井　　　繁'));
        $this->assertSame('角 ひとみ', Normalizer::name('角　　ひとみ'));
        $this->assertSame('森 竜也', Normalizer::name('森　　　竜也'));
        $this->assertSame('マイケル田代', Normalizer::name('マイケル田代'));
        $this->assertSame('石川 真二', Normalizer::name("\n\t\t石 川  真 二\n\t"));
        $this->assertNull(Normalizer::name(' '));
    }

    public function testMultilineKeepsParagraphBreaksAndDropsTags(): void
    {
        $html = "操縦性がいいですね。&nbsp;\n<br />\n<font color=\"red\">「試運転では同じ。」 [19:12]</font>";
        $this->assertSame("操縦性がいいですね。\n「試運転では同じ。」 [19:12]", Normalizer::multiline($html));
    }

    public function testMultilineCollapsesThreeOrMoreBreaksIntoTwo(): void
    {
        $this->assertSame("a\n\nb", Normalizer::multiline('<p>a</p><br><br><br><br>b'));
    }

    public function testTextCollapsesWhitespaceAndReturnsNullWhenEmpty(): void
    {
        $this->assertSame('foo bar', Normalizer::text("　foo\u{00A0}bar　"));
        $this->assertNull(Normalizer::text("　\u{00A0} "));
        $this->assertNull(Normalizer::text(null));
    }

    public function testTimeAndRankAndNumber(): void
    {
        $this->assertSame('19:12', Normalizer::time('[19:12]'));
        $this->assertSame('09:05', Normalizer::time('9:05現在'));
        $this->assertNull(Normalizer::time('なし'));
        $this->assertSame(1, Normalizer::rankNumber('A1'));
        $this->assertSame(4, Normalizer::rankNumber('Ｂ２'));
        $this->assertNull(Normalizer::rankNumber('X'));
        $this->assertSame(3415, Normalizer::number('3415'));
        $this->assertNull(Normalizer::number('341'));
    }

    public function testNumberAndTimeAcceptFullWidthDigits(): void
    {
        $this->assertSame(3415, Normalizer::number('３４１５'));
        $this->assertNull(Normalizer::number('abcd'));
        $this->assertSame('19:12', Normalizer::time('１９:１２'));
        $this->assertSame('19:12', Normalizer::time('１９：１２'));
    }
}
