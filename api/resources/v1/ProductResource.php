<?php

declare(strict_types=1);

namespace App\Resources\v1;

class ProductResource
{
    public static function item(array $data, array $kwardaPrices = [], array $tags = []): array
    {
        $description = $data['description'] ?? '';
        $thumbnail = $data['thumbnail'] ?? $data['image'] ?? '';

        return [
            'id' => (int) ($data['id'] ?? 0),
            'type' => $data['type'] ?? '',
            'name' => $data['name'] ?? '',
            'slug' => $data['slug'] ?? '',
            'sku' => $data['sku'] ?? '',
            'description' => $description,
            'summary' => self::makeSummary($description),
            'heroImage' => $thumbnail,
            'image' => $thumbnail,
            'thumbnail' => $thumbnail,
            'basePrice' => self::toFloat($data['harga_kga'] ?? 0),
            'price' => self::toFloat($data['harga_kga'] ?? $data['harga_mitra'] ?? 0),
            'mitraPrice' => self::toFloat($data['harga_mitra'] ?? 0),
            'kwardaPrices' => array_values($kwardaPrices),
            'status' => $data['status'] ?? '',
            'stockStatus' => self::resolveStockStatus($data),
            'tags' => array_values($tags),
            'createdAt' => $data['created_at'] ?? null,
            'updatedAt' => $data['updated_at'] ?? null,
        ];
    }

    private static function makeSummary(string $value, int $length = 110): string
    {
        $plain = trim(strip_tags($value));
        if ($plain === '') {
            return '';
        }
        if (mb_strlen($plain) <= $length) {
            return $plain;
        }
        return trim(mb_substr($plain, 0, $length)) . '…';
    }

    private static function toFloat($value): float
    {
        $numeric = (float) $value;
        if (!is_finite($numeric)) {
            return 0.0;
        }
        return $numeric;
    }

    private static function resolveStockStatus(array $data): ?string
    {
        $status = strtolower(trim($data['status'] ?? ''));
        $stok = (int) ($data['stok'] ?? 0);
        if ($status !== 'publish') {
            return 'Tidak tersedia';
        }
        if ($stok > 0) {
            return 'Tersedia';
        }
        return 'Stok kosong';
    }
}
