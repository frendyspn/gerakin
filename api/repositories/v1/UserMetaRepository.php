<?php

declare(strict_types=1);

namespace App\Repositories\v1;

use App\Core\Model;
use PDO;

class UserMetaRepository extends Model
{
    protected string $table = 'user_meta';

    public function set(int $userId, string $key, $value): void
    {
        $existing = $this->get($userId, $key);
        $payload = is_scalar($value) ? (string) $value : json_encode($value, JSON_UNESCAPED_SLASHES);

        if ($existing !== null) {
            $stmt = $this->db->prepare("UPDATE {$this->table} SET meta_value = :value WHERE user_id = :user_id AND meta_key = :meta_key");
            $stmt->execute([
                'value' => $payload,
                'user_id' => $userId,
                'meta_key' => $key,
            ]);
            return;
        }

        $stmt = $this->db->prepare("INSERT INTO {$this->table} (user_id, meta_key, meta_value) VALUES (:user_id, :meta_key, :value)");
        $stmt->execute([
            'user_id' => $userId,
            'meta_key' => $key,
            'value' => $payload,
        ]);
    }

    public function get(int $userId, string $key, $default = null)
    {
        $stmt = $this->db->prepare("SELECT meta_value FROM {$this->table} WHERE user_id = :user_id AND meta_key = :meta_key LIMIT 1");
        $stmt->execute([
            'user_id' => $userId,
            'meta_key' => $key,
        ]);
        $meta = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!$meta) {
            return $default;
        }

        $value = $meta['meta_value'];
        if ($this->looksLikeJson($value)) {
            $decoded = json_decode($value, true);
            if (json_last_error() === JSON_ERROR_NONE) {
                return $decoded;
            }
        }
        return $value;
    }

    public function all(int $userId): array
    {
        $stmt = $this->db->prepare("SELECT meta_key, meta_value FROM {$this->table} WHERE user_id = :user_id");
        $stmt->execute(['user_id' => $userId]);
        $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $result = [];
        foreach ($items as $item) {
            $value = $item['meta_value'];
            if ($this->looksLikeJson($value)) {
                $decoded = json_decode($value, true);
                if (json_last_error() === JSON_ERROR_NONE) {
                    $value = $decoded;
                }
            }
            $result[$item['meta_key']] = $value;
        }
        return $result;
    }

    public function mapForUsers(array $userIds): array
    {
        $userIds = array_values(array_unique(array_map('intval', $userIds)));
        if (empty($userIds)) {
            return [];
        }

        $placeholders = [];
        $params = [];
        foreach ($userIds as $index => $id) {
            $key = 'user_' . $index;
            $placeholders[] = ':' . $key;
            $params[$key] = $id;
        }

        $sql = "SELECT user_id, meta_key, meta_value FROM {$this->table} WHERE user_id IN (" . implode(',', $placeholders) . ')';
        $stmt = $this->db->prepare($sql);
        $stmt->execute($params);

        $result = [];
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $value = $row['meta_value'];
            if ($this->looksLikeJson($value)) {
                $decoded = json_decode($value, true);
                if (json_last_error() === JSON_ERROR_NONE) {
                    $value = $decoded;
                }
            }

            $result[(int) $row['user_id']][$row['meta_key']] = $value;
        }

        return $result;
    }

    public function delete(int $userId, string $key): void
    {
        $stmt = $this->db->prepare("DELETE FROM {$this->table} WHERE user_id = :user_id AND meta_key = :meta_key");
        $stmt->execute([
            'user_id' => $userId,
            'meta_key' => $key,
        ]);
    }

    private function looksLikeJson(string $value): bool
    {
        $value = trim($value);
        return (str_starts_with($value, '{') && str_ends_with($value, '}'))
            || (str_starts_with($value, '[') && str_ends_with($value, ']'));
    }
}
