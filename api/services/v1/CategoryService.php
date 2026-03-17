<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\TermRepository;
use App\Resources\v1\TermResource;

class CategoryService
{
    private TermRepository $repository;

    private const MAX_PER_PAGE = 40;
    private const DEFAULT_PER_PAGE = 12;
    private const TAXONOMY_MAP = [
        'product' => 'product',
        'product_mitra' => 'product_mitra',
        'produk_mitra' => 'product_mitra'
    ];

    public function __construct()
    {
        $this->repository = new TermRepository();
    }

    public function list(string $role, array $query): array
    {
        $role = $this->normalizeRole($role);
        $allowedTaxonomies = $this->resolveAllowedTaxonomies($role);
        $requestedValue = $this->canonicalTaxonomy((string) ($query['taxonomy'] ?? '')) ?? '';
        $useMultiple = $requestedValue === '' && count($allowedTaxonomies) > 1;

        if ($requestedValue !== '' && !in_array($requestedValue, $allowedTaxonomies, true)) {
            Response::error('Taxonomy tidak tersedia untuk peran Anda', 403);
        }

        $taxonomy = $requestedValue !== '' ? $requestedValue : $this->defaultTaxonomy($role);
        $page = max(1, (int) ($query['page'] ?? 1));
        $perPage = max(1, min(self::MAX_PER_PAGE, (int) ($query['per_page'] ?? self::DEFAULT_PER_PAGE)));
        $search = trim((string) ($query['search'] ?? ''));
        $options = [
            'page' => $page,
            'per_page' => $perPage,
            'search' => $search
        ];

        $result = $useMultiple
            ? $this->repository->paginateByTaxonomies($allowedTaxonomies, $options)
            : $this->repository->paginateByTaxonomy($taxonomy, $options);

        return [
            'items' => TermResource::collection($result['items'] ?? []),
            'taxonomy' => $useMultiple ? implode(',', $allowedTaxonomies) : $taxonomy,
            'meta' => [
                'page' => $result['page'],
                'per_page' => $result['per_page'],
                'total' => $result['total']
            ]
        ];
    }

    private function resolveAllowedTaxonomies(string $role): array
    {
        if (in_array($role, ['admin_kga', 'super_admin'], true)) {
            return ['product', 'product_mitra'];
        }

        if ($role === 'mitra') {
            return ['product_mitra'];
        }

        return ['product'];
    }

    private function defaultTaxonomy(string $role): string
    {
        return $role === 'mitra' ? 'produk_mitra' : 'product';
    }

    private function normalizeRole(string $role): string
    {
        $value = strtolower(trim($role));
        return $value === '' ? 'anggota' : $value;
    }

    private function canonicalTaxonomy(string $value): ?string
    {
        $value = strtolower(trim($value));
        if ($value === '') {
            return null;
        }
        return self::TAXONOMY_MAP[$value] ?? null;
    }
}
