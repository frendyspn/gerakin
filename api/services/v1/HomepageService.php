<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Repositories\v1\PostRepository;
use App\Repositories\v1\ProductKwardaRepository;
use App\Repositories\v1\ProductMetaRepository;
use App\Repositories\v1\ProductRepository;
use App\Repositories\v1\PostMetaRepository;
use App\Repositories\v1\TermRepository;
use App\Services\v1\SettingService;

class HomepageService
{
    private ProductRepository $productRepository;
    private ProductKwardaRepository $kwardaRepository;
    private ProductMetaRepository $productMetaRepository;
    private PostRepository $postRepository;
    private PostMetaRepository $postMetaRepository;
    private TermRepository $termRepository;
    private SettingService $settingService;

    private const MAX_PRODUCTS = 6;
    private const MAX_INFOS = 4;
    private const PRODUCT_STATUS = 'publish';
    private const INFO_TYPE = 'informasi';
    private const INFO_STATUS = 'publish';

    public function __construct()
    {
        $this->productRepository = new ProductRepository();
        $this->kwardaRepository = new ProductKwardaRepository();
        $this->productMetaRepository = new ProductMetaRepository();
        $this->postRepository = new PostRepository();
        $this->postMetaRepository = new PostMetaRepository();
        $this->termRepository = new TermRepository();
        $this->settingService = new SettingService();
    }

    public function loadHomepageData(?array $user): array
    {
        return [
            'hero' => $this->settingService->getHomeHero(),
            'catalog' => $this->buildCatalog($user),
            'infos' => $this->buildInfos()
        ];
    }

    private function buildCatalog(?array $user): array
    {
        $role = $this->resolveRole($user);
        $kwardaId = isset($user['kwarda_id']) ? (int) $user['kwarda_id'] : 0;

        if (in_array($role, ['admin_kga', 'super_admin'], true)) {
            return $this->loadGeneralCatalog();
        }

        if ($role === 'mitra') {
            return $this->loadMitraCatalog();
        }

        if ($role === 'umum') {
            return $this->loadUmumCatalog();
        }

        return $this->loadKwardaCatalog($kwardaId);
    }

    private function loadGeneralCatalog(): array
    {
        $result = $this->productRepository->paginate([
            'per_page' => self::MAX_PRODUCTS,
            'page' => 1,
            'status' => self::PRODUCT_STATUS
        ]);
        return $this->mapProducts($result['items'] ?? []);
    }

    private function loadUmumCatalog(): array
    {
        $result = $this->productRepository->paginate([
            'type' => 'umum',
            'per_page' => self::MAX_PRODUCTS,
            'page' => 1,
            'status' => self::PRODUCT_STATUS
        ]);
        return $this->mapProducts($result['items'] ?? []);
    }

    private function loadMitraCatalog(): array
    {
        $result = $this->productRepository->paginate([
            'type' => 'mitra',
            'per_page' => self::MAX_PRODUCTS,
            'page' => 1,
            'status' => self::PRODUCT_STATUS
        ]);
        return $this->mapProducts($result['items'] ?? []);
    }

    private function loadKwardaCatalog(int $kwardaId): array
    {
        if ($kwardaId <= 0) {
            return [];
        }

        $result = $this->kwardaRepository->paginate([
            'product_type' => 'anggota',
            'kwarda_id' => $kwardaId,
            'price_status' => 'has_price',
            'per_page' => self::MAX_PRODUCTS,
            'page' => 1,
            'status' => self::PRODUCT_STATUS
        ]);

        $items = $result['items'] ?? [];
        $productIds = array_values(array_unique(array_filter(array_map(fn ($item) => (int) ($item['product_id'] ?? 0), $items), fn ($id) => $id > 0)));
        $categories = $this->normalizeProductCategories($productIds, $this->loadProductCategories($productIds));
        return array_map(function ($item) use ($categories) {
            $productId = (int) ($item['product_id'] ?? 0);
            return $this->mapKwardaProduct($item, $categories[$productId] ?? []);
        }, $items);
    }

    private function mapProducts(array $items): array
    {
        $productIds = [];
        foreach ($items as $item) {
            $productIds[] = (int) ($item['id'] ?? 0);
        }
        $groupedPrices = $this->groupKwardaPrices($productIds);
        $categories = $this->normalizeProductCategories($productIds, $this->loadProductCategories($productIds));

        return array_map(function ($item) use ($groupedPrices, $categories) {
            $productId = (int) ($item['id'] ?? 0);
            return $this->formatProduct(
                $item,
                $groupedPrices[$productId] ?? [],
                $categories[$productId] ?? []
            );
        }, $items);
    }

