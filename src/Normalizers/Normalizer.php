<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Normalizers;

/**
 * @author shimomo
 */
final class Normalizer
{
    private const WHITESPACE = '[ \t\x{3000}\x{00A0}]';

    public static function text(?string $value): ?string
    {
        if ($value === null) {
            return null;
        }

        $collapsed = preg_replace('/' . self::WHITESPACE . '+/u', ' ', $value) ?? '';
        $trimmed = preg_replace('/^' . self::WHITESPACE . '+|' . self::WHITESPACE . '+$/u', '', $collapsed) ?? '';

        return $trimmed === '' ? null : $trimmed;
    }

    public static function multiline(string $html): string
    {
        $value = str_replace(["\r\n", "\r", "\n"], ' ', $html);
        $value = preg_replace('/<br\s*\/?>/iu', "\n", $value) ?? '';
        $value = strip_tags($value);
        $value = html_entity_decode($value, ENT_QUOTES | ENT_HTML5, 'UTF-8');

        $lines = array_map(
            static fn(string $line): string => self::text($line) ?? '',
            explode("\n", $value),
        );

        $value = implode("\n", $lines);
        $value = preg_replace('/\n{3,}/u', "\n\n", $value) ?? '';

        return preg_replace('/^(?:\n|' . self::WHITESPACE . ')+|(?:\n|' . self::WHITESPACE . ')+$/u', '', $value) ?? '';
    }

    public static function name(?string $value): ?string
    {
        if ($value === null) {
            return null;
        }

        $spaced = preg_replace('/[\x{3000}\x{00A0}\t\r\n]/u', ' ', $value) ?? '';
        $trimmed = trim($spaced, ' ');

        if ($trimmed === '') {
            return null;
        }

        $longest = null;
        if (preg_match_all('/ {2,}/u', $trimmed, $matches, PREG_OFFSET_CAPTURE) > 0) {
            foreach ($matches[0] as [$run, $offset]) {
                if ($longest === null || strlen($run) > strlen($longest[0])) {
                    $longest = [$run, $offset];
                }
            }
        }

        if ($longest !== null) {
            $family = substr($trimmed, 0, $longest[1]);
            $given = substr($trimmed, $longest[1] + strlen($longest[0]));
        } elseif (substr_count($trimmed, ' ') === 1) {
            $position = (int) strpos($trimmed, ' ');
            $family = substr($trimmed, 0, $position);
            $given = substr($trimmed, $position + 1);
        } else {
            return $trimmed;
        }

        return str_replace(' ', '', $family) . ' ' . str_replace(' ', '', $given);
    }

    public static function number(?string $value): ?int
    {
        $text = self::text($value);
        $text = $text === null ? null : mb_convert_kana($text, 'n', 'UTF-8');

        return $text !== null && preg_match('/^[0-9]{4}$/u', $text) === 1 ? (int) $text : null;
    }

    public static function rankNumber(?string $value): ?int
    {
        $text = self::text($value);
        if ($text === null) {
            return null;
        }

        return match (strtoupper(mb_convert_kana($text, 'a', 'UTF-8'))) {
            'A1' => 1,
            'A2' => 2,
            'B1' => 3,
            'B2' => 4,
            default => null,
        };
    }

    public static function time(?string $value): ?string
    {
        if ($value === null) {
            return null;
        }

        $normalized = str_replace('：', ':', mb_convert_kana($value, 'n', 'UTF-8'));
        if (preg_match('/([0-9]{1,2}):([0-9]{2})/u', $normalized, $matches) !== 1) {
            return null;
        }

        return sprintf('%02d:%s', (int) $matches[1], $matches[2]);
    }
}
