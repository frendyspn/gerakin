<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\AdminOrderService;

class AdminOrderController extends Controller
{
    private AdminOrderService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new AdminOrderService();
    }

    public function list(): void
    {
        $result = $this->service->list($this->request->user ?? [], $this->request->query ?? []);
        Response::success($result);
    }

    public function update(int $id): void
    {
        $payload = $this->request->body ?? [];
        $result = $this->service->updateStatus($id, $payload);
        Response::success($result);
    }
}
