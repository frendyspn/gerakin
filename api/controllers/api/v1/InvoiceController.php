<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\InvoiceService;

class InvoiceController extends Controller
{
    private InvoiceService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new InvoiceService();
    }

    public function list(): void
    {
        $result = $this->service->list($this->request->user ?? [], $this->request->query ?? []);
        Response::success($result);
    }

    public function detail(int $id): void
    {
        $result = $this->service->detail($id, $this->request->user ?? []);
        Response::success($result);
    }

    public function uploadProof(int $id): void
    {
        $file = $this->request->file('file');
        if (!$file || empty($file['tmp_name'])) {
            Response::error('File bukti tidak ditemukan', 422);
        }
        $note = (string) ($this->request->input('note') ?? '');
        $result = $this->service->uploadProof($id, $file, $note, $this->request->user ?? []);
        Response::success($result);
    }

    public function update(int $id): void
    {
        $payload = $this->request->body ?? [];
        $status = $payload['status'] ?? '';
        if (!$status) {
            Response::error('Status wajib diisi', 422);
        }
        $result = $this->service->updateStatus($id, (string) $status, $this->request->user ?? []);
        Response::success($result);
    }

    public function findByOrder(int $order_id): void
    {
        $type = (string) ($this->request->input('type') ?? '');
        if (!$order_id || !$type) {
            Response::error('Parameter tidak lengkap', 422);
        }
        $result = $this->service->findByOrder($order_id, $type, $this->request->user ?? []);
        Response::success($result ?? []);
    }
}
