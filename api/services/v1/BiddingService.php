<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\BiddingRepository;
use App\Repositories\v1\ProjectMitraRepository;
use App\Repositories\v1\TransactionRepository;
use App\Repositories\v1\RecordRepository;
use App\Utils\OrderStatus;

class BiddingService
{
    private BiddingRepository $biddingRepository;
    private TransactionRepository $transactionRepository;
    private ProjectMitraRepository $projectMitraRepository;
    private RecordRepository $recordRepository;

    public function __construct()
    {
        $this->biddingRepository = new BiddingRepository();
        $this->transactionRepository = new TransactionRepository();
        $this->projectMitraRepository = new ProjectMitraRepository();
        $this->recordRepository = new RecordRepository();
    }

    public function list(array $user, array $query, bool $isAdmin = false): array
    {
        $page = max(1, (int) ($query['page'] ?? 1));
        $perPage = max(1, min(30, (int) ($query['per_page'] ?? 12)));
        $role = strtolower((string) ($user['role'] ?? ''));
        $userId = (int) ($user['id'] ?? 0);

        $filters = [];
        if (!empty($query['status'])) {
            $filters['status'] = $query['status'];
        }
        if (!empty($query['search'])) {
            $filters['search'] = $query['search'];
        }
        if ($isAdmin && $role === 'admin_kga') {
            $filters['kwarda_id'] = (int) ($user['kwarda_id'] ?? 0);
        }
        if (!$isAdmin && $role === 'mitra') {
            $filters['status'] = $filters['status'] ?? 'open';
        }

        $result = $this->biddingRepository->paginate($page, $perPage, $filters);
        $biddingIds = array_map(fn ($row) => (int) ($row['id'] ?? 0), $result['items']);
        $userOffers = $this->biddingRepository->findUserOffers($userId, $biddingIds);
        $items = array_map(function ($row) use ($userOffers) {
            $item = $this->serializeListItem($row);
            $item['hasBid'] = isset($userOffers[(int) ($row['id'] ?? 0)]);
            return $item;
        }, $result['items']);

        return [
            'items' => $items,
            'meta' => [
                'page' => $result['page'],
                'per_page' => $result['per_page'],
                'total' => $result['total'],
                'total_pages' => max(1, (int) ceil($result['total'] / max(1, $result['per_page'])))
            ]
        ];
    }

    public function detail(int $id, array $user, bool $isAdmin = false): array
    {
        $record = $this->biddingRepository->findDetail($id);
        if (!$record) {
            Response::error('Bidding tidak ditemukan', 404);
        }

        $role = strtolower((string) ($user['role'] ?? ''));
        $userId = (int) ($user['id'] ?? 0);
        $status = strtolower((string) ($record['status'] ?? ''));

        $items = $this->transactionRepository->itemsForTransaction((int) ($record['order_id'] ?? 0));
        $offers = $this->biddingRepository->fetchOffers((int) ($record['id'] ?? 0));
        $userOffer = $this->biddingRepository->findOfferByMitra((int) ($record['id'] ?? 0), $userId);
        if ($userOffer) {
            $userOffer['items'] = $this->parseOfferItems($userOffer['items'] ?? '[]');
        }

        return [
            'id' => (int) ($record['id'] ?? 0),
            'kode' => $record['kode_bidding'] ?? null,
            'status' => $record['status'] ?? null,
            'deadline' => $record['deadline'] ?? null,
            'description' => $record['description'] ?? null,
            'transaction' => [
                'id' => (int) ($record['order_id'] ?? 0),
                'code' => $record['transaction_code'] ?? null,
                'type' => $record['transaction_type'] ?? null,
                'status' => $record['transaction_status'] ?? null,
                'total' => (float) ($record['total_amount'] ?? 0),
                'total_mitra' => (float) ($record['total_mitra'] ?? 0),
                'note' => $record['transaction_note'] ?? null,
                'kwarda_id' => (int) ($record['kwarda_id'] ?? 0)
            ],
            'kwarda' => [
                'id' => (int) ($record['kwarda_id'] ?? 0),
                'name' => $record['nama_kwarda'] ?? null,
                'email' => $record['email_kantor'] ?? null,
                'phone' => $record['nomor_kontak'] ?? null,
                'address' => $record['alamat_kantor'] ?? null
            ],
            'kga' => null,
            'items' => array_map([$this, 'serializeTransactionItem'], $items),
            'offers' => array_map([$this, 'serializeOffer'], $offers),
            'hasBid' => !empty($userOffer),
            'userOffer' => $userOffer ?: null
        ];
    }

