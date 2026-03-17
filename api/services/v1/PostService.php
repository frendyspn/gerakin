<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\PostMetaRepository;
use App\Repositories\v1\PostRepository;
use App\Repositories\v1\TermRepository;
use App\Resources\v1\PostResource;

class PostService
{
    private PostRepository $posts;
    private PostMetaRepository $meta;
    private TermRepository $termRepository;

    public function __construct()
    {
        $this->posts = new PostRepository();
        $this->meta = new PostMetaRepository();
        $this->termRepository = new TermRepository();
    }

    public function list(string $type, array $query): array
    {
        $normalized = $this->normalizeType($type);
        $result = $this->posts->paginate([
            'type' => $normalized,
            'search' => $query['search'] ?? '',
            'page' => (int) ($query['page'] ?? 1),
            'per_page' => (int) ($query['per_page'] ?? 12)
        ]);

        $items = array_map(function ($item) {
            $item['categories'] = $this->loadCategories((int) $item['id']);
            return $item;
        }, $result['items'] ?? []);

        return [
            'items' => PostResource::collection($items),
            'meta' => [
                'page' => $result['page'],
                'per_page' => $result['per_page'],
                'total' => $result['total'],
                'total_pages' => max(1, (int) ceil($result['total'] / max(1, $result['per_page'])))
            ]
        ];
    }

    public function detail(string $type, int $id): array
    {
        $this->normalizeType($type);
        $post = $this->posts->find($id);
        if (!$post) {
            Response::error('Postingan tidak ditemukan', 404);
        }
        $post['categories'] = $this->loadCategories($id);
        return PostResource::item($post);
    }

    public function create(string $type, array $payload, array $user): array
    {
        $normalized = $this->normalizeType($type);
        $data = $this->buildPayload($payload, $normalized, (int) ($user['id'] ?? 0));
        $record = $this->posts->create($data);
        $this->saveCategories((int) $record['id'], $payload['categories'] ?? []);
        return $this->detail($normalized, (int) $record['id']);
    }

    public function update(string $type, int $id, array $payload): array
    {
        $normalized = $this->normalizeType($type);
        $record = $this->posts->find($id);
        if (!$record) {
            Response::error('Postingan tidak ditemukan', 404);
        }
        $data = $this->buildPayload($payload, $normalized, (int) ($record['post_author'] ?? 0), $id);
        $this->posts->update($id, $data);
        $this->saveCategories($id, $payload['categories'] ?? []);
        return $this->detail($normalized, $id);
    }

    public function delete(string $type, int $id): void
    {
        $this->normalizeType($type);
        $this->posts->delete($id);
    }

    private function buildPayload(array $payload, string $type, int $author, ?int $excludeId = null): array
    {
        $title = trim((string) ($payload['title'] ?? ''));
        if ($title === '') {
            Response::error('Judul wajib diisi', 422);
        }

        $slugInput = trim((string) ($payload['slug'] ?? ''));
        $slug = $slugInput ?: $title;
        $slug = $this->generateSlug($slug, $excludeId);

        return [
            'post_type' => $type,
            'post_title' => $title,
            'post_slug' => $slug,
            'post_content' => $payload['content'] ?? '',
            'post_status' => $payload['status'] ?? 'draft',
            'thumbnail' => $payload['thumbnail'] ?? '',
            'post_author' => $author,
            'created_at' => $payload['created_at'] ?? date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s')
        ];
    }

    private function saveCategories(int $postId, array $categories): void
    {
        $clean = $this->normalizeCategoryIds($categories);
        $this->termRepository->syncObjectRelationships($postId, $clean);
    }

    private function loadCategories(int $postId): array
    {
        $map = $this->termRepository->findObjectTaxonomyIdsByObjectIds([$postId]);
        $categories = $map[$postId] ?? [];
        if (!empty($categories)) {
            return $categories;
        }
        return $this->loadCategoriesFromMeta($postId);
    }

    private function loadCategoriesFromMeta(int $postId): array
    {
        $data = $this->meta->get($postId, 'post_topics');
        if (!$data) {
            return [];
        }
        $decoded = json_decode($data, true);
        if (!is_array($decoded)) {
            return [];
        }
        return array_map('intval', $decoded);
    }

    private function normalizeCategoryIds(array $categories): array
    {
        return array_values(array_filter(array_unique(array_map('intval', $categories)), fn ($value) => $value > 0));
    }

    private function generateSlug(string $value, ?int $excludeId = null): string
    {
        $base = $this->slugify($value);
        $candidate = $base ?: 'postingan';
        $suffix = 1;
        while ($this->posts->slugExists($candidate, $excludeId)) {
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
        $value = strtolower(trim($type));
        if ($value === '' || !preg_match('/^[a-z0-9_-]+$/', $value)) {
            Response::error('Tipe postingan tidak valid', 422);
        }
        return $value;
    }
}
