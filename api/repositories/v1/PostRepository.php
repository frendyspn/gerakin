<?php

declare(strict_types=1);

namespace App\Repositories\v1;

use App\Core\Model;
use PDO;

class PostRepository extends Model
{
    protected string $table = 'posts';

    public function paginate(array $filters = []): array
    {
        $page = max(1, (int) ($filters['page'] ?? 1));
        $perPage = max(1, min(30, (int) ($filters['per_page'] ?? 12)));
        $offset = ($page - 1) * $perPage;

        $conditions = ['1=1'];
        $params = [];

        if (!empty($filters['type'])) {
            $conditions[] = 'post_type = :type';
            $params['type'] = $filters['type'];
        }

        $search = trim((string) ($filters['search'] ?? ''));
        if ($search !== '') {
            $conditions[] = '(post_title LIKE :search OR post_slug LIKE :search)';
            $params['search'] = '%' . $search . '%';
        }

        $where = 'WHERE ' . implode(' AND ', $conditions);

        $countSql = "SELECT COUNT(*) FROM {$this->table} {$where}";
        $countStmt = $this->db->prepare($countSql);
        $countStmt->execute($params);
        $total = (int) $countStmt->fetchColumn();

        $sql = "
            SELECT
                p.*,
                u.display_name AS created_by_name
            FROM {$this->table} p
            LEFT JOIN users u ON u.id = p.post_author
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

    public function paginateByTermTaxonomy(int $termTaxonomyId, array $filters = []): array
    {
        $page = max(1, (int) ($filters['page'] ?? 1));
        $perPage = max(1, min(30, (int) ($filters['per_page'] ?? 12)));
        $offset = ($page - 1) * $perPage;

        $conditions = ['tr.term_taxonomy_id = :term_taxonomy_id'];
        $params = ['term_taxonomy_id' => $termTaxonomyId];

        if (!empty($filters['status'])) {
            $conditions[] = 'p.post_status = :status';
            $params['status'] = $filters['status'];
        }

        if (!empty($filters['type'])) {
            $conditions[] = 'p.post_type = :type';
            $params['type'] = $filters['type'];
        }

        $search = trim((string) ($filters['search'] ?? ''));
        if ($search !== '') {
            $conditions[] = '(p.post_title LIKE :search OR p.post_slug LIKE :search)';
            $params['search'] = '%' . $search . '%';
        }

        $where = 'WHERE ' . implode(' AND ', $conditions);

        $countSql = "
            SELECT COUNT(DISTINCT p.id)
            FROM {$this->table} p
            INNER JOIN term_relationships tr ON tr.object_id = p.id
            {$where}
        ";
        $countStmt = $this->db->prepare($countSql);
        $countStmt->execute($params);
        $total = (int) $countStmt->fetchColumn();

        $sql = "
            SELECT
                p.*,
                u.display_name AS created_by_name
            FROM {$this->table} p
            LEFT JOIN users u ON u.id = p.post_author
            INNER JOIN term_relationships tr ON tr.object_id = p.id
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
        $stmt = $this->db->prepare("
            SELECT p.*, u.display_name AS created_by_name
            FROM {$this->table} p
            LEFT JOIN users u ON u.id = p.post_author
            WHERE p.id = :id
            LIMIT 1
        ");
        $stmt->execute(['id' => $id]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return $result ?: null;
    }

    public function create(array $data): array
    {
        $data['created_at'] ??= date('Y-m-d H:i:s');
        $data['updated_at'] ??= date('Y-m-d H:i:s');

        $columns = array_keys($data);
        $placeholders = array_map(fn ($key) => ':' . $key, $columns);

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
        $data['updated_at'] = date('Y-m-d H:i:s');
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
        $sql = "SELECT id FROM {$this->table} WHERE post_slug = :slug";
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
