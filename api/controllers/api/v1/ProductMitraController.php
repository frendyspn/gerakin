<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\ProductMitraService;

class ProductMitraController extends Controller
{
    private ProductMitraService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new ProductMitraService();
    }

    public function list(): void
    {
        $result = $this->service->list($this->request->query, $this->request->user);
        error_log(sprintf(
            '[ProductMitraController] list user=%s query=%s items=%d',
            $this->request->user['id'] ?? 'unknown',
            json_encode($this->request->query),
            is_array($result['items'] ?? null) ? count($result['items']) : 0
        ));
        Response::success($result);
    }

    public function store(): void
    {
        $payload = $this->request->body;
        if (!isset($payload['mitra_id'])) {
            $payload['mitra_id'] = $this->request->user['id'] ?? null;
        }
        $result = $this->service->create($payload, $this->request->user);
        Response::success($result, 201);
    }

    public function update(int $id): void
    {
        $result = $this->service->update($id, $this->request->body, $this->request->user);
        Response::success($result);
    }
}
