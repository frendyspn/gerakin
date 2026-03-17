<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\ProductRepository;
use App\Repositories\v1\TransactionRepository;
use App\Repositories\v1\UserMetaRepository;
use App\Services\v1\OrderAddressHelper;
use App\Utils\OrderStatus;

class CheckoutService
{
    private UserMetaRepository $metaRepository;
    private TransactionRepository $transactionRepository;
    private ProductRepository $productRepository;

    public function __construct()
    {
        $this->metaRepository = new UserMetaRepository();
        $this->transactionRepository = new TransactionRepository();
        $this->productRepository = new ProductRepository();
    }

    public function getInfo(array $user): array
    {
        $userId = (int) ($user['id'] ?? 0);
        $meta = $userId > 0 ? $this->metaRepository->all($userId) : [];
        $userRole = strtolower((string) ($user['role'] ?? 'anggota'));
        $addresses = OrderAddressHelper::buildAddressList($user, $meta);
        $kwarda = $userRole === 'mitra' ? null : $this->mapKwarda(OrderAddressHelper::resolveKwarda($user));

        return [
            'addresses' => array_values($addresses),
            'kwarda' => $kwarda,
            'userRole' => $userRole
        ];
    }

    public function createOrder(array $user, array $payload): array
    {
        $userId = (int) ($user['id'] ?? 0);
        if ($userId <= 0) {
            Response::error('Pengguna belum terautentikasi', 401);
        }

        $meta = $this->metaRepository->all($userId);
        $addresses = OrderAddressHelper::buildAddressList($user, $meta);
        $selectedId = $payload['addressId'] ?? $payload['selectedAddressId'] ?? null;
        $address = OrderAddressHelper::findAddressById($addresses, $selectedId);
        if (!$address) {
            Response::error('Alamat pengiriman tidak valid', 422);
        }

        $items = $this->prepareItems($payload['items'] ?? []);
        if (!$items) {
            Response::error('Keranjang masih kosong', 422);
        }

        $subtotal = array_reduce($items, fn ($carry, $item) => $carry + ($item['qty'] * $item['harga_kwarda']), 0.0);
        $totalKga = array_reduce($items, fn ($carry, $item) => $carry + ($item['qty'] * $item['harga_kga']), 0.0);
        $totalMitra = array_reduce($items, fn ($carry, $item) => $carry + ($item['qty'] * $item['harga_mitra']), 0.0);
        $noteContent = [
            'notes' => trim((string) ($payload['notes'] ?? '')),
            'address' => $address
        ];

        $roleLower = strtolower((string) ($user['role'] ?? ''));
        $stateStatus = OrderStatus::ORDER_PENDING_KWARDA;
        if ($roleLower === 'mitra' || $roleLower === 'umum') {
            // Untuk mitra & umum, tidak perlu menunggu kwarda
            $stateStatus = OrderStatus::ORDER_PENDING_KGA;
        }

        $transactionData = [
            'code' => $this->generateTransactionCode(),
            'type' => $user['role'] ?? 'anggota',
            'user_id' => $userId,
            'kwarda_id' => (int) ($user['kwarda_id'] ?? 0),
            'total_amount' => max(0, $subtotal),
            'total_kga' => max(0, $totalKga),
            'total_mitra' => max(0, $totalMitra),
            'pengiriman' => $address['type'] === 'pickup' ? 'diambil' : 'diantar',
            'payment_method' => $payload['paymentMethod'] ?? 'transfer',
            'payment_status' => OrderStatus::PAYMENT_PENDING,
            'status' => $stateStatus,
            'note' => json_encode($noteContent, JSON_UNESCAPED_UNICODE)
        ];

        $transaction = $this->transactionRepository->createTransaction($transactionData);
        $this->transactionRepository->insertItems((int) $transaction['id'], $items);

        return [
            'order' => $transaction,
            'items' => $items,
            'totals' => [
                'subtotal' => $subtotal,
                'total' => $subtotal
            ],
            'address' => $address
        ];
    }


    private function prepareItems(array $items): array
    {
        $normalized = [];
        $productIds = array_unique(
            array_filter(
                array_map(fn ($item) => (int) ($item['productId'] ?? $item['id'] ?? 0), $items),
                fn ($id) => $id > 0
            )
        );

        $productMap = [];
        if ($productIds) {
            foreach ($this->productRepository->findByIds($productIds) as $product) {
                $productMap[(int) ($product['id'] ?? 0)] = $product;
            }
        }

        foreach ($items as $item) {
            $productId = (int) ($item['productId'] ?? $item['id'] ?? 0);
            if ($productId <= 0) {
                continue;
            }
            if (!isset($productMap[$productId])) {
                Response::error('Produk tidak ditemukan dalam katalog.', 422);
            }
            $qty = max(1, (int) ($item['quantity'] ?? $item['qty'] ?? 1));
            $price = (float) ($item['price'] ?? $item['harga'] ?? $productMap[$productId]['harga_kwarda'] ?? 0);
            if ($price <= 0) {
                continue;
            }
            $normalized[] = [
                'product_id' => $productId,
                'qty' => $qty,
                'harga_kwarda' => $price,
                'harga_kga' => (float) ($productMap[$productId]['harga_kga'] ?? $price),
                'harga_mitra' => (float) ($productMap[$productId]['harga_mitra'] ?? $price),
            ];
        }

        return $normalized;
    }

    private function generateTransactionCode(): string
    {
        try {
            $nonce = strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));
        } catch (\Throwable $th) {
            $nonce = strtoupper(substr(bin2hex((string) time()), 0, 6));
        }
        return 'ORD-' . $nonce . '-' . date('YmdHis');
    }

    private function mapKwarda(?array $record): ?array
    {
        if (!$record) {
            return null;
        }

        return [
            'officeName' => $record['nama_kwarda'] ?? null,
            'nama' => $record['nama_kwarda'] ?? null,
            'address' => $record['alamat_kantor'] ?? null,
            'phone' => $record['nomor_kontak'] ?? null,
            'email' => $record['email_kantor'] ?? null,
            'contactPerson' => 'Pelayanan Anggota',
            'serviceHours' => null,
            'mapLink' => null
        ];
    }
}
