<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\KwardaService;

class KwardaController extends Controller
{
    private KwardaService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new KwardaService();
    }

    public function index(): void
    {
        $role = $this->request->user['role'] ?? null;
        $result = $this->service->list($this->request->query, $role);
        Response::success(['items' => $result]);
    }

    public function store(): void
    {
        $result = $this->service->create($this->request->body);
        Response::success($result, 201);
    }

    public function show(int $id): void
    {
        $result = $this->service->detail($id);
        Response::success($result);
    }

    public function update(int $id): void
    {
        $result = $this->service->update($id, $this->request->body);
        Response::success($result);
    }

    public function delete(int $id): void
    {
        $result = $this->service->delete($id);
        Response::success($result);
    }
}
