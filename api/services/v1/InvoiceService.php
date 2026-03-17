<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\FinanceTransactionRepository;
use App\Repositories\v1\ProjectMitraRepository;
use App\Repositories\v1\TransactionRepository;
use App\Repositories\v1\MediaRepository;
use App\Utils\FileUploader;

class InvoiceService
{
    private FinanceTransactionRepository $financeTransactions;
    private ProjectMitraRepository $projectRepository;
    private TransactionRepository $transactionRepository;
    private MediaRepository $mediaRepository;
    private FileUploader $uploader;

    private const TYPE_ROLE_MAP = [
        'anggota_to_kwarda' => ['anggota', 'admin_kwarda', 'admin_kga', 'super_admin'],
        'kwarda_to_kga' => ['admin_kwarda', 'admin_kga', 'super_admin'],
        'kga_to_mitra' => ['admin_kga', 'super_admin', 'mitra'],
        'mitra_to_kga' => ['mitra', 'admin_kga', 'super_admin'],
        'umum_to_kga' => ['umum', 'admin_kga', 'super_admin']
    ];

    public function __construct()
    {
        $this->financeTransactions = new FinanceTransactionRepository();
        $this->projectRepository = new ProjectMitraRepository();
        $this->transactionRepository = new TransactionRepository();
        $this->mediaRepository = new MediaRepository();
        $this->uploader = new FileUploader();
    }

    private function ensureAccess(array $record, array $user): void
    {
        $role = strtolower((string) ($user['role'] ?? ''));
        $type = $record['type'] ?? '';
        $userId = (int) ($user['id'] ?? 0);
        $kwardaId = (int) ($user['kwarda_id'] ?? 0);

        if (!isset(self::TYPE_ROLE_MAP[$type]) || !in_array($role, self::TYPE_ROLE_MAP[$type], true)) {
            Response::error('Akses ditolak', 403);
        }

        if ($type === 'anggota_to_kwarda') {
            $isOwner = (int) ($record['user_id'] ?? 0) === $userId;
            $isKwardaAdmin = $role === 'admin_kwarda' && (int) ($record['kwarda_id'] ?? 0) === $kwardaId;
            if (!$isOwner && !$isKwardaAdmin && $role !== 'super_admin') {
                Response::error('Akses ditolak', 403);
            }
        }
        if ($type === 'kwarda_to_kga' && !in_array($role, ['admin_kga', 'super_admin'], true) && (int) ($record['kwarda_id'] ?? 0) !== $kwardaId) {
            Response::error('Akses ditolak', 403);
        }
        if ($type === 'mitra_to_kga' && !in_array($role, ['admin_kga', 'super_admin'], true) && (int) ($record['user_id'] ?? 0) !== $userId) {
            Response::error('Akses ditolak', 403);
        }
        if ($type === 'umum_to_kga') {
            $isOwner = (int) ($record['user_id'] ?? 0) === $userId;
            if (!in_array($role, ['admin_kga', 'super_admin'], true) && !$isOwner) {
                Response::error('Akses ditolak', 403);
            }
        }
        if ($type === 'kga_to_mitra' && $role === 'mitra' && (int) ($record['user_id'] ?? 0) !== $userId) {
            Response::error('Akses ditolak', 403);
        }
    }

