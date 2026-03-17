<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\ProjectService;

class ProjectController extends Controller
{
    private ProjectService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new ProjectService();
    }

    public function list(): void
    {
        $result = $this->service->list($this->request->user ?? [], $this->request->query ?? []);
        Response::success($result);
    }

    public function detail(int $id): void
    {
        $result = $this->service->detail($id, $this->request->user ?? []);
        Response::success($result);
    }

    public function updateDetailStatus(int $projectId, int $detailId): void
    {
        $body = $this->request->body ?? [];
        $status = $body['status'] ?? '';
        if (!$status) {
            Response::error('Status wajib diisi', 422);
        }
        $result = $this->service->updateDetailStatus($projectId, $detailId, (string) $status, $this->request->user ?? []);
        Response::success($result);
    }
}
