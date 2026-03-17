<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\ProductService;

class ProductController extends Controller
{
    private ProductService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new ProductService();
    }

    public function list(string $type): void
    {
        $query = array_merge(['type' => $type], $this->request->query);
        $result = $this->service->list($query);
        Response::success($result);
    }

    public function detail(string $type, int $id): void
    {
        $result = $this->service->detail($id);
        Response::success($result);
    }

    public function store(string $type): void
    {
        $payload = array_merge($this->request->body, ['type' => $type]);
        $user = $this->request->user ?? [];
        $result = $this->service->create($payload, $user);
        Response::success($result, 201);
    }

    public function update(string $type, int $id): void
    {
        $payload = array_merge($this->request->body, ['type' => $type]);
        $result = $this->service->update($id, $payload);
        Response::success($result);
    }

    public function destroy(string $type, int $id): void
    {
        $this->service->delete($id);
        Response::success(['message' => 'Produk berhasil dihapus']);
    }
}
