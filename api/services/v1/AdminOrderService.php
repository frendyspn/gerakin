<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\TransactionRepository;
use App\Utils\OrderStatus;

class AdminOrderService
{
    private TransactionRepository $transactionRepository;

    public function __construct()
    {
        $this->transactionRepository = new TransactionRepository();
    }

    public function list(array $user, array $query): array
    {
        $page = max(1, (int) ($query['page'] ?? 1));
        $perPage = max(1, min(30, (int) ($query['per_page'] ?? 10)));
        $group = $query['group'] ?? 'all';
        $search = trim((string) ($query['search'] ?? ''));
        $statusParam = trim((string) ($query['status'] ?? ''));
        $paymentParam = trim((string) ($query['payment_status'] ?? ''));
        $typeParam = strtolower(trim((string) ($query['type'] ?? '')));
        $explicitStatuses = [];
        if ($statusParam !== '') {
            $explicitStatuses = array_values(array_filter(array_map('trim', explode(',', $statusParam))));
        }
        $explicitPayment = [];
        if ($paymentParam !== '') {
            $explicitPayment = array_values(array_filter(array_map('trim', explode(',', $paymentParam))));
        }
        $explicitType = null;
        if ($typeParam && in_array($typeParam, ['anggota', 'mitra', 'umum'], true)) {
            $explicitType = $typeParam;
        }

        $filters = OrderStatus::getFilterCondition($group);
        $userRole = strtolower((string) ($user['role'] ?? ''));
        if ($userRole === 'admin_kwarda') {
            $filters['kwarda_id'] = (int) ($user['kwarda_id'] ?? 0);
        }
        if ($explicitStatuses) {
            $filters['status'] = $explicitStatuses;
        }
        if ($explicitPayment) {
            $filters['payment_status'] = $explicitPayment;
        }
        if ($explicitType !== null) {
            $filters['type'] = $explicitType;
        }

        if (isset($query['kwarda_id']) && $query['kwarda_id'] && !isset($filters['kwarda_id'])) {
            $filters['kwarda_id'] = (int) $query['kwarda_id'];
        }

        $result = $this->transactionRepository->paginateAll($page, $perPage, [
            'status' => $filters['status'] ?? [],
            'payment_status' => $filters['payment_status'] ?? [],
            'search' => $search,
            'kwarda_id' => $filters['kwarda_id'] ?? null,
            'type' => $filters['type'] ?? null
        ]);

        $orders = array_map(fn ($order) => $this->serializeOrder($order), $result['items']);

        return [
            'items' => $orders,
            'meta' => [
                'page' => $result['page'],
                'per_page' => $result['per_page'],
                'total' => $result['total'],
                'total_pages' => max(1, (int) ceil($result['total'] / max(1, $result['per_page'])))
            ]
        ];
    }

    public function updateStatus(int $id, array $payload): array
    {
        $order = $this->transactionRepository->find($id);
        if (!$order) {
            Response::error('Pesanan tidak ditemukan', 404);
        }

        $statuses = [];
        if (isset($payload['status'])) {
            $statuses['status'] = $payload['status'];
        }
        if (isset($payload['paymentStatus'])) {
            $statuses['payment_status'] = $payload['paymentStatus'];
        }

        if (!$statuses) {
            Response::error('Tidak ada perubahan status yang dikirim', 422);
        }

        $statuses['updated_at'] = date('Y-m-d H:i:s');
        $updated = $this->transactionRepository->updateTransaction($id, $statuses);
        return $this->serializeOrder($updated);
    }

    private function serializeOrder(array $order): array
    {
        return [
            'id' => (int) ($order['id'] ?? 0),
            'customerName' => $order['user_name'] ?? '',
            'number' => $order['code'] ?? null,
            'status' => $order['status'] ?? null,
            'statusLabel' => OrderStatus::getOrderLabel($order['status'] ?? ''),
            'paymentStatus' => $order['payment_status'] ?? null,
            'paymentStatusLabel' => OrderStatus::getPaymentLabel($order['payment_status'] ?? ''),
            'total' => (float) ($order['total_amount'] ?? 0),
            'paymentMethod' => $order['payment_method'] ?? null,
            'createdAt' => $order['created_at'] ?? null,
            'note' => $order['note'] ?? null
        ];
    }
}
