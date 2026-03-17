<?php

declare(strict_types=1);

namespace App\Repositories\v1;

use App\Core\Model;
use PDO;

class ProjectMitraRepository extends Model
{
    protected string $projectTable = 'project_mitra';
    protected string $detailTable = 'project_mitra_detail';

    public function createProject(array $data): int
    {
        $columns = array_keys($data);
        $placeholders = array_map(fn ($column) => ':' . $column, $columns);
        $sql = sprintf(
          'INSERT INTO %s (%s) VALUES (%s)',
          $this->projectTable,
          implode(',', $columns),
          implode(',', $placeholders)
        );
        $stmt = $this->db->prepare($sql);
        $stmt->execute($data);
        return (int) $this->db->lastInsertId();
    }

    public function createDetails(int $projectId, int $orderId, array $details): void
    {
        if (!$details) {
            return;
        }
        $sql = sprintf(
          'INSERT INTO %s (project_mitra_id, order_id, kwarda_id, product_id, qty, estimasi_hari, nominal, subtotal, status) VALUES (:project_mitra_id, :order_id, :kwarda_id, :product_id, :qty, :estimasi_hari, :nominal, :subtotal, :status)',
          $this->detailTable
        );
        $stmt = $this->db->prepare($sql);
        foreach ($details as $detail) {
            $stmt->execute([
              'project_mitra_id' => $projectId,
              'order_id' => $orderId,
              'kwarda_id' => $detail['kwarda_id'] ?? null,
              'product_id' => $detail['product_id'],
              'qty' => $detail['qty'],
              'estimasi_hari' => $detail['estimasi_hari'] ?? null,
              'nominal' => $detail['nominal'],
              'subtotal' => $detail['subtotal'],
              'status' => $detail['status'] ?? 'waiting',
            ]);
        }
    }

    public function paginate(int $page, int $perPage, array $filters = []): array
    {
        $offset = max(0, ($page - 1) * $perPage);
        $conditions = ['1=1'];
        $params = [];

        if (!empty($filters['status_in'])) {
            $placeholders = [];
            foreach (array_values($filters['status_in']) as $idx => $status) {
                $key = 'status_' . $idx;
                $placeholders[] = ':' . $key;
                $params[$key] = $status;
            }
            $conditions[] = 'pm.status IN (' . implode(',', $placeholders) . ')';
        }
        if (!empty($filters['kwarda_id'])) {
            $conditions[] = 'pm.kwarda_id = :kwarda_id';
            $params['kwarda_id'] = (int) $filters['kwarda_id'];
        }
        if (!empty($filters['mitra_id'])) {
            $conditions[] = 'pm.mitra_id = :mitra_id';
            $params['mitra_id'] = (int) $filters['mitra_id'];
        }

        if (!empty($filters['detail_status_in'])) {
            $placeholders = [];
            foreach (array_values($filters['detail_status_in']) as $idx => $status) {
                $key = 'detail_status_' . $idx;
                $placeholders[] = ':' . $key;
                $params[$key] = $status;
            }
            $conditions[] = 'EXISTS (SELECT 1 FROM ' . $this->detailTable . ' d WHERE d.project_mitra_id = pm.id AND d.status IN (' . implode(',', $placeholders) . '))';
        }

        $where = 'WHERE ' . implode(' AND ', $conditions);

        $countSql = "SELECT COUNT(*) FROM {$this->projectTable} pm {$where}";
        $countStmt = $this->db->prepare($countSql);
        $countStmt->execute($params);
        $total = (int) $countStmt->fetchColumn();

        $sql = "
            SELECT pm.*, b.kode_bidding, t.code AS order_code, t.status AS order_status, u.display_name AS mitra_name, k.nama_kwarda
            FROM {$this->projectTable} pm
            LEFT JOIN bidding b ON b.id = pm.bidding_id
            LEFT JOIN orders t ON t.id = pm.order_id
            LEFT JOIN users u ON u.id = pm.mitra_id
            LEFT JOIN kwarda k ON k.id = pm.kwarda_id
            {$where}
            ORDER BY pm.created_at DESC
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

    public function findWithRelations(int $id): array
    {
        $sql = "
            SELECT pm.*, b.kode_bidding, t.code AS order_code, t.status AS order_status, t.user_id AS order_user_id, u.display_name AS mitra_name, k.nama_kwarda
            FROM {$this->projectTable} pm
            LEFT JOIN bidding b ON b.id = pm.bidding_id
            LEFT JOIN orders t ON t.id = pm.order_id
            LEFT JOIN users u ON u.id = pm.mitra_id
            LEFT JOIN kwarda k ON k.id = pm.kwarda_id
            WHERE pm.id = :id
            LIMIT 1
        ";
        $stmt = $this->db->prepare($sql);
        $stmt->execute(['id' => $id]);
        $record = $stmt->fetch(PDO::FETCH_ASSOC);
        return $record ?: [];
    }

    public function fetchDetails(int $projectId): array
    {
        $sql = "
            SELECT d.*, p.name AS product_name
            FROM {$this->detailTable} d
            LEFT JOIN product p ON p.id = d.product_id
            WHERE d.project_mitra_id = :project_id
            ORDER BY d.id ASC
        ";
        $stmt = $this->db->prepare($sql);
        $stmt->execute(['project_id' => $projectId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function findDetail(int $detailId): array
    {
        $stmt = $this->db->prepare("SELECT * FROM {$this->detailTable} WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $detailId]);
        $record = $stmt->fetch(PDO::FETCH_ASSOC);
        return $record ?: [];
    }

    public function updateDetailStatus(int $detailId, string $status): void
    {
        $stmt = $this->db->prepare("UPDATE {$this->detailTable} SET status = :status, updated_at = NOW() WHERE id = :id");
        $stmt->execute([
            'status' => $status,
            'id' => $detailId
        ]);
    }

    public function syncProjectStatus(int $projectId): string
    {
        $stmt = $this->db->prepare("SELECT status FROM {$this->detailTable} WHERE project_mitra_id = :project_id");
        $stmt->execute(['project_id' => $projectId]);
        $statuses = $stmt->fetchAll(PDO::FETCH_COLUMN) ?: [];

        $normalized = array_map(fn ($s) => strtolower((string) $s), $statuses);
        $next = 'waiting';
        if (!$normalized) {
            $next = 'waiting';
        } elseif (in_array('waiting', $normalized, true)) {
            $next = 'waiting';
        } elseif (in_array('pengerjaan', $normalized, true)) {
            $next = 'pengerjaan';
        } elseif (in_array('dikirim', $normalized, true)) {
            $next = 'dikirim';
        } elseif (count(array_unique($normalized)) === 1 && $normalized[0] === 'done') {
            $next = 'done';
        } else {
            $next = 'pengerjaan';
        }

        $stmtUpdate = $this->db->prepare("UPDATE {$this->projectTable} SET status = :status, updated_at = NOW() WHERE id = :id");
        $stmtUpdate->execute(['status' => $next, 'id' => $projectId]);
        return $next;
    }
}
