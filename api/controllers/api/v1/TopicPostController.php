<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\TopicPostService;

class TopicPostController extends Controller
{
    private TopicPostService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new TopicPostService();
    }

    public function list(string $slug): void
    {
        $result = $this->service->listBySlug($slug, $this->request->query);
        Response::success($result);
    }
}
