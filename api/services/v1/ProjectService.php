<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\ProjectMitraRepository;
use App\Repositories\v1\TransactionRepository;
use App\Repositories\v1\ProductKwardaRepository;
use App\Repositories\v1\RecordRepository;
use App\Repositories\v1\FinanceTransactionRepository;
use App\Utils\OrderStatus;

class ProjectService
{
    private ProjectMitraRepository $projectRepository;
    private TransactionRepository $transactionRepository;
    private ProductKwardaRepository $productKwardaRepository;
    private RecordRepository $recordRepository;
    private FinanceTransactionRepository $financeTransactionRepository;

    private const ACTIVE_STATUSES = ['waiting', 'pengerjaan', 'dikirim'];

    public function __construct()
    {
        $this->projectRepository = new ProjectMitraRepository();
        $this->transactionRepository = new TransactionRepository();
        $this->productKwardaRepository = new ProductKwardaRepository();
        $this->recordRepository = new RecordRepository();
        $this->financeTransactionRepository = new FinanceTransactionRepository();
    }

    public function list(array $user, array $query): array
    {
        $role = strtolower((string) ($user['role'] ?? ''));
        $userId = (int) ($user['id'] ?? 0);
        $kwardaId = (int) ($user['kwarda_id'] ?? 0);

        $page = max(1, (int) ($query['page'] ?? 1));
        $perPage = max(1, min(30, (int) ($query['per_page'] ?? 10)));
        $statusFilter = $query['status'] ?? null;

        $filters = [];
        // Role based scope
        if (in_array($role, ['super_admin', 'admin_kga'], true)) {
            // all projects
        } elseif ($role === 'admin_kwarda') {
            $filters['kwarda_id'] = $kwardaId;
            $filters['detail_status_in'] = ['dikirim'];
        } elseif ($role === 'mitra') {
            $filters['mitra_id'] = $userId;
        } else {
            Response::error('Akses ditolak', 403);
        }

        if ($statusFilter === 'done') {
            $filters['status_in'] = ['done'];
        } else {
            // default active
            $filters['status_in'] = self::ACTIVE_STATUSES;
        }

        $result = $this->projectRepository->paginate($page, $perPage, $filters);
        return [
            'items' => $result['items'],
            'meta' => [
                'page' => $result['page'],
                'per_page' => $result['per_page'],
                'total' => $result['total'],
                'total_pages' => max(1, (int) ceil($result['total'] / max(1, $result['per_page'])))
            ]
        ];
    }

    public function detail(int $id, array $user): array
    {
        $role = strtolower((string) ($user['role'] ?? ''));
        $userId = (int) ($user['id'] ?? 0);
        $kwardaId = (int) ($user['kwarda_id'] ?? 0);

        $project = $this->projectRepository->findWithRelations($id);
        if (!$project) {
            Response::error('Project tidak ditemukan', 404);
        }

        if (!in_array($role, ['super_admin', 'admin_kga'], true)) {
            if ($role === 'admin_kwarda' && (int) ($project['kwarda_id'] ?? 0) !== $kwardaId) {
                Response::error('Akses ditolak', 403);
            }
            if ($role === 'mitra' && (int) ($project['mitra_id'] ?? 0) !== $userId) {
                Response::error('Akses ditolak', 403);
            }
        }

        $details = $this->projectRepository->fetchDetails($id);

        return [
            'project' => $project,
            'details' => $details
        ];
    }

