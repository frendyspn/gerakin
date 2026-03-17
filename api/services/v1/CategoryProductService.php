<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\ProductKwardaRepository;
use App\Repositories\v1\ProductRepository;
use App\Repositories\v1\TermRepository;
use App\Resources\v1\ProductResource;
use App\Resources\v1\TermResource;

class CategoryProductService
{
    private const DEFAULT_TAXONOMY = 'product';
    private const ALLOWED_TAXONOMIES = ['product', 'product_mitra'];
    private const DEFAULT_PER_PAGE = 12;
    private const MAX_PER_PAGE = 40;

    private ProductRepository $productRepository;
    private ProductKwardaRepository $kwardaRepository;
    private TermRepository $termRepository;

    public function __construct()
    {
        $this->productRepository = new ProductRepository();
        $this->kwardaRepository = new ProductKwardaRepository();
        $this->termRepository = new TermRepository();
    }

    public function listBySlug(string $slug, array $query): array
    {
        $taxonomy = $this->resolveTaxonomy($query['taxonomy'] ?? '');
        $term = $this->termRepository->findTaxonomyBySlug($taxonomy, $slug);
        if (!$term) {
            Response::error('Kategori tidak ditemukan', 404);
        }

        $taxonomyId = (int) ($term['taxonomy_id'] ?? 0);
        if ($taxonomyId <= 0) {
            Response::error('Kategori tidak ditemukan', 404);
        }

        $productIds = $this->termRepository->findProductIdsByTermTaxonomyId($taxonomyId);
        $total = count($productIds);
        $perPage = max(1, min(self::MAX_PER_PAGE, (int) ($query['per_page'] ?? self::DEFAULT_PER_PAGE)));
        $page = max(1, (int) ($query['page'] ?? 1));
        $offset = ($page - 1) * $perPage;
        $sliced = array_slice($productIds, $offset, $perPage);

        $products = $this->productRepository->findByIds($sliced);
        $kwardaRows = $this->kwardaRepository->findByProductIds($sliced);
        $kwardaMap = $this->groupByProductId($kwardaRows);
        $categoryNames = $this->loadProductCategories($sliced);

        $items = array_map(function ($product) use ($kwardaMap, $categoryNames) {
            $productId = (int) ($product['id'] ?? 0);
            $categories = array_values(array_unique($categoryNames[$productId] ?? []));
            $item = ProductResource::item(
                $product,
                $kwardaMap[$productId] ?? [],
                $categories
            );
            $item['categories'] = $categories;
            return $item;
        }, $products);

        return [
            'category' => TermResource::item($term),
            'items' => array_values($items),
            'meta' => [
                'total' => $total,
                'page' => $page,
                'per_page' => $perPage,
                'total_pages' => max(1, (int) ceil($total / max(1, $perPage)))
            ]
        ];
    }

    private function resolveTaxonomy(string $value): string
    {
        $normalized = strtolower(trim($value));
        if ($normalized === '') {
            return self::DEFAULT_TAXONOMY;
        }
        if (!in_array($normalized, self::ALLOWED_TAXONOMIES, true)) {
            Response::error('Taxonomy tidak valid', 422);
        }
        return $normalized;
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

    private function loadProductCategories(array $productIds): array
    {
        if (empty($productIds)) {
            return [];
        }
        $raw = $this->termRepository->findCategoriesByProductIds($productIds, self::ALLOWED_TAXONOMIES);
        $normalized = [];
        foreach ($raw as $productId => $entries) {
            $names = [];
            foreach ($entries as $group) {
                $names = array_merge($names, $group);
            }
            $normalized[$productId] = array_values(array_unique($names));
        }
        return $normalized;
    }
}