    private function mapKwardaProduct(array $item, array $categories = []): array
    {
        $kwardaEntry = [
            'id' => (int) ($item['product_kwarda_id'] ?? 0),
            'kwarda' => $item['nama_kwarda'] ?? '',
            'price' => $this->toFloat($item['harga'] ?? 0)
        ];

        return [
            'id' => (int) ($item['product_id'] ?? 0),
            'type' => $item['type'] ?? 'anggota',
            'name' => $item['name'] ?? '',
            'slug' => $item['slug'] ?? '',
            'description' => $item['description'] ?? '',
            'summary' => $this->makeSummary($item['description'] ?? ''),
            'image' => $item['thumbnail'] ?? '',
            'thumbnail' => $item['thumbnail'] ?? '',
            'basePrice' => $this->toFloat($item['harga_kga'] ?? 0),
            'price' => $this->toFloat($item['harga_kga'] ?? 0),
            'harga_kga' => $this->toFloat($item['harga_kga'] ?? 0),
            'harga_mitra' => $this->toFloat($item['harga_mitra'] ?? 0),
            'kwardaPrices' => [$kwardaEntry],
            'categories' => $categories,
            'status' => $item['status'] ?? ''
        ];
    }

    private function groupKwardaPrices(array $productIds): array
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
                'kwarda' => $row['nama_kwarda'] ?? '',
                'price' => $this->toFloat($row['harga'] ?? 0)
            ];
        }

        foreach ($grouped as $productId => $entries) {
            $grouped[$productId] = array_values($entries);
        }

        return $grouped;
    }

    private function loadProductCategories(array $productIds): array
    {
        if (empty($productIds)) {
            return [];
        }
        $raw = $this->termRepository->findCategoriesByProductIds($productIds);
        $normalized = [];
        foreach ($raw as $productId => $entries) {
            $names = [];
            foreach ($entries as $entryNames) {
                $names = array_merge($names, $entryNames);
            }
            $normalized[$productId] = array_values(array_unique($names));
        }

        $missing = array_filter($productIds, fn ($id) => empty($normalized[$id]));
        if ($missing) {
            $fallback = $this->loadCategoriesFromMeta($missing, 'product_categories', true);
            foreach ($fallback as $productId => $names) {
                if (empty($normalized[$productId])) {
                    $normalized[$productId] = $names;
                } else {
                    $normalized[$productId] = array_values(array_unique(array_merge($normalized[$productId], $names)));
                }
            }
        }

        return $normalized;
    }


    private function formatProduct(array $item, array $kwardaPrices, array $categories): array
    {
        $description = $item['description'] ?? '';
        $hargaKga = $this->toFloat($item['harga_kga'] ?? 0);
        $hargaMitra = $this->toFloat($item['harga_mitra'] ?? 0);
        $isMitraProduct = strtolower(trim($item['type'] ?? '')) === 'mitra';
        if ($isMitraProduct && $hargaMitra > 0) {
            $catalogPrice = $hargaMitra;
        } else {
            $catalogPrice = $hargaKga > 0 ? $hargaKga : $hargaMitra;
        }

        return [
            'id' => (int) ($item['id'] ?? 0),
            'type' => $item['type'] ?? '',
            'name' => $item['name'] ?? '',
            'slug' => $item['slug'] ?? '',
            'description' => $description,
            'summary' => $this->makeSummary($description),
            'image' => $item['thumbnail'] ?? '',
            'thumbnail' => $item['thumbnail'] ?? '',
            'basePrice' => $catalogPrice,
            'price' => $catalogPrice,
            'harga_kga' => $hargaKga,
            'harga_mitra' => $hargaMitra,
            'kwardaPrices' => array_values($kwardaPrices),
            'categories' => $categories,
            'status' => $item['status'] ?? ''
        ];
    }

    private function buildInfos(): array
    {
        $result = $this->postRepository->paginate([
            'type' => self::INFO_TYPE,
            'per_page' => self::MAX_INFOS,
            'page' => 1,
            'status' => self::INFO_STATUS
        ]);

        $items = $result['items'] ?? [];
        $postIds = array_map(fn ($item) => (int) ($item['id'] ?? 0), $items);
        $categories = $this->loadInfoCategories($postIds);
        return array_map(function ($item) use ($categories) {
            $postId = (int) ($item['id'] ?? 0);
            return $this->formatInfoItem($item, $categories[$postId] ?? []);
        }, $items);
    }

    private function formatInfoItem(array $post, array $categories = []): array
    {
        $content = $post['post_content'] ?? '';
        $slug = $post['post_slug'] ?? '';
        return [
            'id' => (int) ($post['id'] ?? 0),
            'title' => $post['post_title'] ?? '',
            'slug' => $slug,
            'link' => $slug ? "/informasi/{$slug}" : '/informasi',
            'image' => $post['thumbnail'] ?? '',
            'excerpt' => $this->makeSummary($content, 160),
            'date' => $post['created_at'] ?? $post['updated_at'] ?? '',
            'author' => $post['created_by_name'] ?? $post['author_name'] ?? ''
            ,
            'categories' => $categories
        ];
    }

    private function loadInfoCategories(array $postIds): array
    {
        if (empty($postIds)) {
            return [];
        }
        $raw = $this->termRepository->findCategoriesByObjectIds($postIds);
        $normalized = [];
        foreach ($raw as $postId => $entries) {
            $all = [];
            foreach ($entries as $names) {
                $all = array_merge($all, $names);
            }
            $normalized[$postId] = array_values(array_unique($all));
        }

        $missing = array_filter($postIds, fn ($id) => empty($normalized[$id]));
        if ($missing) {
            $fallback = $this->loadCategoriesFromMeta($missing, 'post_topics', false);
            foreach ($fallback as $postId => $names) {
                if (!isset($normalized[$postId]) || empty($normalized[$postId])) {
                    $normalized[$postId] = $names;
                } else {
                    $normalized[$postId] = array_values(array_unique(array_merge($normalized[$postId], $names)));
                }
            }
        }

        return $normalized;
    }

    private function makeSummary(string $value, int $length = 110): string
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

    private function loadCategoriesFromMeta(array $objectIds, string $metaKey, bool $product = true): array
    {
        $result = [];
        $taxonomyIds = [];
        $repo = $product ? $this->productMetaRepository : $this->postMetaRepository;
        foreach ($objectIds as $objectId) {
            if ($objectId <= 0) {
                continue;
            }
            $metaValue = $repo->get($objectId, $metaKey);
            $ids = self::parseIds($metaValue);
            $result[$objectId] = $ids;
            $taxonomyIds = array_merge($taxonomyIds, $ids);
        }

        if (empty($taxonomyIds)) {
            return $this->convertMetaCategories($result);
        }

        $taxonomyNames = $this->termRepository->findNamesByIds(array_unique($taxonomyIds));
        return $this->convertMetaCategories($result, $taxonomyNames);
    }

    private function convertMetaCategories(array $map, array $names = []): array
    {
        $normalized = [];
        foreach ($map as $key => $ids) {
            $namesList = [];
            foreach ($ids as $id) {
                if (isset($names[$id])) {
                    $namesList[] = $names[$id];
                }
            }
            $normalized[$key] = array_values(array_unique($namesList));
        }
        return $normalized;
    }

    private static function parseIds(?string $value): array
    {
        if (!$value) {
            return [];
        }

        $decoded = json_decode($value, true);
        if (!is_array($decoded)) {
            return [];
        }

        return array_values(array_filter(array_map('intval', $decoded), fn ($id) => $id > 0));
    }

    private function normalizeProductCategories(array $productIds, array $existing = []): array
    {
        if (empty($productIds)) {
            return [];
        }
        $result = [];
        foreach ($productIds as $productId) {
            $result[$productId] = $existing[$productId] ?? [];
        }

        $missing = array_filter($productIds, fn ($id) => empty($result[$id]));
        if (empty($missing)) {
            return $result;
        }

        $categoryIds = $this->termRepository->findProductTaxonomyIdsByProductIds($missing);
        $taxonomyNames = $this->termRepository->findNamesByIds($this->flattenIds($categoryIds));

        foreach ($missing as $productId) {
            $names = [];
            foreach ($categoryIds[$productId] ?? [] as $taxonomyId) {
                if (isset($taxonomyNames[$taxonomyId])) {
                    $names[] = $taxonomyNames[$taxonomyId];
                }
            }
            if (!empty($names)) {
                $result[$productId] = array_unique($names);
                continue;
            }

            $meta = $this->loadCategoriesFromMeta([$productId], 'product_categories', true);
            $result[$productId] = $meta[$productId] ?? [];
        }

        return $result;
    }

    private function flattenIds(array $map): array
    {
        $flat = [];
        foreach ($map as $ids) {
            $flat = array_merge($flat, $ids);
        }
        return array_values(array_filter(array_unique($flat), fn ($value) => $value > 0));
    }

    private function resolveRole(?array $user): string
    {
        if (!$user) {
            return 'anggota';
        }
        return $user['role'] ?? 'anggota';
    }

    private function toFloat($value): float
    {
        $numeric = (float) $value;
        if (!is_finite($numeric)) {
            return 0.0;
        }
        return $numeric;
    }

}
