<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\BiddingService;

class BiddingController extends Controller
{
    private BiddingService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new BiddingService();
    }

    public function list(): void
    {
        $result = $this->service->list($this->request->user ?? [], $this->request->query ?? [], false);
        Response::success($result);
    }

    public function detail(int $id): void
    {
        $result = $this->service->detail($id, $this->request->user ?? [], false);
        Response::success($result);
    }

    public function offer(int $id): void
    {
        $payload = $this->request->body ?? [];
        $result = $this->service->submitOffer($id, $payload, $this->request->user ?? []);
        Response::success($result);
    }
}
