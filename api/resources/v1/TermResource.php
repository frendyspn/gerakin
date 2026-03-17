<?php

declare(strict_types=1);

namespace App\Resources\v1;

class TermResource
{
    public static function item(array $data): array
    {
        return [
            'id' => (int) ($data['taxonomy_id'] ?? $data['id'] ?? 0),
            'term_id' => (int) ($data['term_id'] ?? 0),
            'taxonomy' => $data['taxonomy'] ?? '',
            'name' => $data['name'] ?? '',
            'slug' => $data['slug'] ?? '',
            'description' => $data['description'] ?? '',
            'parent' => isset($data['parent']) ? (int) $data['parent'] : 0,
            'count' => isset($data['count']) ? (int) $data['count'] : 0,
            'thumbnail' => $data['thumbnail'] ?? ''
        ];
    }

    public static function collection(array $items): array
    {
        return array_map(fn ($item) => self::item($item), $items);
    }
}
