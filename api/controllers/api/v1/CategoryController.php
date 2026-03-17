<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\CategoryService;

class CategoryController extends Controller
{
    private CategoryService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new CategoryService();
    }

    public function list(): void
    {
        $role = $this->request->user['role'] ?? '';
        $result = $this->service->list($role, $this->request->query);
        Response::success($result);
    }
}
