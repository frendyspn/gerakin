<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\TopicService;

class TopicController extends Controller
{
    private TopicService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new TopicService();
    }

    public function list(): void
    {
        $result = $this->service->list($this->request->query);
        Response::success($result);
    }
}
