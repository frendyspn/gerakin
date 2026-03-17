<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\ProductMitraRepository;

class ProductMitraService
{
    private ProductMitraRepository $repository;

    public function __construct()
    {
        $this->repository = new ProductMitraRepository();
    }

    public function list(array $query, array $user): array
    {
        $mitraId = isset($query['mitra_id']) ? (int) $query['mitra_id'] : (int) ($user['id'] ?? 0);
        if ($mitraId <= 0) {
            Response::error('Mitra tidak valid', 403);
        }
        $result = $this->repository->paginate([
            'page' => (int) ($query['page'] ?? 1),
            'per_page' => (int) ($query['per_page'] ?? 15),
            'search' => trim((string) ($query['search'] ?? '')),
            'stock_status' => $query['filter'] ?? null,
            'mitra_id' => $mitraId,
            'product_type' => 'anggota'
        ]);

        error_log(sprintf(
            '[ProductMitraService] list mitra_id=%d total=%d page=%d per_page=%d',
            $mitraId,
            $result['total'] ?? -1,
            $result['page'] ?? -1,
            $result['per_page'] ?? -1
        ));

        return [
            'items' => array_map(fn ($row) => $this->mapItem($row), $result['items'] ?? []),
            'meta' => [
                'page' => $result['page'],
                'per_page' => $result['per_page'],
                'total' => $result['total'],
                'total_pages' => max(1, (int) ceil($result['total'] / max(1, $result['per_page'])))
            ]
        ];
    }

    public function update(int $id, array $payload, array $user): array
    {
        $mitraId = (int) ($user['id'] ?? 0);
        if ($mitraId <= 0) {
            Response::error('Mitra tidak valid', 403);
        }
        $item = $this->repository->find($id);
        if (!$item || (int) ($item['mitra_id'] ?? 0) !== $mitraId) {
            Response::error('Entry stok tidak ditemukan', 404);
        }

        $this->ensureMitraOwnsEntry($item, $mitraId);

        $data = [
            'stok' => isset($payload['stok']) ? (int) $payload['stok'] : (int) ($item['stok'] ?? 0),
            'last_modified_by' => $mitraId,
            'updated_at' => date('Y-m-d H:i:s')
        ];

        return $this->mapItem($this->repository->update($id, $data));
    }

    public function create(array $payload, array $user): array
    {
        $productId = (int) ($payload['product_id'] ?? 0);
        $mitraId = (int) ($payload['mitra_id'] ?? ($user['id'] ?? 0));

        if ($productId <= 0 || $mitraId <= 0) {
            Response::error('Product dan mitra harus diisi', 422);
        }

        $product = $this->repository->findProduct($productId);
        if (!$product) {
            Response::error('Produk tidak ditemukan', 404);
        }
        if (($product['type'] ?? '') !== 'anggota') {
            Response::error('Hanya produk anggota yang dapat diatur stoknya', 403);
        }

        $existing = $this->repository->findByProductAndMitra($productId, $mitraId);
        if ($existing) {
            return $this->mapItem($this->repository->update((int) $existing['id'], [
                'stok' => isset($payload['stok']) ? (int) $payload['stok'] : (int) ($existing['stok'] ?? 0),
                'last_modified_by' => $mitraId,
                'updated_at' => date('Y-m-d H:i:s')
            ]));
        }

        $data = [
            'product_id' => $productId,
            'mitra_id' => $mitraId,
            'stok' => isset($payload['stok']) ? (int) $payload['stok'] : 0,
            'updated_at' => date('Y-m-d H:i:s'),
            'last_modified_by' => $mitraId
        ];

        return $this->mapItem($this->repository->create($data));
    }

    private function ensureMitraOwnsEntry(array $item, int $mitraId): void
    {
        $ownerId = (int) ($item['mitra_id'] ?? 0);
        if ($ownerId && $ownerId !== $mitraId) {
            Response::error('Anda tidak dapat mengubah stok produk ini', 403);
        }
    }

    private function mapItem(array $data): array
    {
        $productId = isset($data['product_id']) && $data['product_id'] ? (int) $data['product_id'] : (int) ($data['base_product_id'] ?? 0);
        $entryId = isset($data['product_mitra_id']) ? (int) $data['product_mitra_id'] : null;

        return [
            'productId' => $productId,
            'productMitraId' => $entryId,
            'name' => $data['name'] ?? '',
            'slug' => $data['slug'] ?? '',
            'type' => $data['type'] ?? '',
            'stock' => isset($data['stok']) ? (int) $data['stok'] : 0,
            'mitraId' => isset($data['mitra_id']) ? (int) $data['mitra_id'] : null,
            'updatedAt' => $data['updated_at'] ?? null
        ];
    }
}
