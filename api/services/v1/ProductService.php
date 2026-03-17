<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\ProductKwardaRepository;
use App\Repositories\v1\ProductMetaRepository;
use App\Repositories\v1\ProductRepository;
use App\Repositories\v1\TermRepository;

class ProductService
{
    private ProductRepository $repository;
    private ProductMetaRepository $metaRepository;
    private ProductKwardaRepository $kwardaRepository;
    private TermRepository $termRepository;
    private const ALLOWED_TYPES = ['anggota', 'mitra', 'umum'];
    private const VARIATIONS_META_KEY = 'product_variations';

    public function __construct()
    {
        $this->repository = new ProductRepository();
        $this->metaRepository = new ProductMetaRepository();
        $this->kwardaRepository = new ProductKwardaRepository();
        $this->termRepository = new TermRepository();
    }

    public function list(array $query): array
    {
        $type = $this->normalizeType($query['type'] ?? '');
        $result = $this->repository->paginate([
            'type' => $type,
            'search' => $query['search'] ?? '',
            'page' => (int) ($query['page'] ?? 1),
            'per_page' => (int) ($query['per_page'] ?? 15),
            'status' => $query['status'] ?? ''
        ]);

        $items = $result['items'] ?? [];
        $kwardaPrices = [];
        if ($type === 'anggota' && $items) {
            $productIds = array_values(array_filter(array_map(
                fn ($item) => (int) ($item['id'] ?? 0),
                $items
            ), fn ($id) => $id > 0));
            if ($productIds) {
                $kwardaPrices = $this->fetchKwardaPricesForProducts($productIds);
            }
        }

        $productIds = $this->collectProductIds($items);
        $categoryMap = $this->termRepository->findProductTaxonomyIdsByProductIds($productIds);

        $variationMap = $this->fetchVariationsForProducts($productIds);

        return [
            'items' => $this->mapItems($items, $kwardaPrices, $categoryMap, $variationMap),
            'meta' => [
                'page' => $result['page'],
                'per_page' => $result['per_page'],
                'total' => $result['total'],
                'total_pages' => max(1, (int) ceil($result['total'] / max(1, $result['per_page'])))
            ]
        ];
    }

    public function detail(int $id): array
    {
        $product = $this->repository->find($id);
        if (!$product) {
            Response::error('Produk tidak ditemukan', 404);
        }

        $meta = $this->metaRepository->all($id);
        $categoryMap = $this->termRepository->findProductTaxonomyIdsByProductIds([$id]);
        $productCategories = $categoryMap[$id] ?? $this->parseCategories($meta['product_categories'] ?? '[]');
        $product['categories'] = $productCategories;

        $kwardaPrices = [];
        if (($product['type'] ?? '') === 'anggota') {
            $productId = (int) ($product['id'] ?? 0);
            if ($productId > 0) {
                $rows = $this->fetchKwardaPricesForProducts([$productId]);
                $kwardaPrices = $rows[$productId] ?? [];
            }
        }

        $variations = $this->parseVariationsMeta($meta[self::VARIATIONS_META_KEY] ?? null);

        return $this->mapItem($product, $kwardaPrices, $productCategories, $variations);
    }

    public function create(array $payload, array $user): array
    {
        $type = $this->normalizeType($payload['type'] ?? '');
        $createdBy = isset($user['id']) ? (int) $user['id'] : null;
        $data = $this->buildPayload($payload, $type, $createdBy);
        $record = $this->repository->create($data);
        $this->syncCategories((int) $record['id'], $payload['categories'] ?? []);
        $this->syncVariations((int) $record['id'], $payload['variations'] ?? null);
        return $this->detail((int) $record['id']);
    }

