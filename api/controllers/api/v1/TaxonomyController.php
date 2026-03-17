<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\TaxonomyService;

class TaxonomyController extends Controller
{
    private TaxonomyService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new TaxonomyService();
    }

    public function list(string $taxonomy): void
    {
        $query = $this->request->query;
        $result = $this->service->list($taxonomy, $query);
        Response::success($result);
    }

    public function detail(string $taxonomy, int $id): void
    {
        $result = $this->service->detail($taxonomy, $id);
        Response::success($result);
    }

    public function store(string $taxonomy): void
    {
        $result = $this->service->create($taxonomy, $this->request->body);
        Response::success($result, 201);
    }

    public function update(string $taxonomy, int $id): void
    {
        $result = $this->service->update($taxonomy, $id, $this->request->body);
        Response::success($result);
    }

    public function destroy(string $taxonomy, int $id): void
    {
        $this->service->delete($taxonomy, $id);
        Response::success(['message' => 'Taxonomy berhasil dihapus']);
    }
}