    public function detail(int $id, array $user): array
    {
        if ($id <= 0) {
            Response::error('Invoice tidak ditemukan', 404);
        }
        $record = $this->financeTransactions->find($id);
        if (!$record) {
            Response::error('Invoice tidak ditemukan', 404);
        }
        $this->ensureAccess($record, $user);
        $record['items'] = [];
        $record['related'] = [];
        $type = $record['type'] ?? '';
        $projectId = (int) ($record['project_id'] ?? 0);
        $orderId = (int) ($record['order_id'] ?? 0);

        if ($type === 'kga_to_mitra' && $projectId > 0) {
            $project = $this->projectRepository->findWithRelations($projectId);
            $details = $this->projectRepository->fetchDetails($projectId);
            $record['related']['project'] = $project;
            $record['items'] = array_map(function ($row) {
                return [
                    'name' => $row['product_name'] ?? 'Produk',
                    'quantity' => (int) ($row['qty'] ?? 0),
                    'price' => (float) ($row['nominal'] ?? 0),
                    'subtotal' => (float) ($row['subtotal'] ?? 0)
                ];
            }, $details);
            $record['project_code'] = $project['id'] ?? null;
        } elseif ($orderId > 0) {
            $order = $this->transactionRepository->find($orderId);
            $orderItems = $this->transactionRepository->itemsForTransaction($orderId);
            $record['related']['order'] = $order;
            $record['items'] = array_map(function ($row) {
                $price = (float) ($row['harga_kwarda'] ?? $row['harga_mitra'] ?? 0);
                return [
                    'name' => $row['product_name'] ?? 'Produk',
                    'quantity' => (int) ($row['qty'] ?? 0),
                    'price' => $price,
                    'subtotal' => $price * (int) ($row['qty'] ?? 0)
                ];
            }, $orderItems);
            $record['order_code'] = $order['code'] ?? null;
        }

        $record['proofs'] = $this->buildProofs($record);

        return $record;
    }

    private function buildProofs(array $record): array
    {
        $raw = $record['uploads_document'] ?? '';
        $decoded = json_decode((string) $raw, true);
        $entries = $decoded['entries'] ?? $decoded ?? [];
        if (!is_array($entries)) {
            return [];
        }
        $proofs = [];
        $normalized = isAssoc($entries) && isset($entries['media_id']) ? [$entries] : $entries;
        foreach ($normalized as $entry) {
            if (!is_array($entry)) {
                continue;
            }
            $mediaId = (int) ($entry['media_id'] ?? 0);
            if ($mediaId <= 0) {
                continue;
            }
            $media = $this->mediaRepository->findById($mediaId);
            if (!$media) {
                continue;
            }
            $proofs[] = [
                'media_id' => $mediaId,
                'media' => $media,
                'note' => $entry['note'] ?? '',
                'user_id' => (int) ($entry['user_id'] ?? 0),
                'created_at' => $entry['created_at'] ?? null
            ];
        }
        return $proofs;
    }

    public function findByOrder(int $orderId, string $type, array $user): array
    {
        $record = $this->financeTransactions->findByOrder($orderId, $type);
        if (!$record) {
            return [];
        }
        $this->ensureAccess($record, $user);
        $record['proofs'] = $this->buildProofs($record);
        return $record;
    }

