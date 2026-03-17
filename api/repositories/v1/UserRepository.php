<?php

declare(strict_types=1);

namespace App\Repositories\v1;

use App\Core\Model;
use PDO;

class UserRepository extends Model
{
    protected string $table = 'users';

    public function create(array $data): array
    {
        $columns = array_keys($data);
        $placeholders = array_map(fn ($col) => ':' . $col, $columns);

        $sql = sprintf(
            'INSERT INTO %s (%s) VALUES (%s)',
            $this->table,
            implode(',', $columns),
            implode(',', $placeholders)
        );

        $stmt = $this->db->prepare($sql);
        $stmt->execute($data);

        return $this->findById((int) $this->db->lastInsertId());
    }

    public function update(int $id, array $data): bool
    {
        if (empty($data)) {
            return true;
        }

        $set = [];
        foreach ($data as $column => $value) {
            $set[] = sprintf('%s = :%s', $column, $column);
        }

        $sql = sprintf('UPDATE %s SET %s WHERE id = :id', $this->table, implode(',', $set));
        $data['id'] = $id;

        $stmt = $this->db->prepare($sql);
        return $stmt->execute($data);
    }

    public function findByEmail(string $email): ?array
    {
        $stmt = $this->db->prepare("SELECT * FROM {$this->table} WHERE user_email = :email LIMIT 1");
        $stmt->execute(['email' => $email]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        return $user ?: null;
    }
    
    public function findByEmailWithStatus(string $email): ?array
    {
        $stmt = $this->db->prepare("SELECT * FROM {$this->table} WHERE user_email = :email AND user_status != 2 LIMIT 1");
        $stmt->execute(['email' => $email]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        return $user ?: null;
    }

    public function findById(int $id): ?array
    {
        $stmt = $this->db->prepare("SELECT * FROM {$this->table} WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        return $user ?: null;
    }
    
    public function findByIdWithStatus(int $id): ?array
    {
        $stmt = $this->db->prepare("SELECT * FROM {$this->table} WHERE id = :id AND user_status != 2 LIMIT 1");
        $stmt->execute(['id' => $id]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        return $user ?: null;
    }

    public function findByIdWithKwarda(int $id): ?array
    {
        $sql = "SELECT u.*, k.nama_kwarda 
                FROM {$this->table} u 
                LEFT JOIN kwarda k ON u.kwarda_id = k.id 
                WHERE u.id = :id AND u.user_status != 2 
                LIMIT 1";
        $stmt = $this->db->prepare($sql);
        $stmt->execute(['id' => $id]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        return $user ?: null;
    }

    public function findByLogin(string $login): ?array
    {
        $stmt = $this->db->prepare("SELECT * FROM {$this->table} WHERE user_login = :login LIMIT 1");
        $stmt->execute(['login' => $login]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        return $user ?: null;
    }

    public function listByRoles(array $roles, array $filters = []): array
    {
        if (empty($roles)) {
            return [];
        }

        [$conditions, $params] = $this->buildRoleFilters($roles, $filters);
        $sql = "SELECT * FROM {$this->table} WHERE " . implode(' AND ', $conditions) . ' ORDER BY user_registered DESC';

        if (isset($filters['limit'])) {
            $limit = max(1, (int) $filters['limit']);
            $sql .= ' LIMIT ' . $limit;
            if (isset($filters['offset'])) {
                $offset = max(0, (int) $filters['offset']);
                $sql .= ' OFFSET ' . $offset;
            }
        }

        $stmt = $this->db->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function listByRolesWithKwarda(array $roles, array $filters = []): array
    {
        if (empty($roles)) {
            return [];
        }

        [$conditions, $params] = $this->buildRoleFilters($roles, $filters);
        $sql = "SELECT u.*, k.nama_kwarda 
                FROM {$this->table} u 
                LEFT JOIN kwarda k ON u.kwarda_id = k.id 
                WHERE " . implode(' AND ', $conditions) . ' ORDER BY u.user_registered DESC';

        if (isset($filters['limit'])) {
            $limit = max(1, (int) $filters['limit']);
            $sql .= ' LIMIT ' . $limit;
            if (isset($filters['offset'])) {
                $offset = max(0, (int) $filters['offset']);
                $sql .= ' OFFSET ' . $offset;
            }
        }

        $stmt = $this->db->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function countByRoles(array $roles, array $filters = []): int
    {
        if (empty($roles)) {
            return 0;
        }

        [$conditions, $params] = $this->buildRoleFilters($roles, $filters);
        $sql = "SELECT COUNT(*) AS total FROM {$this->table} WHERE " . implode(' AND ', $conditions);
        $stmt = $this->db->prepare($sql);
        $stmt->execute($params);

        return (int) $stmt->fetchColumn();
    }

    public function recordLogin(int $id): void
    {
        $stmt = $this->db->prepare("UPDATE {$this->table} SET last_login = NOW() WHERE id = :id");
        $stmt->execute(['id' => $id]);
    }

    public function setEmailVerified(int $userId): void
    {
        $stmt = $this->db->prepare("UPDATE {$this->table} SET verified_email = 1 WHERE id = :id");
        $stmt->execute(['id' => $userId]);
    }

    public function delete(int $id): bool
    {
        $stmt = $this->db->prepare("DELETE FROM {$this->table} WHERE id = :id");
        return $stmt->execute(['id' => $id]);
    }

    private function buildRoleFilters(array $roles, array $filters): array
    {
        $conditions = [];
        $params = [];

        $placeholders = [];
        foreach (array_values($roles) as $index => $role) {
            $key = 'role' . $index;
            $placeholders[] = ':' . $key;
            $params[$key] = $role;
        }
        $conditions[] = 'role IN (' . implode(',', $placeholders) . ')';

        if (array_key_exists('status', $filters)) {
            $conditions[] = 'user_status = :status';
            $params['status'] = (int) $filters['status'];
        }

        if (array_key_exists('kwarda_id', $filters)) {
            $conditions[] = 'kwarda_id = :kwarda_id';
            $params['kwarda_id'] = (int) $filters['kwarda_id'];
        }

        if (array_key_exists('verified', $filters)) {
            $conditions[] = 'verified_email = :verified';
            $params['verified'] = (int) $filters['verified'];
        }

        if (!empty($filters['search'])) {
            $conditions[] = '(display_name LIKE :search OR user_email LIKE :search)';
            $params['search'] = '%' . $filters['search'] . '%';
        }

        return [$conditions, $params];
    }
}
