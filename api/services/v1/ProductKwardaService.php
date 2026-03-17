<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\ProductKwardaRepository;

class ProductKwardaService
{
    private ProductKwardaRepository $repository;

    public function __construct()
    {
        $this->repository = new ProductKwardaRepository();
    }

    public function list(array $query): array
    {
        $result = $this->repository->paginate([
            'page' => (int) ($query['page'] ?? 1),
            'per_page' => (int) ($query['per_page'] ?? 15),
            'search' => trim((string) ($query['search'] ?? '')),
            'price_status' => $query['filter'] ?? null,
            'kwarda_id' => isset($query['kwarda_id']) ? (int) $query['kwarda_id'] : null,
            'product_type' => 'anggota'
        ]);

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

    public function update(int $id, array $payload): array
    {
        $item = $this->repository->find($id);
        if (!$item) {
            Response::error('Entry harga tidak ditemukan', 404);
        }
        $data = [
            'harga' => isset($payload['harga']) ? (float) $payload['harga'] : $item['harga'],
            'updated_at' => date('Y-m-d H:i:s')
        ];
        return $this->mapItem($this->repository->update($id, $data));
    }

    public function create(array $payload): array
    {
        $productId = (int) ($payload['product_id'] ?? 0);
        $kwardaId = (int) ($payload['kwarda_id'] ?? 0);
        if ($productId <= 0 || $kwardaId <= 0) {
            Response::error('Product dan kwarda harus diisi', 422);
        }
        $existing = $this->repository->findByProductAndKwarda($productId, $kwardaId);
        if ($existing) {
            return $this->mapItem($this->repository->update((int) $existing['id'], [
                'harga' => isset($payload['harga']) ? (float) $payload['harga'] : $existing['harga'],
                'updated_at' => date('Y-m-d H:i:s')
            ]));
        }
        $data = [
            'product_id' => $productId,
            'kwarda_id' => $kwardaId,
            'harga' => isset($payload['harga']) ? (float) $payload['harga'] : 0,
            'stok_masuk' => 0,
            'stok_keluar' => 0,
            'stok_akhir' => 0,
            'updated_at' => date('Y-m-d H:i:s'),
            'last_modified_by' => $payload['last_modified_by'] ?? null
        ];
        return $this->mapItem($this->repository->create($data));
    }

    public function delete(int $id): void
    {
        $this->repository->delete($id);
    }

    private function mapItem(array $data): array
    {
        $productId = isset($data['product_id']) ? (int) $data['product_id'] : (int) ($data['id'] ?? 0);
        $entryId = isset($data['product_kwarda_id']) ? (int) $data['product_kwarda_id'] : null;
        return [
            'productId' => $productId,
            'productKwardaId' => $entryId,
            'name' => $data['name'] ?? '',
            'slug' => $data['slug'] ?? '',
            'type' => $data['type'] ?? '',
            'harga' => isset($data['harga']) ? (float) $data['harga'] : null,
            'stokAkhir' => isset($data['stok_akhir']) ? (int) $data['stok_akhir'] : null,
            'kwardaId' => isset($data['kwarda_id']) ? (int) $data['kwarda_id'] : null,
            'updatedAt' => $data['updated_at'] ?? null
        ];
    }
}
