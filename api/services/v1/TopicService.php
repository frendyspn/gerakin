<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Repositories\v1\TermRepository;
use App\Resources\v1\TermResource;

class TopicService
{
    private const TAXONOMY = 'informasi';
    private const DEFAULT_PER_PAGE = 12;
    private const MAX_PER_PAGE = 40;

    private TermRepository $repository;

    public function __construct()
    {
        $this->repository = new TermRepository();
    }

    public function list(array $query): array
    {
        $page = max(1, (int) ($query['page'] ?? 1));
        $perPage = max(1, min(self::MAX_PER_PAGE, (int) ($query['per_page'] ?? self::DEFAULT_PER_PAGE)));
        $search = trim((string) ($query['search'] ?? ''));

        $result = $this->repository->paginateByTaxonomy(self::TAXONOMY, [
            'page' => $page,
            'per_page' => $perPage,
            'search' => $search
        ]);

        return [
            'items' => TermResource::collection($result['items'] ?? []),
            'meta' => [
                'page' => $result['page'],
                'per_page' => $result['per_page'],
                'total' => $result['total']
            ]
        ];
    }
}
