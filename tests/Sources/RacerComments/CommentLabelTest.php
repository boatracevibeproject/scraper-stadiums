<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Tests\Sources\RacerComments;

use BVP\Scraper\Stadiums\Sources\RacerComments\CommentLabel;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

/**
 * @author shimomo
 */
final class CommentLabelTest extends TestCase
{
    /**
     * @return array<string, array{string, ?string, ?string}>
     */
    public static function notes(): array
    {
        return [
            'after a race' => ['（１レース後）足は普通。', '（１レース後）', 'after_race'],
            'after a race, two digits' => ['（10レース後）足は普通。', '（10レース後）', 'after_race'],
            'after the first run' => ['（１走後）足は普通。', '（１走後）', 'after_race'],
            'after the practice before the first run' => ['（１走目特訓後）足は普通。', '直前', 'same_day'],
            'after the practice' => ['（特訓後）足は普通。', '直前', 'same_day'],
            'by the reporter' => ['（記者の目）足は普通。', '（記者の目）', null],
            'by the reporter, as an impression' => ['（気配）足は普通。', '（気配）', null],
            'a note in the middle of the words' => ['足は普通。（１レース後）', '直前', 'same_day'],
            'no note' => ['足は普通。', '直前', 'same_day'],
        ];
    }

    /**
     * @param string $text
     * @param ?string $labelSource
     * @param ?string $label
     */
    #[DataProvider('notes')]
    public function testLetsTheNoteCorrectTheLabel(string $text, ?string $labelSource, ?string $label): void
    {
        $this->assertSame(
            ['label_source' => $labelSource, 'label' => $label, 'text' => $text, 'time_source' => null, 'time' => null],
            CommentLabel::comment('直前', 'same_day', $text),
        );
    }
}
