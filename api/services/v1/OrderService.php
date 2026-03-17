<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\TransactionRepository;
use App\Repositories\v1\UserMetaRepository;
use App\Services\v1\OrderAddressHelper;
use App\Utils\OrderStatus;

class OrderService
{
    private TransactionRepository $transactionRepository;
    private UserMetaRepository $metaRepository;

    public function __construct()
    {
        $this->transactionRepository = new TransactionRepository();
        $this->metaRepository = new UserMetaRepository();
    }

    public function list(array $user, array $query): array
    {
        $userId = (int) ($user['id'] ?? 0);
        if ($userId <= 0) {
            Response::error('Pengguna belum terautentikasi', 401);
        }

        $page = max(1, (int) ($query['page'] ?? 1));
        $perPage = max(1, min(30, (int) ($query['per_page'] ?? 10)));
        $group = $query['group'] ?? 'all';

        $filters = OrderStatus::getFilterCondition($group);
        $statusCodes = $filters['status'] ?? [];
        $paymentCodes = $filters['payment_status'] ?? [];

        $result = $this->transactionRepository->paginateByUser($userId, $page, $perPage, $statusCodes, $paymentCodes);
        $transactionIds = array_map(fn ($item) => (int) ($item['id'] ?? 0), $result['items']);
        $counts = $this->transactionRepository->countItemsByTransactions($transactionIds);

        $orders = array_map(fn ($order) => $this->serializeSummary($order, $counts[(int) ($order['id'] ?? 0)] ?? 0), $result['items']);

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

    public function detail(int $id, array $user): array
    {
        $userId = (int) ($user['id'] ?? 0);
        if ($userId <= 0) {
            Response::error('Pengguna belum terautentikasi', 401);
        }

        $order = $this->transactionRepository->find($id);
        if (!$order) {
            Response::error('Pesanan tidak ditemukan', 404);
        }
        $userRole = strtolower((string) ($user['role'] ?? ''));
        $isAdmin = in_array($userRole, ['admin_kga', 'super_admin'], true);
        $isKwardaAdmin = $userRole === 'admin_kwarda';
        if ($isKwardaAdmin) {
            $userKwardaId = (int) ($user['kwarda_id'] ?? 0);
            if (!$userKwardaId || (int) ($order['kwarda_id'] ?? 0) !== $userKwardaId) {
                Response::error('Akses ditolak', 403);
            }
        }
        if (!$isAdmin && !$isKwardaAdmin && (int) ($order['user_id'] ?? 0) !== $userId) {
            Response::error('Akses ditolak', 403);
        }

        $items = $this->transactionRepository->itemsForTransaction($id);
        $itemSummary = array_map(fn ($item) => $this->serializeItem($item), $items);

        $meta = $this->metaRepository->all($userId);
        $address = $this->resolveAddress($order, $user, $meta);

        $noteData = $this->parseNote($order['note'] ?? '');
        $timeline = OrderStatus::buildTimeline(
            $order['status'] ?? OrderStatus::ORDER_PENDING_KWARDA,
            [
                OrderStatus::ORDER_PENDING_KWARDA => $order['created_at'] ?? null,
                $order['status'] ?? OrderStatus::ORDER_PENDING_KWARDA => $order['updated_at'] ?? $order['created_at'] ?? null
            ]
        );

        return [
            'id' => (int) ($order['id'] ?? 0),
            'customerName' => $order['user_name'] ?? '',
            'customerEmail' => $order['user_email'] ?? '',
            'customerId' => (int) ($order['user_id'] ?? 0),
            'type' => $order['type'] ?? 'anggota',
            'number' => $order['code'] ?? null,
            'status' => $order['status'] ?? null,
            'statusLabel' => OrderStatus::getOrderLabel($order['status'] ?? ''),
            'paymentStatus' => $order['payment_status'] ?? null,
            'paymentStatusLabel' => OrderStatus::getPaymentLabel($order['payment_status'] ?? ''),
            'paymentMethod' => $order['payment_method'] ?? null,
            'kwardaId' => (int) ($order['kwarda_id'] ?? 0),
            'timeline' => $timeline,
            'items' => $itemSummary,
            'itemCount' => array_sum(array_column($itemSummary, 'quantity')),
            'subtotal' => (float) ($order['total_amount'] ?? 0),
            'total' => (float) ($order['total_amount'] ?? 0),
            'total_kga' => (float) ($order['total_kga'] ?? 0),
            'total_mitra' => (float) ($order['total_mitra'] ?? 0),
            'shippingAddress' => $address,
            'notes' => $noteData['notes'] ?? null,
            'rejectionNote' => $noteData['rejection_note'] ?? null,
            'invoiceId' => $order['id'],
            'createdAt' => $order['created_at'] ?? null,
            'updatedAt' => $order['updated_at'] ?? null
        ];
    }

    private function serializeSummary(array $order, int $itemCount): array
    {
        $noteData = $this->parseNote($order['note'] ?? '');
        return [
            'id' => (int) ($order['id'] ?? 0),
            'number' => $order['code'] ?? null,
            'status' => $order['status'] ?? null,
            'statusLabel' => OrderStatus::getOrderLabel($order['status'] ?? ''),
            'paymentStatus' => $order['payment_status'] ?? null,
            'paymentStatusLabel' => OrderStatus::getPaymentLabel($order['payment_status'] ?? ''),
            'itemCount' => $itemCount,
            'total' => (float) ($order['total_amount'] ?? 0),
            'invoiceId' => $order['id'],
            'paymentMethod' => $order['payment_method'] ?? null,
            'kwardaId' => (int) ($order['kwarda_id'] ?? 0),
            'createdAt' => $order['created_at'] ?? null,
            'updatedAt' => $order['updated_at'] ?? null,
            'rejectionNote' => $noteData['rejection_note'] ?? null
        ];
    }

    private function serializeItem(array $item): array
    {
        return [
            'productId' => (int) ($item['product_id'] ?? 0),
            'name' => $item['product_name'] ?? '',
            'quantity' => (int) ($item['qty'] ?? 0),
            'price' => (float) ($item['harga_kwarda'] ?? $item['harga_mitra'] ?? 0),
            'harga_kga' => (float) ($item['harga_kga'] ?? 0),
            'harga_mitra' => (float) ($item['harga_mitra'] ?? 0),
            'harga_kwarda' => (float) ($item['harga_kwarda'] ?? 0),
            'image' => $item['product_thumbnail'] ?? '',
            'variant' => null,
            'type' => $item['product_type'] ?? null
        ];
    }

    private function resolveAddress(array $order, array $user, array $meta): ?array
    {
        $note = $this->parseNote($order['note'] ?? '');
        if (!empty($note['address'])) {
            return $note['address'];
        }
        $addresses = OrderAddressHelper::buildAddressList($user, $meta);
        return $addresses[0] ?? null;
    }

    private function parseNote(string $note): array
    {
        $payload = ['notes' => null, 'address' => null, 'rejection_note' => null];
        if ($note === '') {
            return $payload;
        }
        $decoded = json_decode($note, true);
        if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
            return [
                'notes' => $decoded['notes'] ?? null,
                'address' => $decoded['address'] ?? null,
                'rejection_note' => $decoded['rejection_note'] ?? null
            ];
        }
        $payload['notes'] = $note;
        return $payload;
    }
}
