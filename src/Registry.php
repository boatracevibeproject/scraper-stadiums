<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums;

use BVP\Scraper\Stadiums\Sources\RacerComments\AmagasakiSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\AshiyaSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\FukuokaSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\GamagoriSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\HamanakoSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\KaratsuSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\KojimaSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\MikuniSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\MiyajimaSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\NarutoSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\OmuraSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\ShimonosekiSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\SuminoeSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\TokonameSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\TokuyamaSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\TsuSource;
use BVP\Scraper\Stadiums\Sources\RacerComments\WakamatsuSource;
use InvalidArgumentException;

/**
 * @author shimomo
 */
final class Registry
{
    /**
     * @var list<SourceDescriptor>
     */
    private array $descriptors = [];

    /**
     * @return self
     */
    public static function default(): self
    {
        $registry = new self();
        $registry->register(OmuraSource::descriptor());
        $registry->register(KaratsuSource::descriptor());
        $registry->register(AshiyaSource::descriptor());
        $registry->register(WakamatsuSource::descriptor());
        $registry->register(HamanakoSource::descriptor());
        $registry->register(GamagoriSource::descriptor());
        $registry->register(TokonameSource::descriptor());
        $registry->register(TsuSource::descriptor());
        $registry->register(MikuniSource::descriptor());
        $registry->register(SuminoeSource::descriptor());
        $registry->register(AmagasakiSource::descriptor());
        $registry->register(NarutoSource::descriptor());
        $registry->register(KojimaSource::descriptor());
        $registry->register(MiyajimaSource::descriptor());
        $registry->register(TokuyamaSource::descriptor());
        $registry->register(ShimonosekiSource::descriptor());
        $registry->register(FukuokaSource::descriptor());

        return $registry;
    }

    /**
     * @param SourceDescriptor $descriptor
     * @return void
     *
     * @throws InvalidArgumentException
     */
    public function register(SourceDescriptor $descriptor): void
    {
        if ($this->find($descriptor->kind, $descriptor->key) !== null) {
            throw new InvalidArgumentException(
                sprintf('Source "%s" is already registered for kind "%s".', $descriptor->key, $descriptor->kind->value)
            );
        }

        $this->descriptors[] = $descriptor;
    }

    /**
     * @param Kind  $kind
     * @param ?int  $stadiumNumber
     * @return list<SourceDescriptor>
     */
    public function sourcesFor(Kind $kind, ?int $stadiumNumber = null): array
    {
        return array_values(array_filter(
            $this->descriptors,
            static fn(SourceDescriptor $d): bool => $d->kind === $kind
                && ($stadiumNumber === null || $d->serves($stadiumNumber)),
        ));
    }

    /**
     * @param Kind   $kind
     * @param string $key
     * @return ?SourceDescriptor
     */
    public function find(Kind $kind, string $key): ?SourceDescriptor
    {
        foreach ($this->descriptors as $descriptor) {
            if ($descriptor->kind === $kind && $descriptor->key === $key) {
                return $descriptor;
            }
        }

        return null;
    }
}
