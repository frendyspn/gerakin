<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\SettingService;

class SettingController extends Controller
{
    private SettingService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new SettingService();
    }

    public function homeHero(): void
    {
        $data = $this->service->getHomeHero();
        Response::success($data);
    }

    public function organization(): void
    {
        $data = $this->service->getOrganizationProfile($this->request->user ?? []);
        Response::success($data);
    }

    public function updateHomeHero(): void
    {
        $data = $this->service->updateHomeHero($this->request->body ?? []);
        Response::success($data);
    }

    public function updateOrganization(): void
    {
        $data = $this->service->updateOrganizationProfile($this->request->user ?? [], $this->request->body ?? []);
        Response::success($data);
    }
}