    public function update(int $id, array $payload): array
    {
        $product = $this->repository->find($id);
        if (!$product) {
            Response::error('Produk tidak ditemukan', 404);
        }

        $type = $this->normalizeType($payload['type'] ?? $product['type'] ?? '');
        $createdBy = isset($product['created_by']) ? (int) $product['created_by'] : null;
        $data = $this->buildPayload($payload, $type, $createdBy, $id);
        $record = $this->repository->update($id, $data);
        $this->syncCategories($id, $payload['categories'] ?? []);
        $this->syncVariations($id, $payload['variations'] ?? null);
        return $this->detail($id);
    }

    public function delete(int $id): void
    {
        $this->repository->delete($id);
    }

    private function mapItems(array $items, array $kwardaPrices = [], array $categories = [], array $variationMap = []): array
    {
        return array_map(
            fn ($item) => $this->mapItem(
                $item,
                $kwardaPrices[(int) ($item['id'] ?? 0)] ?? [],
                $categories[(int) ($item['id'] ?? 0)] ?? [],
                $variationMap[(int) ($item['id'] ?? 0)] ?? null
            ),
            $items
        );
    }

    private function mapItem(array $item, array $kwardaPrices = [], array $categories = [], ?array $variations = null): array
    {
        $variationPayload = $variations ?? ['attributes' => [], 'variants' => []];

        return [
            'id' => (int) ($item['id'] ?? 0),
            'type' => $item['type'] ?? '',
            'name' => $item['name'] ?? '',
            'slug' => $item['slug'] ?? '',
            'sku' => $item['sku'] ?? '',
            'description' => $item['description'] ?? '',
            'thumbnail' => $item['thumbnail'] ?? '',
            'harga_mitra' => $item['harga_mitra'] ?? 0,
            'harga_kga' => $item['harga_kga'] ?? 0,
            'stok' => $item['stok'] ?? 0,
            'status' => $item['status'] ?? 'draft',
            'created_by' => (int) ($item['created_by'] ?? 0),
            'created_by_name' => $item['created_by_name'] ?? 'Unknown',
            'created_at' => $item['created_at'] ?? null,
            'updated_at' => $item['updated_at'] ?? null,
            'categories' => array_values($categories),
            'kwardaPrices' => array_values($kwardaPrices),
            'variations' => $variationPayload,
            'has_variations' => !empty($variationPayload['variants']),
            'variation_count' => count($variationPayload['variants'] ?? [])
        ];
    }

    private function buildPayload(array $payload, string $type, ?int $createdBy = null, ?int $excludeId = null): array
    {
        $name = trim((string) ($payload['name'] ?? ''));
        if ($name === '') {
            Response::error('Nama produk wajib diisi', 422);
        }

        $slugInput = trim((string) ($payload['slug'] ?? ''));
        $slug = $slugInput !== '' ? $slugInput : $name;
        $slug = $this->generateSlug($slug, $excludeId);

        return [
            'type' => $type,
            'name' => $name,
            'slug' => $slug,
            'sku' => trim((string) ($payload['sku'] ?? '')),
            'description' => $payload['description'] ?? '',
            'thumbnail' => trim((string) ($payload['thumbnail'] ?? '')),
            'harga_mitra' => isset($payload['harga_mitra']) ? (float) $payload['harga_mitra'] : 0,
            'harga_kga' => isset($payload['harga_kga']) ? (float) $payload['harga_kga'] : 0,
            'stok' => isset($payload['stok']) ? (int) $payload['stok'] : 0,
            'status' => $payload['status'] ?? 'draft',
            'created_by' => $createdBy,
            'created_at' => $payload['created_at'] ?? date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s')
        ];
    }

    private function syncCategories(int $productId, array $categories): void
    {
        $clean = $this->normalizeCategoryIds($categories);
        $this->termRepository->syncProductRelationships($productId, $clean);
    }

    private function syncVariations(int $productId, $payload): void
    {
        $normalized = $this->normalizeVariations($payload);
        $this->metaRepository->set($productId, self::VARIATIONS_META_KEY, json_encode($normalized));
    }

