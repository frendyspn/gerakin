<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\PostRepository;
use App\Repositories\v1\TermRepository;

class TopicPostService
{
    private const TAXONOMY = 'informasi';
    private const DEFAULT_PER_PAGE = 12;
    private const MAX_PER_PAGE = 30;
    private const EXCERPT_LENGTH = 180;
    private const WORDS_PER_MINUTE = 200;

    private PostRepository $posts;
    private TermRepository $terms;

    public function __construct()
    {
        $this->posts = new PostRepository();
        $this->terms = new TermRepository();
    }

    public function listBySlug(string $slug, array $query): array
    {
        $normalized = trim($slug);
        if ($normalized === '') {
            Response::error('Slug topik tidak valid', 422);
        }

        $topic = $this->terms->findTaxonomyBySlug(self::TAXONOMY, $normalized);
        if (!$topic) {
            Response::error('Topik tidak ditemukan', 404);
        }

        $page = max(1, (int) ($query['page'] ?? 1));
        $perPage = max(1, min(self::MAX_PER_PAGE, (int) ($query['per_page'] ?? self::DEFAULT_PER_PAGE)));
        $status = trim((string) ($query['status'] ?? ''));
        if ($status === '') {
            $status = 'publish';
        }

        $result = $this->posts->paginateByTermTaxonomy((int) $topic['taxonomy_id'], [
            'page' => $page,
            'per_page' => $perPage,
            'status' => $status,
            'search' => $query['search'] ?? ''
        ]);

        $posts = array_map(fn ($item) => $this->formatPost($item, $topic), $result['items'] ?? []);

        return [
            'topic' => $this->formatTopic($topic),
            'posts' => array_values($posts),
            'meta' => [
                'page' => $result['page'],
                'per_page' => $result['per_page'],
                'total' => $result['total'],
                'total_pages' => max(1, (int) ceil($result['total'] / max(1, $result['per_page'])))
            ]
        ];
    }

    private function formatTopic(array $topic): array
    {
        return [
            'id' => (int) ($topic['term_id'] ?? 0),
            'taxonomy_id' => (int) ($topic['taxonomy_id'] ?? 0),
            'slug' => $topic['slug'] ?? '',
            'name' => $topic['name'] ?? '',
            'description' => $topic['description'] ?? '',
            'image' => $topic['thumbnail'] ?? ''
        ];
    }

    private function formatPost(array $post, array $topic): array
    {
        $content = $post['post_content'] ?? '';
        return [
            'id' => (int) ($post['id'] ?? 0),
            'title' => $post['post_title'] ?? '',
            'slug' => $post['post_slug'] ?? '',
            'image' => $post['thumbnail'] ?? '',
            'content' => $content,
            'excerpt' => $this->makeExcerpt($content),
            'publishedAt' => $post['created_at'] ?? $post['updated_at'] ?? '',
            'readTime' => $this->estimateReadTime($content),
            'topicSlug' => $topic['slug'] ?? ''
        ];
    }

    private function makeExcerpt(string $content): string
    {
        $plain = trim(strip_tags($content));
        if ($plain === '') {
            return '';
        }
        if (mb_strlen($plain) <= self::EXCERPT_LENGTH) {
            return $plain;
        }
        return trim(mb_substr($plain, 0, self::EXCERPT_LENGTH)) . '...';
    }

    private function estimateReadTime(string $content): string
    {
        $plain = trim(strip_tags($content));
        if ($plain === '') {
            return '1 menit baca';
        }
        $words = str_word_count($plain);
        $minutes = max(1, (int) ceil($words / self::WORDS_PER_MINUTE));
        return "{$minutes} menit baca";
    }
}
