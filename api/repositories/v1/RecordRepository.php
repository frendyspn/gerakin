<?php

declare(strict_types=1);

namespace App\Repositories\v1;

use App\Core\Model;
use PDO;

class RecordRepository extends Model
{
    protected string $table = 'record';

    public function create(array $data): int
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
        return (int) $this->db->lastInsertId();
    }

    public function updateByProject(int $projectId, array $data): void
    {
        if (!$data) {
            return;
        }
        $columns = [];
        foreach ($data as $key => $value) {
            $columns[] = $key . ' = :' . $key;
        }
        $sql = sprintf('UPDATE %s SET %s WHERE project_id = :project_id', $this->table, implode(',', $columns));
        $stmt = $this->db->prepare($sql);
        $data['project_id'] = $projectId;
        $stmt->execute($data);
    }
}
