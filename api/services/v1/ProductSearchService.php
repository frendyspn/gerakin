<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Repositories\v1\ProductKwardaRepository;
use App\Repositories\v1\ProductRepository;
use App\Repositories\v1\TermRepository;
use App\Resources\v1\ProductResource;

class ProductSearchService
{
    private const DEFAULT_PER_PAGE = 24;
    private const MAX_PER_PAGE = 40;
    private const ALLOWED_TAXONOMIES = ['product', 'product_mitra'];

    private ProductRepository $productRepository;
    private ProductKwardaRepository $kwardaRepository;
    private TermRepository $termRepository;

    public function __construct()
    {
        $this->productRepository = new ProductRepository();
        $this->kwardaRepository = new ProductKwardaRepository();
        $this->termRepository = new TermRepository();
    }

    public function search(string $role, array $query): array
    {
        $requestedTaxonomy = strtolower(trim($query['taxonomy'] ?? ''));
        $type = $this->resolveProductType($role, $requestedTaxonomy);
        $requestedType = strtolower(trim($query['type'] ?? ''));
        if ($requestedType === 'mitra' && $this->canAccessProductMitra(strtolower(trim($role)))) {
            $type = 'mitra';
        } elseif ($requestedType === 'anggota') {
            $type = 'anggota';
        } elseif ($requestedType === 'umum') {
            $type = 'umum';
        }
        $page = max(1, (int) ($query['page'] ?? 1));
        $perPage = max(1, min(self::MAX_PER_PAGE, (int) ($query['per_page'] ?? self::DEFAULT_PER_PAGE)));
        $search = trim((string) ($query['search'] ?? ''));
        $kwardaId = isset($query['kwarda_id']) ? (int) $query['kwarda_id'] : 0;

        $filters = [
            'search' => $search,
            'status' => 'publish',
            'page' => $page,
            'per_page' => $perPage
        ];
        if ($type !== null) {
            $filters['type'] = $type;
        }
        $result = $this->productRepository->paginate($filters);
        $this->logFilters($filters, $result);

        $items = $result['items'] ?? [];
        $productIds = $this->collectProductIds($items);
        $kwardaMap = $this->fetchKwardaPrices($productIds);
        if ($kwardaId > 0 && in_array(strtolower(trim($role)), ['anggota', 'admin_kwarda'], true)) {
            $items = array_values(array_filter($items, fn ($product) => $this->hasKwardaPrice(
                $kwardaMap,
                (int) ($product['id'] ?? 0),
                $kwardaId
            )));
            $productIds = $this->collectProductIds($items);
        }
        $categoryTaxonomies =
            $type === null ? self::ALLOWED_TAXONOMIES : [$this->taxonomyForType($type)];
        $categoryMap = $this->loadProductCategories($productIds, $categoryTaxonomies);
        $displayTotal = count($items);

        return [
            'items' => $this->formatItems($items, $kwardaMap, $categoryMap),
            'meta' => [
                'page' => $result['page'],
                'per_page' => $result['per_page'],
                'total' => $displayTotal,
                'total_pages' => max(1, (int) ceil($displayTotal / max(1, $result['per_page'])))
            ]
        ];
    }

    private function formatItems(array $items, array $kwardaMap, array $categoryMap): array
    {
        return array_values(
            array_map(
                function ($product) use ($kwardaMap, $categoryMap) {
                    $productId = (int) ($product['id'] ?? 0);
                    $categoryData = $categoryMap[$productId] ?? [
                        'names' => [],
                        'paths' => [],
                        'items' => [],
                        'ids' => []
                    ];

                    $item = ProductResource::item(
                        $product,
                        $kwardaMap[$productId] ?? [],
                        $categoryData['names']
                    );
                    $item['categories'] = $categoryData['names'];
                    $item['categoryPaths'] = $categoryData['paths'];
                    $item['categoryTree'] = $categoryData['items'];
                    $item['categoryIds'] = $categoryData['ids'];
                    return $item;
                },
                $items
            )
        );
    }

    private function resolveProductType(string $role, string $requestedTaxonomy): ?string
    {
        $normalizedRole = strtolower(trim($role));
        if ($requestedTaxonomy === 'product_mitra' && $this->canAccessProductMitra($normalizedRole)) {
            return 'mitra';
        }
        if ($normalizedRole === 'mitra') {
            return 'mitra';
        }
        if ($normalizedRole === 'umum') {
            return 'umum';
        }
        if ($this->canAccessProductMitra($normalizedRole)) {
            return null;
        }
        return 'anggota';
    }

    private function collectProductIds(array $items): array
    {
        return array_values(
            array_filter(
                array_map(
                    fn ($item) => (int) ($item['id'] ?? 0),
                    $items
                ),
                fn ($id) => $id > 0
            )
        );
    }

    private function fetchKwardaPrices(array $productIds): array
    {
        if (empty($productIds)) {
            return [];
        }
        $rows = $this->kwardaRepository->findByProductIds($productIds);
        return $this->groupByProductId($rows);
    }