    public function updateDetailStatus(int $projectId, int $detailId, string $targetStatus, array $user): array
    {
        $role = strtolower((string) ($user['role'] ?? ''));
        $userId = (int) ($user['id'] ?? 0);
        $kwardaId = (int) ($user['kwarda_id'] ?? 0);

        $project = $this->projectRepository->findWithRelations($projectId);
        if (!$project) {
            Response::error('Project tidak ditemukan', 404);
        }

        // Authorization
        if (!in_array($role, ['super_admin', 'admin_kga'], true)) {
            if ($role === 'admin_kwarda' && (int) ($project['kwarda_id'] ?? 0) !== $kwardaId) {
                Response::error('Akses ditolak', 403);
            }
            if ($role === 'mitra' && (int) ($project['mitra_id'] ?? 0) !== $userId) {
                Response::error('Akses ditolak', 403);
            }
        }

        $detail = $this->projectRepository->findDetail($detailId);
        if (!$detail || (int) ($detail['project_mitra_id'] ?? 0) !== $projectId) {
            Response::error('Detail project tidak ditemukan', 404);
        }

        $current = strtolower((string) ($detail['status'] ?? ''));
        $next = strtolower($targetStatus);

        // Transition rules
        if ($role === 'mitra') {
            if ($current === 'waiting' && $next !== 'pengerjaan') {
                Response::error('Transisi tidak valid', 422);
            }
            if ($current === 'pengerjaan' && $next !== 'dikirim') {
                Response::error('Transisi tidak valid', 422);
            }
            if (!in_array($current, ['waiting', 'pengerjaan'], true)) {
                Response::error('Status tidak dapat diubah', 422);
            }
        } elseif ($role === 'admin_kwarda') {
            if ($current === 'dikirim' && $next !== 'done') {
                Response::error('Transisi tidak valid', 422);
            }
            if ($current !== 'dikirim') {
                Response::error('Status tidak dapat diubah', 422);
            }
        } elseif (!in_array($role, ['super_admin', 'admin_kga'], true)) {
            Response::error('Akses ditolak', 403);
        }

        $this->projectRepository->updateDetailStatus($detailId, $next);
        $newProjectStatus = $this->projectRepository->syncProjectStatus($projectId);

        if ($newProjectStatus === 'done') {
            $orderId = (int) ($project['order_id'] ?? 0);
            if ($orderId > 0) {
                $shipping = strtolower((string) ($project['pengiriman'] ?? ''));
                $nextOrderStatus = $shipping === 'diantar' ? OrderStatus::ORDER_IN_TRANSIT : OrderStatus::ORDER_AWAITING_PICKUP;
                $this->transactionRepository->updateStatus($orderId, $nextOrderStatus);
            }
            // update record status untuk project
            $this->recordRepository->updateByProject($projectId, ['status' => 'belum_terbayar']);
            // catat kewajiban kwarda ke KGA menggunakan total_kga dari order
            $this->createKwardaToKgaTransaction($projectId, $project);
            // create finance transaction for mitra payout tracking
            $this->createMitraTransaction($projectId, $project);
        }

        // Update stok kwarda ketika status detail dikonfirmasi selesai oleh admin_kwarda
        if ($role === 'admin_kwarda' && $next === 'done') {
            $productId = (int) ($detail['product_id'] ?? 0);
            $kwarda = (int) ($project['kwarda_id'] ?? 0);
            $qty = (int) ($detail['qty'] ?? 0);
            if ($productId > 0 && $kwarda > 0 && $qty > 0) {
                $existing = $this->productKwardaRepository->findByProductAndKwarda($productId, $kwarda);
                if ($existing) {
                    $stokAkhir = (int) ($existing['stok_akhir'] ?? 0) + $qty;
                    $this->productKwardaRepository->update((int) ($existing['id'] ?? 0), [
                        'stok_akhir' => $stokAkhir,
                        'stok_masuk' => (int) ($existing['stok_masuk'] ?? 0) + $qty,
                        'updated_at' => date('Y-m-d H:i:s')
                    ]);
                } else {
                    $this->productKwardaRepository->create([
                        'product_id' => $productId,
                        'kwarda_id' => $kwarda,
                        'stok_akhir' => $qty,
                        'stok_masuk' => $qty,
                        'stok_keluar' => 0,
                        'updated_at' => date('Y-m-d H:i:s')
                    ]);
                }
            }
        }

        return [
            'message' => 'Status diperbarui',
            'detail_status' => $next,
            'project_status' => $newProjectStatus
        ];
    }

    private function createKwardaToKgaTransaction(int $projectId, array $project): void
    {
        $orderId = (int) ($project['order_id'] ?? 0);
        if ($orderId <= 0) {
            return;
        }

        $order = $this->transactionRepository->find($orderId);
        if (!$order) {
            return;
        }

        $totalKga = (float) ($order['total_kga'] ?? $order['total_amount'] ?? 0);
        $kwardaId = (int) ($project['kwarda_id'] ?? $order['kwarda_id'] ?? 0);

        $existing = $this->financeTransactionRepository->findByOrder($orderId, 'kwarda_to_kga');
        if ($existing && isset($existing['id'])) {
            // koreksi nominal jika sebelumnya memakai sumber lain
            if ($totalKga > 0 && (float) ($existing['total'] ?? 0) !== $totalKga) {
                $this->financeTransactionRepository->update((int) $existing['id'], [
                    'total' => $totalKga
                ]);
            }
            return;
        }

        $this->financeTransactionRepository->create([
            'code' => $this->generateFinanceCode(),
            'type' => 'kwarda_to_kga',
            'user_id' => null,
            'kwarda_id' => $kwardaId > 0 ? $kwardaId : null,
            'user_verif_id' => null,
            'total' => $totalKga > 0 ? $totalKga : 0,
            'status' => 'unpaid',
            'order_id' => $orderId,
            'project_id' => $projectId,
            'notes' => $project['kode_bidding'] ?? $project['order_code'] ?? null,
        ]);
    }

    private function createMitraTransaction(int $projectId, array $project): void
    {
        $mitraId = (int) ($project['mitra_id'] ?? 0);
        if ($mitraId <= 0) {
            return;
        }

        $existing = $this->financeTransactionRepository->findByProject($projectId, 'kga_to_mitra');
        if ($existing) {
            return;
        }

        $orderId = (int) ($project['order_id'] ?? 0);
        $kwardaId = (int) ($project['kwarda_id'] ?? 0);
        $total = (float) ($project['total_nominal'] ?? 0);
        $this->financeTransactionRepository->create([
            'code' => $this->generateFinanceCode(),
            'type' => 'kga_to_mitra',
            'user_id' => $mitraId,
            'kwarda_id' => $kwardaId > 0 ? $kwardaId : null,
            'user_verif_id' => null,
            'total' => $total > 0 ? $total : 0,
            'status' => 'unpaid',
            'order_id' => $orderId > 0 ? $orderId : null,
            'project_id' => $projectId,
            'notes' => $project['kode_bidding'] ?? null,
        ]);
    }

    private function generateFinanceCode(): string
    {
        try {
            $nonce = strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));
        } catch (\Throwable $th) {
            $nonce = strtoupper(substr(bin2hex((string) time()), 0, 6));
        }

        return 'TRX-' . $nonce . '-' . date('YmdHis');
    }
}
