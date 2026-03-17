<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\AdminOrderWorkflowService;

class AdminOrderWorkflowController extends Controller
{
    private AdminOrderWorkflowService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new AdminOrderWorkflowService();
    }

    public function status(int $id): void
    {
        $payload = $this->request->body ?? [];
        $action = $payload['action'] ?? '';
        if (!$action) {
            Response::error('Action tidak boleh kosong', 422);
        }
        $result = $this->service->handleStatusChange($id, $action, $payload, $this->request->user ?? []);
        Response::success($result);
    }
}