    private function loadProductCategories(array $productIds, array $taxonomies = []): array
    {
        if (empty($productIds)) {
            return [];
        }

        $categoryIds = $this->termRepository->findProductTaxonomyIdsByProductIds($productIds);
        $flattened = $this->flattenIds($categoryIds);
        if (empty($flattened)) {
            return [];
        }

        $details = $this->termRepository->findTaxonomyDetails($flattened);
        $details = $this->populateMissingParents($details);

        $allowedTaxonomies = empty($taxonomies) ? self::ALLOWED_TAXONOMIES : $taxonomies;
        $result = [];
        foreach ($productIds as $productId) {
            $assignedIds = array_values(array_filter($categoryIds[$productId] ?? [], fn ($value) => $value > 0));
            $filtered = array_values(array_filter(
                $assignedIds,
                fn ($id) => isset($details[$id]) && in_array($details[$id]['taxonomy'] ?? '', $allowedTaxonomies, true)
            ));

            $items = [];
            foreach ($filtered as $taxonomyId) {
                if (!isset($details[$taxonomyId])) {
                    continue;
                }
                $entry = $details[$taxonomyId];
                $entry['path'] = $this->buildCategoryPath($taxonomyId, $details);
                $items[$taxonomyId] = $entry;
            }

            $names = array_values(array_unique(array_map(fn ($item) => $item['name'], $items)));
            $paths = array_values(array_unique(array_map(fn ($item) => $item['path'], $items)));

            $result[$productId] = [
                'names' => $names,
                'paths' => $paths,
                'items' => array_values($items),
                'ids' => array_values(array_unique(array_map(fn ($item) => $item['id'], $items)))
            ];
        }

        return $result;
    }

    private function populateMissingParents(array $details): array
    {
        $checked = $details;
        $toInspect = $details;

        while (!empty($toInspect)) {
            $missingParentIds = [];
            foreach ($toInspect as $item) {
                $parentId = isset($item['parent']) ? (int) $item['parent'] : 0;
                if ($parentId > 0 && !isset($checked[$parentId])) {
                    $missingParentIds[] = $parentId;
                }
            }

            $missingParentIds = array_values(array_unique(array_filter($missingParentIds, fn ($value) => $value > 0)));
            if (empty($missingParentIds)) {
                break;
            }

            $parentDetails = $this->termRepository->findTaxonomyDetails($missingParentIds);
            if (empty($parentDetails)) {
                break;
            }

            $checked = array_replace($checked, $parentDetails);
            $toInspect = $parentDetails;
        }

        return $checked;
    }

    private function buildCategoryPath(int $taxonomyId, array $details): string
    {
        $segments = [];
        $currentId = $taxonomyId;
        $depthGuard = 0;

        while ($depthGuard < 10 && $currentId > 0 && isset($details[$currentId])) {
            $item = $details[$currentId];
            $name = $item['name'] ?? '';
            if ($name !== '') {
                array_unshift($segments, $name);
            }
            $parentId = isset($item['parent']) ? (int) $item['parent'] : 0;
            if ($parentId === 0 || $parentId === $currentId) {
                break;
            }
            $currentId = $parentId;
            $depthGuard++;
        }

        return implode(' > ', $segments);
    }

    private function flattenIds(array $map): array
    {
        $flat = [];
        foreach ($map as $ids) {
            $flat = array_merge($flat, $ids);
        }
        return array_values(array_filter(array_unique(array_map('intval', $flat)), fn ($value) => $value > 0));
    }

    private function groupByProductId(array $rows): array
    {
        $grouped = [];
        foreach ($rows as $row) {
            $productId = (int) ($row['product_id'] ?? 0);
            if ($productId <= 0) {
                continue;
            }
            $grouped[$productId][] = [
                'id' => (int) ($row['id'] ?? 0),
                'kwardaId' => isset($row['kwarda_id']) ? (int) $row['kwarda_id'] : 0,
                'kwardaName' => $row['nama_kwarda'] ?? null,
                'kwarda' => $row['nama_kwarda'] ?? null,
                'price' => isset($row['harga']) ? (float) $row['harga'] : null,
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

    private function logFilters(array $filters, array $result): void
    {
        $root = dirname(__DIR__, 3);
        $path = $root . '/storage/logs/product-search.log';
        $entry = sprintf(
            "[%s] filters=%s total=%d\n",
            date('c'),
            json_encode($filters, JSON_UNESCAPED_SLASHES),
            $result['total'] ?? 0
        );
        @file_put_contents($path, $entry, FILE_APPEND | LOCK_EX);
    }

    private function taxonomyForType(?string $type): string
    {
        return $type === 'mitra' ? 'product_mitra' : 'product';
    }

    private function hasKwardaPrice(array $kwardaMap, int $productId, int $kwardaId): bool
    {
        foreach ($kwardaMap[$productId] ?? [] as $entry) {
            if ((int) ($entry['kwardaId'] ?? 0) === $kwardaId && $entry['price'] !== null) {
                return true;
            }
        }
        return false;
    }

    private function canAccessProductMitra(string $role): bool
    {
        return in_array($role, ['mitra', 'admin_kga', 'super_admin'], true);
    }
}
