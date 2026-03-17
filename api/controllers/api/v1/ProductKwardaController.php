<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\ProductKwardaService;

class ProductKwardaController extends Controller
{
    private ProductKwardaService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new ProductKwardaService();
    }

    public function list(): void
    {
        $query = $this->request->query;
        if (!isset($query['kwarda_id']) && isset($this->request->user['kwarda_id'])) {
            $kwardaId = (int) $this->request->user['kwarda_id'];
            if ($kwardaId > 0) {
                $query['kwarda_id'] = $kwardaId;
            }
        }
        $result = $this->service->list($query);
        Response::success($result);
    }

    public function update(int $id): void
    {
        $result = $this->service->update($id, $this->request->body);
        Response::success($result);
    }

    public function store(): void
    {
        $payload = $this->request->body;
        if (!isset($payload['kwarda_id']) && isset($this->request->user['kwarda_id'])) {
            $payload['kwarda_id'] = $this->request->user['kwarda_id'];
        }
        $result = $this->service->create($payload);
        Response::success($result, 201);
    }

    public function destroy(int $id): void
    {
        $this->service->delete($id);
        Response::success(['message' => 'Harga berhasil dihapus']);
    }
}
