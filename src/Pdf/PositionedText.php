<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums\Pdf;

use BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException;
use Smalot\PdfParser\Config;
use Smalot\PdfParser\Page;
use Smalot\PdfParser\Parser;
use Throwable;

/**
 * Reads the texts of a PDF together with where they are placed.
 *
 * The library has getDataTm() for this, but on a page that draws a template it
 * pairs each text with the place of another one: the texts of the template are
 * counted while its places are not. So the drawing commands are followed here.
 * Only the ones that place a text by an offset are supported, which is what
 * TCPDF writes.
 *
 * @psalm-type Item = array{x: float, y: float, text: string}
 *
 * @author shimomo
 */
final class PositionedText
{
    /**
     * @param string $content
     * @param string $url
     * @return list<list<Item>> The texts of each page in drawing order. y grows upwards.
     * @throws \BVP\Scraper\Stadiums\Exceptions\UnexpectedPageException
     */
    public static function read(string $content, string $url): array
    {
        if (!str_starts_with($content, '%PDF-')) {
            throw new UnexpectedPageException('The response is not a PDF: ' . $url);
        }

        $config = new Config();
        $config->setRetainImageContent(false);

        try {
            $pages = [];

            foreach ((new Parser([], $config))->parseContent($content)->getPages() as $page) {
                $pages[] = self::items($page);
            }

            return $pages;
        } catch (Throwable $exception) {
            throw new UnexpectedPageException(
                'The PDF could not be read: ' . $url . ': ' . $exception->getMessage(),
                0,
                $exception,
            );
        }
    }

    /**
     * @param \Smalot\PdfParser\Page $page
     * @return list<Item>
     */
    private static function items(Page $page): array
    {
        $items = [];
        $font = null;
        $x = 0.0;
        $y = 0.0;

        /** @var array{o: string, c: mixed} $command */
        foreach ($page->extractRawData() as $command) {
            /** @var mixed $operand */
            $operand = $command['c'];

            if ($command['o'] === 'BT') {
                $x = 0.0;
                $y = 0.0;
            } elseif ($command['o'] === 'Td' && is_string($operand)) {
                $offsets = explode(' ', trim($operand));
                $x += (float) $offsets[0];
                $y += (float) ($offsets[1] ?? 0);
            } elseif ($command['o'] === 'Tf' && is_string($operand)) {
                $font = $page->getFont(explode(' ', trim($operand))[0]);
            } elseif ($command['o'] === 'TJ' && is_array($operand) && $font !== null) {
                /** @var string $text */
                $text = $font->decodeText($operand);
                $items[] = ['x' => $x, 'y' => $y, 'text' => $text];
            }
        }

        return $items;
    }
}
