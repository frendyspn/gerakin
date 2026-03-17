<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\TermRepository;
use App\Resources\v1\TermResource;

class TaxonomyService
{
    private TermRepository $repository;
    private const TAXONOMY_PATTERN = '/^[a-z0-9-_]+$/';

    public function __construct()
    {
        $this->repository = new TermRepository();
    }

    public function list(string $taxonomy, array $query): array
    {
        $taxonomy = $this->normalizeTaxonomy($taxonomy);

        $result = $this->repository->paginateByTaxonomy($taxonomy, [
            'page' => (int) ($query['page'] ?? 1),
            'per_page' => (int) ($query['per_page'] ?? 10),
            'search' => trim((string) ($query['search'] ?? '')),
            'parent' => isset($query['parent']) ? (int) $query['parent'] : null
        ]);

        $meta = [
            'page' => $result['page'],
            'per_page' => $result['per_page'],
            'total' => $result['total'],
            'total_pages' => max(1, (int) ceil($result['total'] / max(1, $result['per_page'])))
        ];

        return [
            'items' => TermResource::collection($result['items'] ?? []),
            'meta' => $meta
        ];
    }

    public function detail(string $taxonomy, int $id): array
    {
        $taxonomy = $this->normalizeTaxonomy($taxonomy);
        $record = $this->repository->findTaxonomy($taxonomy, $id);
        if (!$record) {
            Response::error('Taxonomy tidak ditemukan', 404);
        }
        return TermResource::item($record);
    }

    public function create(string $taxonomy, array $payload): array
    {
        $taxonomy = $this->normalizeTaxonomy($taxonomy);
        $data = $this->preparePayload($payload, $taxonomy);
        $record = $this->repository->createTerm($data);
        if (!$record) {
            Response::error('Gagal membuat taxonomy', 500);
        }
        return TermResource::item($record);
    }

    public function update(string $taxonomy, int $taxonomyId, array $payload): array
    {
        $taxonomy = $this->normalizeTaxonomy($taxonomy);
        $record = $this->repository->findTaxonomy($taxonomy, $taxonomyId);
        if (!$record) {
            Response::error('Taxonomy tidak ditemukan', 404);
        }

        $data = $this->preparePayload($payload, $taxonomy, (int) $record['term_id']);
        $updated = $this->repository->updateTerm($taxonomyId, $data);
        if (!$updated) {
            Response::error('Gagal memperbarui taxonomy', 500);
        }

        return TermResource::item($updated);
    }

    public function delete(string $taxonomy, int $taxonomyId): void
    {
        $taxonomy = $this->normalizeTaxonomy($taxonomy);
        $record = $this->repository->findTaxonomy($taxonomy, $taxonomyId);
        if (!$record) {
            Response::error('Taxonomy tidak ditemukan', 404);
        }
        $this->repository->deleteTerm($taxonomy, $taxonomyId);
    }

    private function preparePayload(array $payload, string $taxonomy, ?int $excludeTermId = null): array
    {
        $name = trim((string) ($payload['name'] ?? ''));
        if ($name === '') {
            Response::error('Nama taxonomy wajib diisi', 422);
        }

        $slugInput = trim((string) ($payload['slug'] ?? ''));
        $slug = $slugInput ?: $name;
        $slug = $this->generateSlug($slug, $excludeTermId);

        $thumbnail = trim((string) ($payload['thumbnail'] ?? ''));

        return [
            'taxonomy' => $taxonomy,
            'name' => $name,
            'slug' => $slug,
            'description' => trim((string) ($payload['description'] ?? '')),
            'parent' => isset($payload['parent']) ? (int) $payload['parent'] : 0,
            'count' => isset($payload['count']) ? (int) $payload['count'] : 0,
            'term_group' => $payload['term_group'] ?? 0,
            'thumbnail' => $thumbnail
        ];
    }

    private function generateSlug(string $value, ?int $excludeTermId = null): string
    {
        $base = $this->slugify($value);
        if ($base === '') {
            $base = 'taxonomy';
        }

        $candidate = $base;
        $suffix = 1;
        while ($this->repository->slugExists($candidate, $excludeTermId)) {
            $candidate = $base . '-' . $suffix++;
        }

        return $candidate;
    }

    private function slugify(string $value): string
    {
        $slug = preg_replace('/[^a-z0-9\-]+/', '-', strtolower($value));
        $slug = preg_replace('/-+/', '-', $slug);
        return trim($slug, '-');
    }

    private function normalizeTaxonomy(string $taxonomy): string
    {
        $normalized = strtolower(trim($taxonomy));
        if ($normalized === '' || !preg_match(self::TAXONOMY_PATTERN, $normalized)) {
            Response::error('Taxonomy tidak valid', 422);
        }
        return $normalized;
    }
}
