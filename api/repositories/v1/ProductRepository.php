<?php

declare(strict_types=1);

namespace App\Repositories\v1;

use App\Core\Model;
use PDO;

class ProductRepository extends Model
{
    protected string $table = 'product';

    public function paginate(array $filters = []): array
    {
        $page = max(1, (int) ($filters['page'] ?? 1));
        $perPage = max(1, min(30, (int) ($filters['per_page'] ?? 15)));
        $offset = ($page - 1) * $perPage;

        $conditions = ['1=1'];
        $params = [];

        if (!empty($filters['type'])) {
            $conditions[] = 'type = :type';
            $params['type'] = $filters['type'];
        }

        $search = trim((string) ($filters['search'] ?? ''));
        if ($search !== '') {
            $conditions[] = '(p.name LIKE :search OR p.slug LIKE :search)';
            $params['search'] = '%' . $search . '%';
        }

        if (isset($filters['status']) && $filters['status'] !== '') {
            $conditions[] = 'p.status = :status';
            $params['status'] = $filters['status'];
        }

        $where = 'WHERE ' . implode(' AND ', $conditions);

        $countSql = "SELECT COUNT(*) FROM {$this->table} p {$where}";
        $countStmt = $this->db->prepare($countSql);
        $countStmt->execute($params);
        $total = (int) $countStmt->fetchColumn();

        $sql = "
            SELECT
                p.*,
                u.display_name AS created_by_name
            FROM {$this->table} p
            LEFT JOIN users u ON u.id = p.created_by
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
            SELECT p.*, u.display_name AS created_by_name
            FROM {$this->table} p
            LEFT JOIN users u ON u.id = p.created_by
            WHERE p.id = :id
            LIMIT 1
        ";
        $stmt = $this->db->prepare($sql);
        $stmt->execute(['id' => $id]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return $result ?: null;
    }

    public function findByIds(array $ids): array
    {
        $filtered = array_values(array_filter(array_map('intval', $ids), fn ($id) => $id > 0));
        if (empty($filtered)) {
            return [];
        }

        $placeholders = implode(',', array_fill(0, count($filtered), '?'));
        $sql = "
            SELECT p.*, u.display_name AS created_by_name
            FROM {$this->table} p
            LEFT JOIN users u ON u.id = p.created_by
            WHERE p.id IN ({$placeholders})
        ";

        $stmt = $this->db->prepare($sql);
        foreach ($filtered as $index => $value) {
            $stmt->bindValue($index + 1, $value, PDO::PARAM_INT);
        }
        $stmt->execute();

        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $map = [];
        foreach ($rows as $row) {
            $map[(int) ($row['id'] ?? 0)] = $row;
        }

        $result = [];
        foreach ($filtered as $id) {
            if (isset($map[$id])) {
                $result[] = $map[$id];
            }
        }

        return $result;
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

    public function slugExists(string $slug, ?int $excludeId = null): bool
    {
        $sql = "SELECT id FROM {$this->table} WHERE slug = :slug";
        if ($excludeId) {
            $sql .= " AND id != :exclude";
        }
        $stmt = $this->db->prepare($sql);
        $params = ['slug' => $slug];
        if ($excludeId) {
            $params['exclude'] = $excludeId;
        }
        $stmt->execute($params);
        return (bool) $stmt->fetchColumn();
    }
}
