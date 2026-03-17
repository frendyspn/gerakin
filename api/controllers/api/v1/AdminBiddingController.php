<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\BiddingService;

class AdminBiddingController extends Controller
{
    private BiddingService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new BiddingService();
    }

    public function list(): void
    {
        $result = $this->service->list($this->request->user ?? [], $this->request->query ?? [], true);
        Response::success($result);
    }

    public function detail(int $id): void
    {
        $result = $this->service->detail($id, $this->request->user ?? [], true);
        Response::success($result);
    }

    public function accept(int $id): void
    {
        $result = $this->service->acceptOffer($id, $this->request->body ?? [], $this->request->user ?? []);
        Response::success($result);
    }

    public function close(int $id): void
    {
        $result = $this->service->closeBidding($id, $this->request->user ?? []);
        Response::success($result);
    }

    public function open(int $id): void
    {
        $result = $this->service->reopenBidding($id, $this->request->user ?? []);
        Response::success($result);
    }
}