    private function normalizeVariations($payload): array
    {
        if (!is_array($payload)) {
            return ['attributes' => [], 'variants' => []];
        }

        $attributesRaw = is_array($payload['attributes'] ?? null) ? $payload['attributes'] : [];
        $variantsRaw = is_array($payload['variants'] ?? null) ? $payload['variants'] : [];

        $attributes = [];
        foreach ($attributesRaw as $attribute) {
            if (!is_array($attribute)) {
                continue;
            }

            $name = trim((string) ($attribute['name'] ?? ''));
            if ($name === '') {
                continue;
            }

            $optionsRaw = is_array($attribute['options'] ?? null) ? $attribute['options'] : [];
            $options = [];
            foreach ($optionsRaw as $option) {
                $normalizedOption = $this->normalizeVariationOption($option);
                if ($normalizedOption === null) {
                    continue;
                }

                $options[$normalizedOption['value']] = $normalizedOption;
            }

            if (!$options) {
                continue;
            }

            $attributes[] = [
                'name' => $name,
                'options' => array_values($options)
            ];
        }

        $optionPriceMap = $this->buildVariationOptionPriceMap($attributes);
        $useAttributePricing = $this->hasVariationOptionPricing($attributes);

        $variants = [];
        foreach ($variantsRaw as $variant) {
            if (!is_array($variant)) {
                continue;
            }

            $combinationRaw = is_array($variant['combination'] ?? null) ? $variant['combination'] : [];
            $combination = [];
            foreach ($combinationRaw as $key => $value) {
                $combKey = trim((string) $key);
                $combValue = trim((string) $value);
                if ($combKey === '' || $combValue === '') {
                    continue;
                }
                $combination[$combKey] = $combValue;
            }

            if (!$combination) {
                continue;
            }

            $price = (float) ($variant['price'] ?? 0);
            if ($price < 0) {
                $price = 0;
            }

            if ($useAttributePricing) {
                $price = $this->calculateVariationCombinationPrice($combination, $optionPriceMap);
            }

            $variants[] = [
                'combination' => $combination,
                'price' => $price,
                'sku' => trim((string) ($variant['sku'] ?? '')),
                'stock' => max(0, (int) ($variant['stock'] ?? 0))
            ];
        }

        return [
            'attributes' => $attributes,
            'variants' => $variants
        ];
    }

    private function normalizeVariationOption($option): ?array
    {
        if (is_string($option) || is_numeric($option)) {
            $value = trim((string) $option);
            if ($value === '') {
                return null;
            }

            return [
                'value' => $value,
                'price_adjustment' => 0.0,
            ];
        }

        if (!is_array($option)) {
            return null;
        }

        $rawValue = $option['value'] ?? $option['label'] ?? null;
        $value = trim((string) $rawValue);
        if ($value === '') {
            return null;
        }

        $price = (float) ($option['price_adjustment'] ?? $option['priceAdjustment'] ?? $option['price'] ?? 0);

        return [
            'value' => $value,
            'price_adjustment' => $price,
        ];
    }

    private function buildVariationOptionPriceMap(array $attributes): array
    {
        $map = [];

        foreach ($attributes as $attribute) {
            $attributeName = trim((string) ($attribute['name'] ?? ''));
            if ($attributeName === '') {
                continue;
            }

            $map[$attributeName] = [];
            $options = is_array($attribute['options'] ?? null) ? $attribute['options'] : [];
            foreach ($options as $option) {
                if (!is_array($option)) {
                    continue;
                }

                $value = trim((string) ($option['value'] ?? ''));
                if ($value === '') {
                    continue;
                }

                $map[$attributeName][$value] = (float) ($option['price_adjustment'] ?? 0);
            }
        }

        return $map;
    }

    private function hasVariationOptionPricing(array $attributes): bool
    {
        foreach ($attributes as $attribute) {
            $options = is_array($attribute['options'] ?? null) ? $attribute['options'] : [];
            foreach ($options as $option) {
                if (!is_array($option)) {
                    continue;
                }

                if ((float) ($option['price_adjustment'] ?? 0) !== 0.0) {
                    return true;
                }
            }
        }

        return false;
    }

