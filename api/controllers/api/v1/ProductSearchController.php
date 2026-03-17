<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\ProductSearchService;

class ProductSearchController extends Controller
{
    private ProductSearchService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new ProductSearchService();
    }

    public function list(): void
    {
        $role = $this->request->user['role'] ?? '';
        $result = $this->service->search($role, $this->request->query);
        Response::success($result);
    }
}
