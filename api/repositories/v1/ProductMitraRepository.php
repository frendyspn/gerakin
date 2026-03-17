<?php

declare(strict_types=1);

namespace App\Repositories\v1;

use App\Core\Model;
use PDO;

class ProductMitraRepository extends Model
{
    protected string $table = 'product_mitra';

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

        if (isset($filters['stock_status'])) {
            if ($filters['stock_status'] === 'has_stock') {
                $conditions[] = 'COALESCE(pm.stok, 0) > 0';
            } elseif ($filters['stock_status'] === 'no_stock') {
                $conditions[] = 'COALESCE(pm.stok, 0) <= 0';
            }
        }

        $where = 'WHERE ' . implode(' AND ', $conditions);

        $joinConditions = ['pm.product_id = p.id'];
        if (!empty($filters['mitra_id'])) {
            $joinConditions[] = 'pm.mitra_id = :join_mitra_id';
            $params['join_mitra_id'] = (int) $filters['mitra_id'];
        }
        $joinClause = 'LEFT JOIN product_mitra pm ON ' . implode(' AND ', $joinConditions);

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
                p.id AS base_product_id,
                pm.product_id,
                pm.id AS product_mitra_id,
                pm.mitra_id,
                pm.stok,
                pm.updated_at,
                pm.last_modified_by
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
                pm.*,
                p.id AS product_id,
                p.name,
                p.slug,
                p.type,
                p.created_by
            FROM {$this->table} pm
            INNER JOIN product p ON p.id = pm.product_id
            WHERE pm.id = :id
            LIMIT 1
        ";
        $stmt = $this->db->prepare($sql);
        $stmt->execute(['id' => $id]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return $result ?: null;
    }

    public function findProduct(int $productId): ?array
    {
        $sql = "SELECT id, name, slug, type, created_by FROM product WHERE id = :id LIMIT 1";
        $stmt = $this->db->prepare($sql);
        $stmt->execute(['id' => $productId]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        return $row ?: null;
    }

    public function findByProductAndMitra(int $productId, int $mitraId): ?array
    {
        $sql = "
            SELECT pm.*, p.name, p.slug, p.type, p.created_by
            FROM {$this->table} pm
            INNER JOIN product p ON p.id = pm.product_id
            WHERE pm.product_id = :product_id AND pm.mitra_id = :mitra_id
            LIMIT 1
        ";
        $stmt = $this->db->prepare($sql);
        $stmt->execute([
            'product_id' => $productId,
            'mitra_id' => $mitraId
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
