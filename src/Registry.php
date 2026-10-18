<?php

declare(strict_types=1);

namespace BVP\Scraper\Stadiums;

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