    public function submitOffer(int $id, array $payload, array $user): array
    {
        $userId = (int) ($user['id'] ?? 0);
        if ($userId <= 0) {
            Response::error('Pengguna tidak valid', 401);
        }
        $role = strtolower((string) ($user['role'] ?? ''));
        if ($role !== 'mitra') {
            Response::error('Akses penawaran hanya untuk mitra', 403);
        }
        $record = $this->biddingRepository->find($id);
        if (!$record) {
            Response::error('Bidding tidak ditemukan', 404);
        }
        if (strtolower((string) ($record['status'] ?? '')) !== 'open') {
            Response::error('Bidding sudah ditutup', 403);
        }
        $existing = $this->biddingRepository->findOfferByMitra($id, $userId);

        $itemsPayload = $payload['items'] ?? [];
        if (!is_array($itemsPayload)) {
            $itemsPayload = [];
        }
        if ($itemsPayload && array_keys($itemsPayload) !== range(0, count($itemsPayload) - 1)) {
            $itemsPayload = array_values($itemsPayload);
        }

        $hasValidItem = false;
        $normalizedItems = [];
        foreach ($itemsPayload as $item) {
            $stock = (int) ($item['stock'] ?? 0);
            $eta = (int) ($item['eta'] ?? 0);
            $productId = (int) ($item['product_id'] ?? 0);
            if ($stock > 0 && $eta > 0 && $productId > 0) {
                $hasValidItem = true;
                $normalizedItems[] = [
                    'product_id' => $productId,
                    'stock' => $stock,
                    'eta' => $eta
                ];
            }
        }

        if (!$hasValidItem) {
            if ($existing) {
                $this->biddingRepository->deleteOfferByMitra($id, $userId);
                return [
                    'message' => 'Penawaran dihapus'
                ];
            }
            Response::error('Stok dan estimasi hari wajib diisi', 422);
        }

        $data = [
            'bidding_id' => $id,
            'mitra_id' => $userId,
            'items' => json_encode($normalizedItems),
            'status' => 'waiting'
        ];

        if ($existing) {
            $offer = $this->biddingRepository->updateOffer((int) ($existing['id'] ?? 0), $data);
            return [
                'message' => 'Penawaran diperbarui',
                'offer' => $offer
            ];
        }

        $offer = $this->biddingRepository->createOffer($data);

        return [
            'message' => 'Penawaran berhasil dikirim',
            'offer' => $offer
        ];
    }

    public function acceptOffer(int $biddingId, array $payload, array $user): array
    {
        $role = strtolower((string) ($user['role'] ?? ''));
        if (!in_array($role, ['admin_kga', 'super_admin'], true)) {
            Response::error('Akses ditolak', 403);
        }

        $mitraId = (int) ($payload['mitra_id'] ?? 0);
        $itemsPayload = $payload['items'] ?? [];
        if (!is_array($itemsPayload)) {
            $itemsPayload = [];
        }
        if ($itemsPayload && array_keys($itemsPayload) !== range(0, count($itemsPayload) - 1)) {
            $itemsPayload = array_values($itemsPayload);
        }
        if (!$mitraId || !$itemsPayload) {
            Response::error('Mitra dan item wajib diisi', 422);
        }

        $bidding = $this->biddingRepository->find($biddingId);
        if (!$bidding) {
            Response::error('Bidding tidak ditemukan', 404);
        }

        $transactionId = (int) ($bidding['order_id'] ?? 0);
        if ($transactionId <= 0) {
            Response::error('Transaksi tidak ditemukan', 404);
        }
        $transactionItems = $this->transactionRepository->itemsForTransaction($transactionId);
        $productPrice = [];
        foreach ($transactionItems as $row) {
            $productPrice[(int) ($row['product_id'] ?? 0)] = (float) ($row['harga_mitra'] ?? 0);
        }

        $offer = $this->biddingRepository->findOfferByMitra($biddingId, $mitraId);
        if (!$offer) {
            Response::error('Penawaran mitra tidak ditemukan', 404);
        }

        $details = [];
        $totalNominal = 0;
        foreach ($itemsPayload as $item) {
            $productId = (int) ($item['product_id'] ?? 0);
            $qty = max(0, (int) ($item['qty'] ?? 0));
            $eta = isset($item['eta']) ? (int) $item['eta'] : null;
            if ($productId <= 0 || $qty <= 0) {
                continue;
            }
            $nominal = $productPrice[$productId] ?? 0;
            $subtotal = $nominal * $qty;
            $totalNominal += $subtotal;
            $details[] = [
                'product_id' => $productId,
                'qty' => $qty,
                'estimasi_hari' => $eta,
                'nominal' => $nominal,
                'subtotal' => $subtotal,
                'status' => 'waiting',
                'kwarda_id' => (int) ($bidding['kwarda_id'] ?? 0)
            ];
        }

        if (!$details) {
            Response::error('Qty produk wajib diisi', 422);
        }

        $projectId = $this->projectMitraRepository->createProject([
            'code' => $this->generateProjectCode(),
            'order_id' => $transactionId,
            'bidding_id' => $biddingId,
            'kwarda_id' => (int) ($bidding['kwarda_id'] ?? 0),
            'mitra_id' => $mitraId,
            'total_nominal' => $totalNominal,
            'status' => 'waiting',
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s')
        ]);
        $this->projectMitraRepository->createDetails($projectId, $transactionId, $details);

        // Tandai offer sebagai selected
        $this->biddingRepository->updateOffer((int) ($offer['id'] ?? 0), ['status' => 'selected']);
        // Update status order ke produksi
        $this->transactionRepository->updateStatus($transactionId, OrderStatus::ORDER_PRODUCTION);

        // Catat record pembayaran mitra pengadaan
        $this->recordRepository->create([
            'type' => 'mitra_pengadaan',
            'order_id' => $transactionId,
            'project_id' => $projectId,
            'user_id' => $mitraId,
            'kwarda_id' => (int) ($bidding['kwarda_id'] ?? 0),
            'value' => $totalNominal,
            'status' => 'pending',
            'created_at' => date('Y-m-d H:i:s')
        ]);

        return [
            'message' => 'Penawaran diterima',
            'project_id' => $projectId
        ];
    }

