<?php

declare(strict_types=1);

namespace App\Resources\v1;

class PostResource
{
    public static function item(array $data): array
    {
        return [
            'id' => (int) ($data['id'] ?? 0),
            'type' => $data['post_type'] ?? '',
            'title' => $data['post_title'] ?? '',
            'slug' => $data['post_slug'] ?? '',
            'content' => $data['post_content'] ?? '',
            'status' => $data['post_status'] ?? 'draft',
            'thumbnail' => $data['thumbnail'] ?? '',
            'author' => (int) ($data['post_author'] ?? 0),
            'author_name' => $data['created_by_name'] ?? 'Unknown',
            'created_at' => $data['created_at'] ?? null,
            'updated_at' => $data['updated_at'] ?? null,
            'categories' => $data['categories'] ?? []
        ];
    }

    public static function collection(array $items): array
    {
        return array_map(fn ($item) => self::item($item), $items);
    }
}
