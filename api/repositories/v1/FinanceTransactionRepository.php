<?php

declare(strict_types=1);

namespace App\Repositories\v1;

use App\Core\Model;
use App\Core\Logger;
use PDO;

class FinanceTransactionRepository extends Model
{
    protected string $table = 'transactions';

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

    public function update(int $id, array $data): array
    {
        $fields = array_map(fn ($column) => $column . ' = :' . $column, array_keys($data));

        $sql = sprintf(
            'UPDATE %s SET %s WHERE id = :id',
            $this->table,
            implode(',', $fields)
        );

        $data['id'] = $id;

        $stmt = $this->db->prepare($sql);
        $stmt->execute($data);

        return $this->find($id);
    }

    public function find(int $id): array
    {
        $stmt = $this->db->prepare("SELECT * FROM {$this->table} WHERE id = :id");
        $stmt->execute(['id' => $id]);
        $record = $stmt->fetch(PDO::FETCH_ASSOC);

        return $record ?: [];
    }

    /**
     * FIX:
     * Kalau $type diset, harus strict by type (tanpa fallback).
     */
    public function findByOrder(int $orderId, ?string $type = null): array
    {
        $params = ['order_id' => $orderId];

        $sql = "SELECT * FROM {$this->table} WHERE order_id = :order_id";
        if ($type) {
            $sql .= " AND type = :type";
            $params['type'] = $type;
        }
        $sql .= " ORDER BY id DESC LIMIT 1";

        Logger::info('[FinanceTransactionRepository] findByOrder', [
            'orderId' => $orderId,
            'type' => $type,
            'sql' => $sql,
            'params' => $params
        ]);

        $stmt = $this->db->prepare($sql);
        $stmt->execute($params);

        $record = $stmt->fetch(PDO::FETCH_ASSOC);

        Logger::info('[FinanceTransactionRepository] findByOrder:result', [
            'orderId' => $orderId,
            'type' => $type,
            'found' => (bool) $record,
            'record_id' => $record['id'] ?? null,
            'record_type' => $record['type'] ?? null,
            'record_status' => $record['status'] ?? null,
        ]);

        return $record ?: [];
    }
    public function findByProject(int $projectId, ?string $type = null): array
    {
        $sql = "SELECT * FROM {$this->table} WHERE project_id = :project_id";
        $params = ['project_id' => $projectId];

        if ($type) {
            $sql .= " AND type = :type";
            $params['type'] = $type;
        }

        $sql .= " ORDER BY id DESC LIMIT 1";

        $stmt = $this->db->prepare($sql);
        $stmt->execute($params);
        $record = $stmt->fetch(PDO::FETCH_ASSOC);
        return $record ?: [];
    }
    public function paginate(int $page, int $perPage, array $filters = []): array
    {
        $offset = max(0, ($page - 1) * $perPage);
        $conditions = ['1=1'];
        $params = [];

        if (!empty($filters['type'])) {
            $conditions[] = 't.type = :type';
            $params['type'] = $filters['type'];
        }
        if (!empty($filters['status']) && is_array($filters['status'])) {
            $placeholders = [];
            foreach (array_values($filters['status']) as $idx => $status) {
                $key = 'status_' . $idx;
                $placeholders[] = ':' . $key;
                $params[$key] = $status;
            }
            $conditions[] = 't.status IN (' . implode(',', $placeholders) . ')';
        }
        if (!empty($filters['user_id'])) {
            $conditions[] = 't.user_id = :user_id';
            $params['user_id'] = (int) $filters['user_id'];
        }
        if (!empty($filters['kwarda_id'])) {
            $conditions[] = 't.kwarda_id = :kwarda_id';
            $params['kwarda_id'] = (int) $filters['kwarda_id'];
        }

        if (!empty($filters['month'])) {
            $conditions[] = 'MONTH(t.created_at) = :month';
            $params['month'] = (int) $filters['month'];
        }

        if (!empty($filters['year'])) {
            $conditions[] = 'YEAR(t.created_at) = :year';
            $params['year'] = (int) $filters['year'];
        }

        $where = 'WHERE ' . implode(' AND ', $conditions);

        $countSql = "SELECT COUNT(*) FROM {$this->table} t {$where}";
        $countStmt = $this->db->prepare($countSql);
        $countStmt->execute($params);
        $total = (int) $countStmt->fetchColumn();

        $sql = "
            SELECT
                t.*,
                o.code AS order_code,
                pm.id AS project_id,
                pm.code AS project_code,
                k.nama_kwarda,
                u.display_name AS user_name
            FROM {$this->table} t
            LEFT JOIN orders o ON o.id = t.order_id
            LEFT JOIN project_mitra pm ON pm.id = t.project_id
            LEFT JOIN kwarda k ON k.id = t.kwarda_id
            LEFT JOIN users u ON u.id = COALESCE(o.user_id, t.user_id)
            {$where}
            ORDER BY t.created_at DESC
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
}