    private function calculateVariationCombinationPrice(array $combination, array $optionPriceMap): float
    {
        $total = 0.0;

        foreach ($combination as $attributeName => $optionValue) {
            $attributeKey = trim((string) $attributeName);
            $optionKey = trim((string) $optionValue);
            if ($attributeKey === '' || $optionKey === '') {
                continue;
            }

            $total += (float) ($optionPriceMap[$attributeKey][$optionKey] ?? 0);
        }

        return $total;
    }

    private function parseVariationsMeta(?string $raw): array
    {
        if (!$raw) {
            return ['attributes' => [], 'variants' => []];
        }

        $decoded = json_decode($raw, true);
        return $this->normalizeVariations($decoded);
    }

    private function fetchVariationsForProducts(array $productIds): array
    {
        $map = [];
        foreach ($productIds as $productId) {
            $raw = $this->metaRepository->get((int) $productId, self::VARIATIONS_META_KEY);
            $map[(int) $productId] = $this->parseVariationsMeta($raw);
        }
        return $map;
    }

    private function parseCategories(string $value): array
    {
        $decoded = json_decode($value, true);
        if (!is_array($decoded)) {
            return [];
        }
        return array_map('intval', $decoded);
    }

    private function normalizeCategoryIds(array $categories): array
    {
        return array_values(array_filter(array_unique(array_map('intval', $categories)), fn ($value) => $value > 0));
    }

    private function fetchKwardaPricesForProducts(array $productIds): array
    {
        if (empty($productIds)) {
            return [];
        }

        $rows = $this->kwardaRepository->findByProductIds($productIds);
        $grouped = [];
        foreach ($rows as $row) {
            $productId = (int) ($row['product_id'] ?? 0);
            if ($productId <= 0) {
                continue;
            }
            $grouped[$productId][] = [
                'id' => (int) ($row['id'] ?? 0),
                'kwardaId' => isset($row['kwarda_id']) ? (int) $row['kwarda_id'] : null,
                'kwardaName' => $row['nama_kwarda'] ?? null,
                'kwarda' => $row['nama_kwarda'] ?? null,
                'price' => $row['harga'] !== null ? (float) $row['harga'] : null,
                'stokMasuk' => isset($row['stok_masuk']) ? (int) $row['stok_masuk'] : 0,
                'stokKeluar' => isset($row['stok_keluar']) ? (int) $row['stok_keluar'] : 0,
                'stokAkhir' => isset($row['stok_akhir']) ? (int) $row['stok_akhir'] : 0,
                'updatedAt' => $row['updated_at'] ?? null
            ];
        }

        foreach ($grouped as $productId => $entries) {
            $grouped[$productId] = array_values($entries);
        }

        return $grouped;
    }

    private function collectProductIds(array $items): array
    {
        return array_values(
            array_filter(
                array_map(fn ($item) => (int) ($item['id'] ?? 0), $items),
                fn ($id) => $id > 0
            )
        );
    }

    private function generateSlug(string $value, ?int $excludeId = null): string
    {
        $base = $this->slugify($value);
        $candidate = $base ?: 'produk';
        $suffix = 1;
        while ($this->repository->slugExists($candidate, $excludeId)) {
            $candidate = $base . '-' . $suffix++;
        }
        return $candidate;
    }

    private function slugify(string $value): string
    {
        $slug = preg_replace('/[^a-z0-9]+/', '-', strtolower($value));
        $slug = preg_replace('/-+/', '-', $slug);
        return trim($slug, '-');
    }

    private function normalizeType(string $type): string
    {
        $normalized = strtolower(trim($type));
        if (!in_array($normalized, self::ALLOWED_TYPES, true)) {
            Response::error('Tipe produk tidak valid', 422);
        }
        return $normalized;
    }
}
