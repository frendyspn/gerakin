<?php

declare(strict_types=1);

namespace App\Repositories\v1;

use App\Core\Model;
use PDO;

class TransactionRepository extends Model
{
    protected string $table = 'orders';

    public function createTransaction(array $data): array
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

    public function find(int $id): array
    {
        $stmt = $this->db->prepare(
            "SELECT t.*, u.display_name AS user_name, u.user_email
             FROM {$this->table} t
             LEFT JOIN users u ON u.id = t.user_id
             WHERE t.id = :id
             LIMIT 1"
        );
        $stmt->execute(['id' => $id]);
        $record = $stmt->fetch(PDO::FETCH_ASSOC);
        return $record ?: [];
    }

    public function updateStatus(int $id, string $status): void
    {
        $stmt = $this->db->prepare("UPDATE {$this->table} SET status = :status, updated_at = NOW() WHERE id = :id");
        $stmt->execute([
            'status' => $status,
            'id' => $id
        ]);
    }

    public function insertItems(int $transactionId, array $items): void
    {
        $stmt = $this->db->prepare(
            'INSERT INTO order_item (order_id, product_id, qty, harga_kwarda, harga_kga, harga_mitra)
             VALUES (:order_id, :product_id, :qty, :harga_kwarda, :harga_kga, :harga_mitra)'
        );

        foreach ($items as $item) {
            $stmt->execute([
                'order_id' => $transactionId,
                'product_id' => $item['product_id'],
                'qty' => $item['qty'],
                'harga_kwarda' => $item['harga_kwarda'],
                'harga_kga' => $item['harga_kga'],
                'harga_mitra' => $item['harga_mitra'],
            ]);
        }
    }

    public function paginateByUser(int $userId, int $page, int $perPage, array $statusCodes = [], array $paymentStatusCodes = []): array
    {
        $offset = max(0, ($page - 1) * $perPage);
        $conditions = ['user_id = :user_id'];
        $params = ['user_id' => $userId];

        if ($statusCodes) {
            $placeholders = [];
            foreach ($statusCodes as $index => $status) {
                $key = 'status' . $index;
                $placeholders[] = ':' . $key;
                $params[$key] = $status;
            }
            $conditions[] = 'status IN (' . implode(',', $placeholders) . ')';
        }

        if ($paymentStatusCodes) {
            $placeholders = [];
            foreach ($paymentStatusCodes as $index => $status) {
                $key = 'payment' . $index;
                $placeholders[] = ':' . $key;
                $params[$key] = $status;
            }
            $conditions[] = 'payment_status IN (' . implode(',', $placeholders) . ')';
        }

        $where = 'WHERE ' . implode(' AND ', $conditions);
        $countSql = "SELECT COUNT(*) FROM {$this->table} t {$where}";
        $countStmt = $this->db->prepare($countSql);
        $countStmt->execute($params);
        $total = (int) $countStmt->fetchColumn();

        $sql = "
            SELECT t.*, u.display_name AS user_name
            FROM {$this->table} t
            LEFT JOIN users u ON u.id = t.user_id
            {$where}
            ORDER BY t.created_at DESC
            LIMIT :limit OFFSET :offset
        ";
        $stmt = $this->db->prepare($sql);
        foreach ($params as $key => $value) {
            $stmt->bindValue(':' . $key, $value);
        }
        $stmt->bindValue(':limit', $perPage, \PDO::PARAM_INT);
        $stmt->bindValue(':offset', $offset, \PDO::PARAM_INT);
        $stmt->execute();

        return [
            'items' => $stmt->fetchAll(PDO::FETCH_ASSOC),
            'total' => $total,
            'page' => $page,
            'per_page' => $perPage
        ];
    }

    public function paginateAll(int $page, int $perPage, array $filters = []): array
    {
        $offset = max(0, ($page - 1) * $perPage);
        $conditions = ['1=1'];
        $params = [];

        if (!empty($filters['status'])) {
            $placeholders = [];
            foreach ($filters['status'] as $index => $status) {
                $key = 'status_all_' . $index;
                $placeholders[] = ':' . $key;
                $params[$key] = $status;
            }
            $conditions[] = 't.status IN (' . implode(',', $placeholders) . ')';
        }

        if (!empty($filters['payment_status'])) {
            $placeholders = [];
            foreach ($filters['payment_status'] as $index => $status) {
                $key = 'payment_all_' . $index;
                $placeholders[] = ':' . $key;
                $params[$key] = $status;
            }
            $conditions[] = 't.payment_status IN (' . implode(',', $placeholders) . ')';
        }

        if (isset($filters['kwarda_id']) && $filters['kwarda_id']) {
            $conditions[] = 't.kwarda_id = :kwarda_id';
            $params['kwarda_id'] = $filters['kwarda_id'];
        }

        if (!empty($filters['type'])) {
            $conditions[] = 'LOWER(t.type) = :type';
            $params['type'] = strtolower((string) $filters['type']);
        }

        if (!empty($filters['search'])) {
            $conditions[] = '(t.code LIKE :search OR t.note LIKE :search)';
            $params['search'] = '%' . $filters['search'] . '%';
        }

        $where = 'WHERE ' . implode(' AND ', $conditions);
        $countSql = "SELECT COUNT(*) FROM {$this->table} t {$where}";
        $countStmt = $this->db->prepare($countSql);
        $countStmt->execute($params);
        $total = (int) $countStmt->fetchColumn();

        $sql = "
            SELECT t.*, u.display_name AS user_name
            FROM {$this->table} t
            LEFT JOIN users u ON u.id = t.user_id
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

    public function countItemsByTransactions(array $transactionIds): array
    {
        if (!$transactionIds) {
            return [];
        }
        $placeholders = implode(',', array_fill(0, count($transactionIds), '?'));
        $sql = "SELECT order_id AS transaction_id, SUM(qty) AS item_count FROM order_item WHERE order_id IN ({$placeholders}) GROUP BY order_id";
        $stmt = $this->db->prepare($sql);
        foreach (array_values($transactionIds) as $index => $value) {
            $stmt->bindValue($index + 1, $value, PDO::PARAM_INT);
        }
        $stmt->execute();
        $result = [];
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $result[(int) $row['transaction_id']] = (int) ($row['item_count'] ?? 0);
        }
        return $result;
    }

    public function itemsForTransaction(int $transactionId): array
    {
        $sql = "
            SELECT
                ti.*,
                p.name AS product_name,
                p.thumbnail AS product_thumbnail,
                p.type AS product_type
            FROM order_item ti
            LEFT JOIN product p ON p.id = ti.product_id
            WHERE ti.order_id = :transaction_id
            ORDER BY ti.id ASC
        ";
        $stmt = $this->db->prepare($sql);
        $stmt->execute(['transaction_id' => $transactionId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function updateTransaction(int $id, array $data): array
    {
        if (!$data) {
            return $this->find($id);
        }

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
}
