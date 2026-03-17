<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Repositories\v1\MediaRepository;
use App\Resources\v1\MediaResource;
use App\Utils\FileUploader;

class MediaService
{
    private MediaRepository $repository;
    private FileUploader $uploader;

    public function __construct()
    {
        $this->repository = new MediaRepository();
        $this->uploader = new FileUploader();
    }

    public function list(array $query): array
    {
        $result = $this->repository->paginate($query);
        $perPage = $result['per_page'] ?: 16;
        $total = $result['total'] ?? 0;
        $totalPages = max(1, (int) ceil($total / max(1, $perPage)));

        return [
            'items' => MediaResource::collection($result['items'] ?? []),
            'meta' => [
                'page' => $result['page'],
                'per_page' => $perPage,
                'total' => $total,
                'total_pages' => $totalPages,
            ],
        ];
    }

    public function upload(array $file, ?int $uploadedBy): array
    {
        $fileData = $this->uploader->upload($file, $uploadedBy);
        $record = $this->repository->create($fileData);
        return MediaResource::item($record);
    }
}