    private function generateProjectCode(): string
    {
        try {
            $nonce = strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));
        } catch (\Throwable $th) {
            $nonce = strtoupper(substr(bin2hex((string) time()), 0, 6));
        }

        return 'PSN-' . $nonce . '-' . date('YmdHis');
    }

    private function serializeListItem(array $row): array
    {
        $totalMitra = (float) ($row['total_mitra'] ?? 0);
        return [
            'id' => (int) ($row['id'] ?? 0),
            'kode' => $row['kode_bidding'] ?? null,
            'status' => $row['status'] ?? null,
            'deadline' => $row['deadline'] ?? null,
            'description' => $row['description'] ?? null,
            // tampilkan nilai bidding menggunakan total harga mitra
            'value' => $totalMitra,
            'total_mitra' => $totalMitra,
            'volume' => (int) ($row['volume'] ?? 0),
            'kga' => [
                'name' => $row['kga_name'] ?? null
            ],
            'kwarda' => [
                'name' => $row['nama_kwarda'] ?? null
            ],
            'transaction' => [
                'code' => $row['transaction_code'] ?? null,
                'type' => $row['transaction_type'] ?? null
            ]
        ];
    }

    private function serializeTransactionItem(array $item): array
    {
        return [
            'id' => (int) ($item['product_id'] ?? 0),
            'name' => $item['product_name'] ?? '',
            'quantity' => (int) ($item['qty'] ?? 0),
            'price' => (float) ($item['harga_mitra'] ?? 0)
        ];
    }

    private function serializeOffer(array $offer): array
    {
        return [
            'id' => (int) ($offer['id'] ?? 0),
            'mitra_id' => (int) ($offer['mitra_id'] ?? 0),
            'mitra' => $offer['mitra_name'] ?? null,
            'status' => $offer['status'] ?? null,
            'items' => $this->parseOfferItems($offer['items'] ?? '[]'),
            'created_at' => $offer['created_at'] ?? null
        ];
    }

    private function parseOfferItems(string $raw): array
    {
        $decoded = json_decode($raw, true);
        if (!is_array($decoded)) return [];
        return array_map(function ($item) {
            return [
                'product_id' => (int) ($item['product_id'] ?? 0),
                'stock' => (int) ($item['stock'] ?? 0),
                'eta' => (int) ($item['eta'] ?? 0)
            ];
        }, $decoded);
    }

    public function closeBidding(int $id, array $user): array
    {
        $role = strtolower((string) ($user['role'] ?? ''));
        if (!in_array($role, ['admin_kga', 'super_admin'], true)) {
            Response::error('Akses ditolak', 403);
        }
        $bidding = $this->biddingRepository->find($id);
        if (!$bidding) {
            Response::error('Bidding tidak ditemukan', 404);
        }
        $this->biddingRepository->update($id, ['status' => 'closed']);
        return ['message' => 'Bidding ditutup'];
    }

    public function reopenBidding(int $id, array $user): array
    {
        $role = strtolower((string) ($user['role'] ?? ''));
        if (!in_array($role, ['admin_kga', 'super_admin'], true)) {
            Response::error('Akses ditolak', 403);
        }
        $bidding = $this->biddingRepository->find($id);
        if (!$bidding) {
            Response::error('Bidding tidak ditemukan', 404);
        }
        $this->biddingRepository->update($id, ['status' => 'open']);
        return ['message' => 'Bidding dibuka kembali'];
    }
}
