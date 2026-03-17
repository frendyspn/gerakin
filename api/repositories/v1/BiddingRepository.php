<?php

declare(strict_types=1);

namespace App\Repositories\v1;

use App\Core\Model;
use PDO;

class BiddingRepository extends Model
{
    protected string $table = 'bidding';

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

    public function find(int $id): array
    {
        $stmt = $this->db->prepare("SELECT * FROM {$this->table} WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $record = $stmt->fetch(PDO::FETCH_ASSOC);
        return $record ?: [];
    }

    public function update(int $id, array $data): void
    {
        if (!$data) {
            return;
        }
        $columns = [];
        foreach ($data as $key => $value) {
            $columns[] = $key . ' = :' . $key;
        }
        $sql = sprintf('UPDATE %s SET %s WHERE id = :id', $this->table, implode(',', $columns));
        $stmt = $this->db->prepare($sql);
        $data['id'] = $id;
        $stmt->execute($data);
    }

    public function paginate(int $page, int $perPage, array $filters = []): array
    {
        $offset = max(0, ($page - 1) * $perPage);
        $conditions = ['1=1'];
        $params = [];

        if (!empty($filters['status'])) {
            $statuses = is_array($filters['status']) ? $filters['status'] : [$filters['status']];
            $placeholders = [];
            foreach ($statuses as $index => $status) {
                $key = 'status_' . $index;
                $placeholders[] = ':' . $key;
                $params[$key] = $status;
            }
            $conditions[] = 'b.status IN (' . implode(',', $placeholders) . ')';
        }

        if (!empty($filters['search'])) {
            $conditions[] = '(b.kode_bidding LIKE :search OR t.code LIKE :search OR k.nama_kwarda LIKE :search)';
            $params['search'] = '%' . $filters['search'] . '%';
        }

        if (!empty($filters['kwarda_id'])) {
            $conditions[] = 'b.kwarda_id = :kwarda_id';
            $params['kwarda_id'] = (int) $filters['kwarda_id'];
        }

        $where = 'WHERE ' . implode(' AND ', $conditions);
        $countSql = "SELECT COUNT(*) FROM {$this->table} b
            LEFT JOIN orders t ON t.id = b.order_id
            LEFT JOIN kwarda k ON k.id = b.kwarda_id
            {$where}";
        $countStmt = $this->db->prepare($countSql);
        $countStmt->execute($params);
        $total = (int) $countStmt->fetchColumn();

        $sql = "
            SELECT
                b.*,
                t.code AS transaction_code,
                t.type AS transaction_type,
                t.total_amount,
                t.total_mitra,
                t.user_id AS pemesan_id,
                uga.display_name AS kga_name,
                k.nama_kwarda,
                COALESCE(tr.volume, 0) AS volume
            FROM {$this->table} b
            LEFT JOIN orders t ON t.id = b.order_id
            LEFT JOIN kwarda k ON k.id = b.kwarda_id
            LEFT JOIN users uga ON uga.id = b.kga_id
            LEFT JOIN (
                SELECT order_id AS order_id, SUM(qty) AS volume FROM order_item GROUP BY order_id
            ) tr ON tr.order_id = t.id
            {$where}
            ORDER BY b.created_at DESC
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

    public function findDetail(int $id): array
    {
        $sql = "
            SELECT
                b.*,
                t.code AS transaction_code,
                t.type AS transaction_type,
                t.total_amount,
                t.total_mitra,
                t.total_kga,
                t.status AS transaction_status,
                t.note AS transaction_note,
                t.kwarda_id,
                t.user_id AS pemesan_id,
                u.display_name AS pemesan_name,
                uga.display_name AS kga_name,
                k.nama_kwarda,
                k.email_kantor,
                k.nomor_kontak,
                k.alamat_kantor
            FROM {$this->table} b
            LEFT JOIN orders t ON t.id = b.order_id
            LEFT JOIN users u ON u.id = t.user_id
            LEFT JOIN users uga ON uga.id = b.kga_id
            LEFT JOIN kwarda k ON k.id = b.kwarda_id
            WHERE b.id = :id
            LIMIT 1
        ";
        $stmt = $this->db->prepare($sql);
        $stmt->execute(['id' => $id]);
        $record = $stmt->fetch(PDO::FETCH_ASSOC);
        return $record ?: [];
    }

    public function fetchOffers(int $biddingId): array
    {
        $sql = "
            SELECT bo.*, u.display_name AS mitra_name
            FROM bidding_offer bo
            LEFT JOIN users u ON u.id = bo.mitra_id
            WHERE bo.bidding_id = :bidding_id
            ORDER BY bo.created_at DESC
        ";
        $stmt = $this->db->prepare($sql);
        $stmt->execute(['bidding_id' => $biddingId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function findUserOffers(int $userId, array $biddingIds): array
    {
        if (!$biddingIds || $userId <= 0) {
            return [];
        }
        $placeholders = [];
        $params = ['mitra_id' => $userId];
        foreach (array_values($biddingIds) as $index => $value) {
            $key = 'bid_' . $index;
            $placeholders[] = ':' . $key;
            $params[$key] = (int) $value;
        }
        $sql = sprintf(
            'SELECT bidding_id FROM bidding_offer WHERE bidding_id IN (%s) AND mitra_id = :mitra_id',
            implode(',', $placeholders)
        );
        $stmt = $this->db->prepare($sql);
        $stmt->execute($params);
        $result = [];
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $result[(int) $row['bidding_id']] = true;
        }
        return $result;
    }

    public function findOfferByMitra(int $biddingId, int $mitraId): array
    {
        $stmt = $this->db->prepare(
            'SELECT * FROM bidding_offer WHERE bidding_id = :bidding_id AND mitra_id = :mitra_id ORDER BY created_at DESC LIMIT 1'
        );
        $stmt->execute([
            'bidding_id' => $biddingId,
            'mitra_id' => $mitraId
        ]);
        $record = $stmt->fetch(PDO::FETCH_ASSOC);
        return $record ?: [];
    }

    public function createOffer(array $data): array
    {
        $columns = array_keys($data);
        $placeholders = array_map(fn ($column) => ':' . $column, $columns);

        $sql = sprintf(
            'INSERT INTO bidding_offer (%s) VALUES (%s)',
            implode(',', $columns),
            implode(',', $placeholders)
        );

        $stmt = $this->db->prepare($sql);
        $stmt->execute($data);

        $id = (int) $this->db->lastInsertId();
        return $this->findOfferById($id);
    }

    public function updateOffer(int $id, array $data): array
    {
        if (!$data) {
            return $this->findOfferById($id);
        }
        $set = [];
        foreach ($data as $column => $value) {
            $set[] = sprintf('%s = :%s', $column, $column);
        }
        $sql = sprintf('UPDATE bidding_offer SET %s WHERE id = :id', implode(',', $set));
        $data['id'] = $id;
        $stmt = $this->db->prepare($sql);
        $stmt->execute($data);
        return $this->findOfferById($id);
    }

    public function findOfferById(int $id): array
    {
        $stmt = $this->db->prepare('SELECT * FROM bidding_offer WHERE id = :id LIMIT 1');
        $stmt->execute(['id' => $id]);
        $record = $stmt->fetch(PDO::FETCH_ASSOC);
        return $record ?: [];
    }

    public function deleteOfferByMitra(int $biddingId, int $mitraId): bool
    {
        $stmt = $this->db->prepare('DELETE FROM bidding_offer WHERE bidding_id = :bidding_id AND mitra_id = :mitra_id');
        return $stmt->execute([
            'bidding_id' => $biddingId,
            'mitra_id' => $mitraId
        ]);
    }
}
