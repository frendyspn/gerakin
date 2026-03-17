<?php

declare(strict_types=1);

namespace App\Repositories\v1;

use App\Core\Model;
use PDO;

class MediaRepository extends Model
{
    private const DOCUMENT_MIME_TYPES = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'text/plain',
    ];

    public function create(array $data): array
    {
        $sql = "INSERT INTO media (file_name, file_path, mime_type, file_size, uploaded_by) 
                VALUES (:file_name, :file_path, :mime_type, :file_size, :uploaded_by)";
        
        $stmt = $this->db->prepare($sql);
        $stmt->execute($data);
        
        return [
            'id' => (int) $this->db->lastInsertId(),
            'file_name' => $data['file_name'],
            'file_path' => $data['file_path'],
            'mime_type' => $data['mime_type'],
            'file_size' => $data['file_size'],
            'uploaded_by' => $data['uploaded_by'],
            'created_at' => date('Y-m-d H:i:s')
        ];
    }

    public function findById(int $id): ?array
    {
        $sql = "SELECT * FROM media WHERE id = :id";
        $stmt = $this->db->prepare($sql);
        $stmt->execute(['id' => $id]);
        
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return $result ?: null;
    }

    public function findByUserId(int $userId): array
    {
        $sql = "SELECT * FROM media WHERE uploaded_by = :user_id ORDER BY created_at DESC";
        $stmt = $this->db->prepare($sql);
        $stmt->execute(['user_id' => $userId]);
        
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function paginate(array $options = []): array
    {
        $page = max(1, (int) ($options['page'] ?? 1));
        $perPage = max(1, min(48, (int) ($options['per_page'] ?? 16)));
        $offset = ($page - 1) * $perPage;

        [$whereClause, $params] = $this->buildFilters($options);

        $countSql = "SELECT COUNT(*) FROM media {$whereClause}";
        $countStmt = $this->db->prepare($countSql);
        $countStmt->execute($params);
        $total = (int) $countStmt->fetchColumn();

        $dataSql = "SELECT * FROM media {$whereClause} ORDER BY created_at DESC LIMIT :limit OFFSET :offset";
        $dataStmt = $this->db->prepare($dataSql);
        foreach ($params as $key => $value) {
            $dataStmt->bindValue(':' . $key, $value);
        }
        $dataStmt->bindValue(':limit', $perPage, PDO::PARAM_INT);
        $dataStmt->bindValue(':offset', $offset, PDO::PARAM_INT);
        $dataStmt->execute();
        $items = $dataStmt->fetchAll(PDO::FETCH_ASSOC);

        return [
            'items' => $items,
            'total' => $total,
            'page' => $page,
            'per_page' => $perPage,
        ];
    }

    private function buildFilters(array $options): array
    {
        $conditions = [];
        $params = [];

        $searchValue = trim((string) ($options['search'] ?? ''));
        if ($searchValue !== '') {
            $conditions[] = 'file_name LIKE :search';
            $params['search'] = '%' . $searchValue . '%';
        }

        $type = strtolower((string) ($options['type'] ?? 'all'));
        if ($type === 'image') {
            $conditions[] = 'mime_type LIKE :image_type';
            $params['image_type'] = 'image/%';
        } elseif ($type === 'document') {
            $placeholders = [];
            foreach (self::DOCUMENT_MIME_TYPES as $index => $mime) {
                $key = 'mime_' . $index;
                $placeholders[] = ':' . $key;
                $params[$key] = $mime;
            }
            if ($placeholders) {
                $conditions[] = 'mime_type IN (' . implode(', ', $placeholders) . ')';
            }
        }

        if (isset($options['uploaded_by']) && $options['uploaded_by'] !== '') {
            $conditions[] = 'uploaded_by = :uploaded_by';
            $params['uploaded_by'] = (int) $options['uploaded_by'];
        }

        if (empty($conditions)) {
            return ['', $params];
        }

        return ['WHERE ' . implode(' AND ', $conditions), $params];
    }
}
