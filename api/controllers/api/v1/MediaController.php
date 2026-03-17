<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\MediaService;

class MediaController extends Controller
{
    private MediaService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new MediaService();
    }

    public function list(): void
    {
        $query = [
            'type' => strtolower(trim((string) ($this->request->input('type') ?? 'all'))),
            'search' => trim((string) ($this->request->input('search') ?? '')),
            'page' => (int) ($this->request->input('page') ?? 1),
            'per_page' => (int) ($this->request->input('per_page') ?? 16),
        ];

        if (!empty($this->request->user['id'] ?? null)) {
            $query['uploaded_by'] = (int) $this->request->user['id'];
        }

        $result = $this->service->list($query);
        Response::success($result);
    }

    public function upload(): void
    {
        $file = $this->request->file('file');
        if (!$file || empty($file['tmp_name'])) {
            Response::error('File tidak ditemukan', 422);
        }

        $uploadedBy = (int) ($this->request->user['id'] ?? 0);
        $result = $this->service->upload($file, $uploadedBy);
        Response::success($result, 201);
    }
}
