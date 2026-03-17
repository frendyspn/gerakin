<?php

declare(strict_types=1);

namespace App\Repositories\v1;

use App\Core\Model;
use PDO;

class ProductMetaRepository extends Model
{
    protected string $table = 'product_meta';

    public function get(int $productId, string $key): ?string
    {
        $stmt = $this->db->prepare("SELECT meta_value FROM {$this->table} WHERE product_id = :product_id AND meta_key = :meta_key LIMIT 1");
        $stmt->execute([
            'product_id' => $productId,
            'meta_key' => $key
        ]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return $result['meta_value'] ?? null;
    }

    public function set(int $productId, string $key, string $value): void
    {
        $existing = $this->get($productId, $key);
        if ($existing !== null) {
            $stmt = $this->db->prepare("UPDATE {$this->table} SET meta_value = :value WHERE product_id = :product_id AND meta_key = :meta_key");
            $stmt->execute([
                'value' => $value,
                'product_id' => $productId,
                'meta_key' => $key
            ]);
            return;
        }

        $stmt = $this->db->prepare("INSERT INTO {$this->table} (product_id, meta_key, meta_value) VALUES (:product_id, :meta_key, :meta_value)");
        $stmt->execute([
            'product_id' => $productId,
            'meta_key' => $key,
            'meta_value' => $value
        ]);
    }

    public function all(int $productId): array
    {
        $stmt = $this->db->prepare("SELECT meta_key, meta_value FROM {$this->table} WHERE product_id = :product_id");
        $stmt->execute(['product_id' => $productId]);
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $result = [];
        foreach ($rows as $row) {
            $result[$row['meta_key']] = $row['meta_value'];
        }
        return $result;
    }
}
