<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\HomepageService;

class HomepageController extends Controller
{
    private HomepageService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new HomepageService();
    }

    public function index(): void
    {
        $data = $this->service->loadHomepageData($this->request->user ?? null);
        Response::success($data);
    }
}
