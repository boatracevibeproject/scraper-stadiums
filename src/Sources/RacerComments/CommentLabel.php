<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Sources\RacerComments;

/**
 * Builds a comment entry, letting a note at the head of the text correct the label.
 *
 * Several sites print a note such as （１レース後） or （記者の目） before the words
 * themselves. The first makes the comment hindsight on a race of the same day,
 * the second says that the words are not the racer's own.
 *
 * @psalm-import-type RacerComment from \BVP\Scraper\Stadiums\Contracts\RacerCommentSource
 *
 * @author shimomo
 */
final class CommentLabel
{
    private const string AFTER_RACE = '/^（[0-9０-９]+(?:レース|走目?|[RＲ])後）/u';

    private const string NOT_THE_RACER = '/^（(?:記者の目|気配)）/u';

    /**
     * @param ?string $labelSource
     * @param ?string $label
     * @param string $text
     * @return RacerComment
     */
    public static function comment(?string $labelSource, ?string $label, string $text): array
    {
        if (preg_match(self::AFTER_RACE, $text, $matches) === 1) {
            $labelSource = $matches[0];
            $label = 'after_race';
        } elseif (preg_match(self::NOT_THE_RACER, $text, $matches) === 1) {
            $labelSource = $matches[0];
            $label = null;
        }

        return [
            'label_source' => $labelSource,
            'label' => $label,
            'text' => $text,
            'time_source' => null,
            'time' => null,
        ];
    }
}
