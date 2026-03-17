<?php

declare(strict_types=1);

namespace App\Repositories\v1;

use App\Core\Model;
use PDO;

class ProductKwardaRepository extends Model
{
    protected string $table = 'product_kwarda';

    public function paginate(array $filters = []): array
    {
        $page = max(1, (int) ($filters['page'] ?? 1));
        $perPage = max(1, min(30, (int) ($filters['per_page'] ?? 15)));
        $offset = ($page - 1) * $perPage;

        $filters['product_type'] = $filters['product_type'] ?? 'anggota';
        $conditions = ['p.type = :type'];
        $params = ['type' => $filters['product_type']];

        if (!empty($filters['search'])) {
            $conditions[] = '(p.name LIKE :search OR p.slug LIKE :search)';
            $params['search'] = '%' . $filters['search'] . '%';
        }

        if (isset($filters['status']) && $filters['status'] !== '') {
            $conditions[] = 'p.status = :status';
            $params['status'] = $filters['status'];
        }

        if (isset($filters['price_status'])) {
            if ($filters['price_status'] === 'has_price') {
                $conditions[] = 'pk.harga > 0';
            } elseif ($filters['price_status'] === 'no_price') {
                $conditions[] = '(pk.harga IS NULL OR pk.harga = 0)';
            }
        }

        $where = 'WHERE ' . implode(' AND ', $conditions);

        $joinConditions = ['pk.product_id = p.id'];
        if (!empty($filters['kwarda_id'])) {
            $joinConditions[] = 'pk.kwarda_id = :join_kwarda_id';
            $params['join_kwarda_id'] = (int) $filters['kwarda_id'];
        }
        $joinClause = 'LEFT JOIN product_kwarda pk ON ' . implode(' AND ', $joinConditions);

        $countSql = "
            SELECT COUNT(*) 
            FROM product p
            {$joinClause}
            {$where}
        ";
        $countStmt = $this->db->prepare($countSql);
        foreach ($params as $key => $value) {
            $countStmt->bindValue(':' . $key, $value);
        }
        $countStmt->execute();
        $total = (int) $countStmt->fetchColumn();

        $sql = "
            SELECT
                p.*,
                pk.product_id,
                pk.id AS product_kwarda_id,
                pk.kwarda_id,
                pk.harga,
                pk.stok_masuk,
                pk.stok_keluar,
                pk.stok_akhir,
                pk.updated_at
            FROM product p
            {$joinClause}
            {$where}
            ORDER BY p.id DESC
            LIMIT :limit OFFSET :offset
        ";

        $stmt = $this->db->prepare($sql);
        foreach ($params as $key => $value) {
            $stmt->bindValue(':' . $key, $value);
        }
        $stmt->bindValue(':limit', $perPage, PDO::PARAM_INT);
        $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
        $stmt->execute();

        return [
            'items' => $stmt->fetchAll(PDO::FETCH_ASSOC),
            'total' => $total,
            'page' => $page,
            'per_page' => $perPage
        ];
    }

    public function find(int $id): ?array
    {
        $sql = "
            SELECT
                pk.*,
                p.id AS product_id,
                p.name,
                p.slug,
                p.type
            FROM {$this->table} pk
            INNER JOIN product p ON p.id = pk.product_id
            WHERE pk.id = :id
            LIMIT 1
        ";
        $stmt = $this->db->prepare($sql);
        $stmt->execute(['id' => $id]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return $result ?: null;
    }

    public function findByProductIds(array $productIds): array
    {
        if (empty($productIds)) {
            return [];
        }

        $placeholders = implode(',', array_fill(0, count($productIds), '?'));
        $sql = "
            SELECT pk.*, k.nama_kwarda
            FROM {$this->table} pk
            LEFT JOIN kwarda k ON k.id = pk.kwarda_id
            WHERE pk.product_id IN ({$placeholders})
        ";

        $stmt = $this->db->prepare($sql);
        foreach ($productIds as $index => $productId) {
            $stmt->bindValue($index + 1, $productId, PDO::PARAM_INT);
        }
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function findByProductAndKwarda(int $productId, int $kwardaId): ?array
    {
        $sql = "SELECT * FROM {$this->table} WHERE product_id = :product_id AND kwarda_id = :kwarda_id LIMIT 1";
        $stmt = $this->db->prepare($sql);
        $stmt->execute([
            'product_id' => $productId,
            'kwarda_id' => $kwardaId
        ]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row ?: null;
    }

    public function create(array $data): array
    {
        $columns = array_keys($data);
        $placeholders = array_map(fn ($column) => ':' . $column, $columns);

        $sql = sprintf(
            'INSERT INTO %s (%s) VALUES (%s)',
            $this->table,
            implode(',', $columns),
            implode(',', $placeholders)
        );

        $stmt = $this->db->prepare($sql);
        $stmt->execute($data);
        return $this->find((int) $this->db->lastInsertId());
    }

    public function update(int $id, array $data): ?array
    {
        $set = [];
        foreach ($data as $column => $value) {
            $set[] = sprintf('%s = :%s', $column, $column);
        }
        $sql = sprintf('UPDATE %s SET %s WHERE id = :id', $this->table, implode(',', $set));
        $data['id'] = $id;

        $stmt = $this->db->prepare($sql);
        $stmt->execute($data);
        return $this->find($id);
    }

    public function delete(int $id): bool
    {
        $stmt = $this->db->prepare("DELETE FROM {$this->table} WHERE id = :id");
        return $stmt->execute(['id' => $id]);
    }
}
