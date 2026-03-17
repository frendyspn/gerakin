<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\CheckoutService;

class CheckoutController extends Controller
{
    private CheckoutService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new CheckoutService();
    }

    public function info(): void
    {
        $result = $this->service->getInfo($this->request->user ?? []);
        Response::success($result);
    }

    public function store(): void
    {
        $result = $this->service->createOrder($this->request->user ?? [], $this->request->body ?? []);
        Response::success($result, 201);
    }
}