    public function list(array $user, array $query): array
    {
        $role = strtolower((string) ($user['role'] ?? ''));
        $type = trim((string) ($query['type'] ?? ''));
        if (!$type || !isset(self::TYPE_ROLE_MAP[$type])) {
            Response::error('Tipe invoice tidak dikenali', 422);
        }
        // super_admin dapat mengakses semua; lainnya mengikuti map
        if ($role !== 'super_admin' && !in_array($role, self::TYPE_ROLE_MAP[$type], true)) {
            Response::error('Akses ditolak', 403);
        }

        $page = max(1, (int) ($query['page'] ?? 1));
        $perPage = max(1, min(200, (int) ($query['per_page'] ?? 10)));
        $statusParam = strtolower(trim((string) ($query['status'] ?? 'unpaid')));
        $statusFilter = [];
        if ($statusParam === 'unpaid') {
            $statusFilter = ['unpaid'];
        } elseif ($statusParam === 'paid') {
            $statusFilter = ['paid'];
        }
        $month = (int) ($query['month'] ?? 0);
        $year = (int) ($query['year'] ?? 0);

        $filters = [
            'type' => $type,
            'status' => $statusFilter
        ];

        if ($type === 'anggota_to_kwarda') {
            $filters['user_id'] = (int) ($user['id'] ?? 0);
        } elseif ($type === 'kwarda_to_kga' && $role === 'admin_kwarda') {
            $filters['kwarda_id'] = (int) ($user['kwarda_id'] ?? 0);
        } elseif ($type === 'mitra_to_kga' && $role === 'mitra') {
            $filters['user_id'] = (int) ($user['id'] ?? 0);
        } elseif ($type === 'umum_to_kga' && $role === 'umum') {
            $filters['user_id'] = (int) ($user['id'] ?? 0);
        } elseif ($type === 'kga_to_mitra' && $role === 'mitra') {
            $filters['user_id'] = (int) ($user['id'] ?? 0);
        }
        if ($type === 'mitra_to_kga' && isset($query['user_id']) && (int) $query['user_id'] > 0 && in_array($role, ['admin_kga', 'super_admin', 'mitra'], true)) {
            $filters['user_id'] = (int) $query['user_id'];
        }
        if ($type === 'umum_to_kga' && isset($query['user_id']) && (int) $query['user_id'] > 0 && in_array($role, ['admin_kga', 'super_admin'], true)) {
            $filters['user_id'] = (int) $query['user_id'];
        }
        if ($month > 0 && $month <= 12) {
            $filters['month'] = $month;
        }
        if ($year > 0) {
            $filters['year'] = $year;
        }

        $result = $this->financeTransactions->paginate($page, $perPage, $filters);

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

    public function updateStatus(int $id, string $status, array $user): array
    {
        if ($id <= 0) {
            Response::error('Invoice tidak ditemukan', 404);
        }
        $record = $this->financeTransactions->find($id);
        if (!$record) {
            Response::error('Invoice tidak ditemukan', 404);
        }

        $role = strtolower((string) ($user['role'] ?? ''));
        // only super_admin or admin_kga can update kwarda_to_kga
        if (!in_array($role, ['super_admin', 'admin_kga'], true)) {
            Response::error('Akses ditolak', 403);
        }
        $type = $record['type'] ?? '';
        $updatableTypes = ['kwarda_to_kga', 'kga_to_mitra'];
        if (!in_array($type, $updatableTypes, true)) {
            Response::error('Hanya transaksi kwarda_to_kga atau kga_to_mitra yang dapat diperbarui di sini', 422);
        }

        $normalizedStatus = strtolower($status) === 'paid' ? 'paid' : 'unpaid';
        $payload = ['status' => $normalizedStatus];
        if ($normalizedStatus === 'paid') {
            $payload['paid_at'] = date('Y-m-d H:i:s');
        }
        $updated = $this->financeTransactions->update($id, $payload);

        return $updated ?? $record;
    }

    public function uploadProof(int $id, array $file, string $note, array $user): array
    {
        if ($id <= 0) {
            Response::error('Invoice tidak ditemukan', 404);
        }
        $record = $this->financeTransactions->find($id);
        if (!$record) {
            Response::error('Invoice tidak ditemukan', 404);
        }
        $this->ensureAccess($record, $user);

        $uploadedBy = (int) ($user['id'] ?? 0);
        $mediaData = $this->uploader->upload($file, $uploadedBy);
        if (stripos($mediaData['mime_type'] ?? '', 'image/') !== 0) {
            Response::error('Hanya gambar yang diizinkan untuk bukti transfer', 422);
        }
        $media = $this->mediaRepository->create($mediaData);

        $existingRaw = $record['uploads_document'] ?? '';
        $decoded = json_decode((string) $existingRaw, true);
        if (!is_array($decoded)) {
            $decoded = [];
        }
        if (!isset($decoded['entries']) || !is_array($decoded['entries'])) {
            $decoded['entries'] = [];
        }
        $decoded['entries'][] = [
            'media_id' => $media['id'],
            'note' => $note,
            'user_id' => $uploadedBy,
            'created_at' => date('Y-m-d H:i:s')
        ];

        $updatePayload = [
            'uploads_document' => json_encode($decoded),
            'status' => 'pending_verification',
            'user_verif_id' => null
        ];
        $this->financeTransactions->update($id, $updatePayload);

        return $this->detail($id, $user);
    }
}
