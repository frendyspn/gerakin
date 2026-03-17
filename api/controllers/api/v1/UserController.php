<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\UserService;

class UserController extends Controller
{
    private UserService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new UserService();
    }

    public function listAnggota(): void
    {
        $result = $this->service->listAnggota($this->request->query, $this->request->user ?? []);
        Response::success($result);
    }

    public function createAnggota(): void
    {
        $result = $this->service->createAnggota($this->request->body, $this->request->user ?? []);
        Response::success($result, 201);
    }

    public function detailAnggota(int $id): void
    {
        $result = $this->service->detailAnggota($id, $this->request->user ?? []);
        Response::success($result);
    }

    public function updateAnggota(int $id): void
    {
        $result = $this->service->updateAnggota($id, $this->request->body, $this->request->user ?? []);
        Response::success($result);
    }

    public function deleteAnggota(int $id): void
    {
        $result = $this->service->deleteAnggota($id, $this->request->user ?? []);
        Response::success($result);
    }

    public function listMitra(): void
    {
        $result = $this->service->listMitra($this->request->query);
        Response::success($result);
    }

    public function listUmum(): void
    {
        $result = $this->service->listUmum($this->request->query);
        Response::success($result);
    }

    public function createMitra(): void
    {
        $result = $this->service->createMitra($this->request->body);
        Response::success($result, 201);
    }

    public function createUmum(): void
    {
        $result = $this->service->createUmum($this->request->body);
        Response::success($result, 201);
    }

    public function detailMitra(int $id): void
    {
        $result = $this->service->detailMitra($id);
        Response::success($result);
    }

    public function detailUmum(int $id): void
    {
        $result = $this->service->detailUmum($id);
        Response::success($result);
    }

    public function updateMitra(int $id): void
    {
        $result = $this->service->updateMitra($id, $this->request->body);
        Response::success($result);
    }

    public function updateUmum(int $id): void
    {
        $result = $this->service->updateUmum($id, $this->request->body);
        Response::success($result);
    }

    public function deleteMitra(int $id): void
    {
        $result = $this->service->deleteMitra($id);
        Response::success($result);
    }

    public function deleteUmum(int $id): void
    {
        $result = $this->service->deleteUmum($id);
        Response::success($result);
    }

    public function listKwardaAdmin(): void
    {
        $result = $this->service->listKwardaAdmins($this->request->query);
        Response::success($result);
    }

    public function createKwardaAdmin(): void
    {
        $result = $this->service->createKwardaAdmin($this->request->body);
        Response::success($result, 201);
    }

    public function detailKwardaAdmin(int $id): void
    {
        $result = $this->service->detailKwardaAdmin($id);
        Response::success($result);
    }

    public function updateKwardaAdmin(int $id): void
    {
        $result = $this->service->updateKwardaAdmin($id, $this->request->body);
        Response::success($result);
    }

    public function deleteKwardaAdmin(int $id): void
    {
        $result = $this->service->deleteKwardaAdmin($id);
        Response::success($result);
    }

    public function listAdmin(): void
    {
        $result = $this->service->listAdmins($this->request->query);
        Response::success($result);
    }

    public function createAdmin(): void
    {
        $result = $this->service->createAdmin($this->request->body);
        Response::success($result, 201);
    }

    public function detailAdmin(int $id): void
    {
        $result = $this->service->detailAdmin($id);
        Response::success($result);
    }

    public function updateAdmin(int $id): void
    {
        $result = $this->service->updateAdmin($id, $this->request->body);
        Response::success($result);
    }

    public function deleteAdmin(int $id): void
    {
        $result = $this->service->deleteAdmin($id);
        Response::success($result);
    }

    public function activateUser(string $type, int $id): void
    {
        $result = $this->service->activateUser($id, $type, $this->request->user ?? []);
        Response::success($result);
    }

    public function suspendUser(string $type, int $id): void
    {
        $result = $this->service->suspendUser($id, $type, $this->request->user ?? []);
        Response::success($result);
    }
}
