<?php

declare(strict_types=1);

namespace App\Resources\v1;

class MediaResource
{
    public static function item(array $data): array
    {
        $mime = $data['mime_type'] ?? '';
        $size = isset($data['file_size']) ? (int) $data['file_size'] : 0;
        $isImage = str_starts_with($mime, 'image/');

        return [
            'id' => (int) ($data['id'] ?? 0),
            'name' => $data['file_name'] ?? '',
            'url' => $data['file_path'] ?? '',
            'preview_url' => $isImage ? ($data['file_path'] ?? '') : null,
            'mime_type' => $mime,
            'kind' => $isImage ? 'image' : 'document',
            'size' => $size,
            'size_label' => self::formatBytes($size),
            'uploaded_by' => isset($data['uploaded_by']) ? (int) $data['uploaded_by'] : null,
            'created_at' => $data['created_at'] ?? null,
        ];
    }

    public static function collection(array $items): array
    {
        return array_map(fn ($item) => self::item($item), $items);
    }

    private static function formatBytes(int $bytes, int $precision = 2): string
    {
        if ($bytes <= 0) {
            return '0 B';
        }

        $units = ['B', 'KB', 'MB', 'GB', 'TB'];
        $power = max(0, min(count($units) - 1, (int) floor(log($bytes, 1024))));
        $value = $bytes / pow(1024, $power);

        return round($value, $precision) . ' ' . ($units[$power] ?? 'B');
    }
}
