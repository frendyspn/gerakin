<?php

declare(strict_types=1);

namespace App\Repositories\v1;

use App\Core\Model;
use PDO;

class OptionRepository extends Model
{
    protected string $table = 'options';

    public function get(string $name, $default = null)
    {
        $stmt = $this->db->prepare("SELECT option_value FROM {$this->table} WHERE option_name = :name LIMIT 1");
        $stmt->execute(['name' => $name]);
        $option = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!$option) {
            return $default;
        }

        $value = $option['option_value'];
        $decoded = json_decode($value, true);
        if (json_last_error() === JSON_ERROR_NONE) {
            return $decoded;
        }

        return $value;
    }

    public function set(string $name, $value, int $autoload = 1): void
    {
        $payload = is_scalar($value) ? (string) $value : json_encode($value, JSON_UNESCAPED_SLASHES);
        $exists = $this->get($name);
        if ($exists !== null) {
            $stmt = $this->db->prepare("UPDATE {$this->table} SET option_value = :value, autoload = :autoload WHERE option_name = :name");
            $stmt->execute([
                'value' => $payload,
                'autoload' => $autoload,
                'name' => $name,
            ]);
            return;
        }

        $stmt = $this->db->prepare("INSERT INTO {$this->table} (option_name, option_value, autoload) VALUES (:name, :value, :autoload)");
        $stmt->execute([
            'name' => $name,
            'value' => $payload,
            'autoload' => $autoload,
        ]);
    }
}
