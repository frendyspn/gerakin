<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\PostService;

class PostController extends Controller
{
    private PostService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new PostService();
    }

    public function list(string $type): void
    {
        $result = $this->service->list($type, $this->request->query);
        Response::success($result);
    }

    public function detail(string $type, int $id): void
    {
        $result = $this->service->detail($type, $id);
        Response::success($result);
    }

    public function store(string $type): void
    {
        $result = $this->service->create($type, $this->request->body, $this->request->user ?? []);
        Response::success($result, 201);
    }

    public function update(string $type, int $id): void
    {
        $result = $this->service->update($type, $id, $this->request->body);
        Response::success($result);
    }

    public function destroy(string $type, int $id): void
    {
        $this->service->delete($type, $id);
        Response::success(['message' => 'Postingan berhasil dihapus']);
    }
}
