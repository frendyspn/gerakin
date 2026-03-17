<?php

declare(strict_types=1);

namespace App\Repositories\v1;

use App\Core\Model;
use PDO;

class TermRepository extends Model
{
    private string $termsTable = 'terms';
    private string $taxonomyTable = 'term_taxonomy';

    public function paginateByTaxonomy(string $taxonomy, array $options = []): array
    {
        $page = max(1, (int) ($options['page'] ?? 1));
        $perPage = max(1, min(40, (int) ($options['per_page'] ?? 10)));
        $offset = ($page - 1) * $perPage;

        $filters = $this->buildFilters($taxonomy, $options);
        $whereClause = $filters['clause'];
        $params = $filters['params'];

        $countSql = "
            SELECT COUNT(*) 
            FROM {$this->taxonomyTable} tt
            INNER JOIN {$this->termsTable} t ON t.id = tt.term_id
            {$whereClause}
        ";
        $countStmt = $this->db->prepare($countSql);
        $countStmt->execute($params);
        $total = (int) $countStmt->fetchColumn();

        $sql = "
            SELECT
                tt.id AS taxonomy_id,
                tt.taxonomy,
                tt.description,
                tt.parent,
                tt.count,
                t.id AS term_id,
                t.name,
                t.slug,
                t.thumbnail
            FROM {$this->taxonomyTable} tt
            INNER JOIN {$this->termsTable} t ON t.id = tt.term_id
            {$whereClause}
            ORDER BY tt.id DESC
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

    public function paginateByTaxonomies(array $taxonomies, array $options = []): array
    {
        $page = max(1, (int) ($options['page'] ?? 1));
        $perPage = max(1, min(40, (int) ($options['per_page'] ?? 10)));
        $offset = ($page - 1) * $perPage;
        $filters = $this->buildFiltersForTaxonomies($taxonomies, $options);
        $whereClause = $filters['clause'];
        $params = $filters['params'];

        if ($whereClause === '' || empty($params)) {
            return [
                'items' => [],
                'total' => 0,
                'page' => $page,
                'per_page' => $perPage
            ];
        }

        $countSql = "
            SELECT COUNT(*) 
            FROM {$this->taxonomyTable} tt
            INNER JOIN {$this->termsTable} t ON t.id = tt.term_id
            {$whereClause}
        ";
        $countStmt = $this->db->prepare($countSql);
        $countStmt->execute($params);
        $total = (int) $countStmt->fetchColumn();

        $sql = "
            SELECT
                tt.id AS taxonomy_id,
                tt.taxonomy,
                tt.description,
                tt.parent,
                tt.count,
                t.id AS term_id,
                t.name,
                t.slug,
                t.thumbnail
            FROM {$this->taxonomyTable} tt
            INNER JOIN {$this->termsTable} t ON t.id = tt.term_id
            {$whereClause}
            ORDER BY tt.id DESC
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

    public function findNamesByIds(array $ids): array
    {
        if (empty($ids)) {
            return [];
        }

        $placeholders = implode(',', array_fill(0, count($ids), '?'));
        $sql = "
            SELECT tt.id AS taxonomy_id, t.id AS term_id, t.name
            FROM {$this->taxonomyTable} tt
            INNER JOIN {$this->termsTable} t ON t.id = tt.term_id
            WHERE tt.id IN ({$placeholders})
        ";

        $stmt = $this->db->prepare($sql);
        foreach ($ids as $index => $value) {
            $stmt->bindValue($index + 1, $value, PDO::PARAM_INT);
        }
        $stmt->execute();

        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $result = [];
        foreach ($rows as $row) {
            $taxonomyId = (int) ($row['taxonomy_id'] ?? 0);
            $termId = (int) ($row['term_id'] ?? 0);
            $name = $row['name'] ?? '';
            if ($taxonomyId > 0) {
                $result[$taxonomyId] = $name;
            }
            if ($termId > 0 && !isset($result['term_' . $termId])) {
                $result['term_' . $termId] = $name;
            }
        }
        return $result;
    }

    public function findCategoriesByProductIds(array $productIds, array $taxonomies = []): array
    {
        if (empty($productIds)) {
            return [];
        }

        $productPlaceholders = implode(',', array_fill(0, count($productIds), '?'));
        $sql = "
            SELECT
                pr.product_id,
                tt.taxonomy,
                t.name
            FROM product_relationships pr
            INNER JOIN term_taxonomy tt ON tt.id = pr.term_taxonomy_id
            INNER JOIN terms t ON t.id = tt.term_id
            WHERE pr.product_id IN ({$productPlaceholders})
        ";

        if (!empty($taxonomies)) {
            $sql .= ' AND tt.taxonomy IN (' . implode(',', array_fill(0, count($taxonomies), '?')) . ')';
        }

        $stmt = $this->db->prepare($sql);
        $offset = 1;
        foreach ($productIds as $productId) {
            $stmt->bindValue($offset++, $productId, PDO::PARAM_INT);
        }
        foreach ($taxonomies as $taxonomy) {
            $stmt->bindValue($offset++, $taxonomy);
        }
        $stmt->execute();

        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $result = [];
        foreach ($rows as $row) {
            $productId = (int) ($row['product_id'] ?? 0);
            $taxonomy = $row['taxonomy'] ?? '';
            $name = $row['name'] ?? '';
            if ($productId <= 0 || $taxonomy === '' || $name === '') {
                continue;
            }
            $result[$productId][$taxonomy][] = $name;
        }

        foreach ($result as $productId => $entries) {
            foreach ($entries as $taxonomy => $names) {
                $result[$productId][$taxonomy] = array_values(array_unique($names));
            }
        }

        return $result;
    }

    public function findProductIdsByTermTaxonomyId(int $termTaxonomyId): array
    {
        if ($termTaxonomyId <= 0) {
            return [];
        }

        $stmt = $this->db->prepare("
            SELECT product_id
            FROM product_relationships
            WHERE term_taxonomy_id = :taxonomy_id
        ");
        $stmt->execute(['taxonomy_id' => $termTaxonomyId]);
        $rows = $stmt->fetchAll(PDO::FETCH_COLUMN, 0);
        return array_values(array_filter(array_map('intval', $rows), fn ($value) => $value > 0));
    }

    public function findProductTaxonomyIdsByProductIds(array $productIds): array
    {
        if (empty($productIds)) {
            return [];
        }

        $rows = $this->fetchRelationshipIds('product_relationships', 'product_id', $productIds);
        $normalized = [];
        foreach ($rows as $productId => $ids) {
            $normalized[$productId] = array_values(array_filter(array_unique($ids), fn ($value) => $value > 0));
        }
        return $normalized;
    }

    public function findObjectTaxonomyIdsByObjectIds(array $objectIds): array
    {
        if (empty($objectIds)) {
            return [];
        }

        $rows = $this->fetchRelationshipIds('term_relationships', 'object_id', $objectIds);
        $normalized = [];
        foreach ($rows as $objectId => $ids) {
            $normalized[$objectId] = array_values(array_filter(array_unique($ids), fn ($value) => $value > 0));
        }
        return $normalized;
    }

    public function syncProductRelationships(int $productId, array $taxonomyIds): void
    {
        $this->syncRelationships('product_relationships', 'product_id', $productId, $taxonomyIds);
    }

    public function syncObjectRelationships(int $objectId, array $taxonomyIds): void
    {
        $this->syncRelationships('term_relationships', 'object_id', $objectId, $taxonomyIds);
    }

    public function findCategoriesByObjectIds(array $objectIds, array $taxonomies = []): array
    {
        if (empty($objectIds)) {
            return [];
        }

        $objectPlaceholders = implode(',', array_fill(0, count($objectIds), '?'));
        $sql = "
            SELECT
                tr.object_id,
                tt.taxonomy,
                t.name
            FROM term_relationships tr
            INNER JOIN term_taxonomy tt ON tt.id = tr.term_taxonomy_id
            INNER JOIN terms t ON t.id = tt.term_id
            WHERE tr.object_id IN ({$objectPlaceholders})
        ";

        if (!empty($taxonomies)) {
            $sql .= ' AND tt.taxonomy IN (' . implode(',', array_fill(0, count($taxonomies), '?')) . ')';
        }

        $stmt = $this->db->prepare($sql);
        $offset = 1;
        foreach ($objectIds as $objectId) {
            $stmt->bindValue($offset++, $objectId, PDO::PARAM_INT);
        }
        foreach ($taxonomies as $taxonomy) {
            $stmt->bindValue($offset++, $taxonomy);
        }
        $stmt->execute();

        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $result = [];
        foreach ($rows as $row) {
            $objectId = (int) ($row['object_id'] ?? 0);
            $taxonomy = $row['taxonomy'] ?? '';
            $name = $row['name'] ?? '';
            if ($objectId <= 0 || $taxonomy === '' || $name === '') {
                continue;
            }
            $result[$objectId][$taxonomy][] = $name;
        }

        foreach ($result as $objectId => $entries) {
            foreach ($entries as $taxonomy => $names) {
                $result[$objectId][$taxonomy] = array_values(array_unique($names));
            }
        }

        return $result;
    }

    private function fetchRelationshipIds(string $table, string $column, array $entityIds): array
    {
        if (empty($entityIds)) {
            return [];
        }

        $uniqueIds = array_values(array_unique(array_map('intval', $entityIds)));
        if (empty($uniqueIds)) {
            return [];
        }
        $placeholders = implode(',', array_fill(0, count($uniqueIds), '?'));
        $sql = "
            SELECT
                {$column} AS entity_id,
                term_taxonomy_id
            FROM {$table}
            WHERE {$column} IN ({$placeholders})
        ";

        $stmt = $this->db->prepare($sql);
        foreach ($uniqueIds as $index => $value) {
            $stmt->bindValue($index + 1, $value, PDO::PARAM_INT);
        }
        $stmt->execute();

        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $result = [];
        foreach ($rows as $row) {
            $entityId = (int) ($row['entity_id'] ?? 0);
            $taxonomyId = (int) ($row['term_taxonomy_id'] ?? 0);
            if ($entityId <= 0 || $taxonomyId <= 0) {
                continue;
            }
            $result[$entityId][] = $taxonomyId;
        }
        return $result;
    }

    private function syncRelationships(string $table, string $column, int $entityId, array $taxonomyIds): void
    {
        $clean = $this->normalizeRelationshipIds($taxonomyIds);
        $this->db->beginTransaction();
        try {
            $deleteStmt = $this->db->prepare("DELETE FROM {$table} WHERE {$column} = :entity");
            $deleteStmt->execute(['entity' => $entityId]);

            $clean = $this->filterExistingTaxonomyIds($clean);

            if (!empty($clean)) {
                $insertStmt = $this->db->prepare("
                    INSERT INTO {$table} ({$column}, term_taxonomy_id)
                    VALUES (:entity, :taxonomy_id)
                ");
                foreach ($clean as $taxonomyId) {
                    $insertStmt->execute([
                        'entity' => $entityId,
                        'taxonomy_id' => $taxonomyId
                    ]);
                }
            }

            $this->db->commit();
        } catch (\Throwable $exception) {
            $this->db->rollBack();
            throw $exception;
        }
    }

    private function normalizeRelationshipIds(array $ids): array
    {
        return array_values(array_filter(array_unique(array_map('intval', $ids)), fn ($value) => $value > 0));
    }

    private function filterExistingTaxonomyIds(array $taxonomyIds): array
    {
        if (empty($taxonomyIds)) {
            return [];
        }
        $placeholders = implode(',', array_fill(0, count($taxonomyIds), '?'));
        $stmt = $this->db->prepare("
            SELECT id
            FROM {$this->taxonomyTable}
            WHERE id IN ({$placeholders})
        ");

        foreach ($taxonomyIds as $index => $value) {
            $stmt->bindValue($index + 1, $value, PDO::PARAM_INT);
        }

        $stmt->execute();
        $rows = $stmt->fetchAll(PDO::FETCH_COLUMN, 0);
        return array_values(array_map('intval', array_unique($rows)));
    }

    public function findTaxonomy(string $taxonomy, int $id): ?array
    {
        $sql = "
            SELECT
                tt.id AS taxonomy_id,
                tt.taxonomy,
                tt.description,
                tt.parent,
                tt.count,
                t.id AS term_id,
                t.name,
                t.slug,
                t.thumbnail
            FROM {$this->taxonomyTable} tt
            INNER JOIN {$this->termsTable} t ON t.id = tt.term_id
            WHERE tt.taxonomy = :taxonomy AND tt.id = :id
            LIMIT 1
        ";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([
            'taxonomy' => $taxonomy,
            'id' => $id
        ]);

        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return $result ?: null;
    }

    public function findTaxonomyBySlug(string $taxonomy, string $slug): ?array
    {
        $sql = "
            SELECT
                tt.id AS taxonomy_id,
                tt.taxonomy,
                tt.description,
                tt.parent,
                tt.count,
                t.id AS term_id,
                t.name,
                t.slug,
                t.thumbnail
            FROM {$this->taxonomyTable} tt
            INNER JOIN {$this->termsTable} t ON t.id = tt.term_id
            WHERE tt.taxonomy = :taxonomy AND t.slug = :slug
            LIMIT 1
        ";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([
            'taxonomy' => $taxonomy,
            'slug' => $slug
        ]);

        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return $result ?: null;
    }

    public function findTaxonomyDetails(array $ids): array
    {
        $cleanIds = array_values(array_filter(array_unique(array_map('intval', $ids)), fn ($value) => $value > 0));
        if (empty($cleanIds)) {
            return [];
        }

        $placeholders = implode(',', array_fill(0, count($cleanIds), '?'));
        $sql = "
            SELECT
                tt.id AS taxonomy_id,
                tt.taxonomy,
                tt.parent,
                t.name,
                t.slug,
                t.thumbnail
            FROM {$this->taxonomyTable} tt
            INNER JOIN {$this->termsTable} t ON t.id = tt.term_id
            WHERE tt.id IN ({$placeholders})
        ";

        $stmt = $this->db->prepare($sql);
        foreach ($cleanIds as $index => $value) {
            $stmt->bindValue($index + 1, $value, PDO::PARAM_INT);
        }
        $stmt->execute();

        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $result = [];
        foreach ($rows as $row) {
            $taxonomyId = (int) ($row['taxonomy_id'] ?? 0);
            if ($taxonomyId <= 0) {
                continue;
            }
            $result[$taxonomyId] = [
                'id' => $taxonomyId,
                'taxonomy' => $row['taxonomy'] ?? '',
                'name' => $row['name'] ?? '',
                'slug' => $row['slug'] ?? '',
                'parent' => isset($row['parent']) ? (int) $row['parent'] : 0,
                'thumbnail' => $row['thumbnail'] ?? ''
            ];
        }

        return $result;
    }

    public function createTerm(array $payload): ?array
    {
        $this->db->beginTransaction();
        try {
            $termStmt = $this->db->prepare("INSERT INTO {$this->termsTable} (name, slug, term_group, thumbnail) VALUES (:name, :slug, :term_group, :thumbnail)");
            $termStmt->execute([
                'name' => $payload['name'],
                'slug' => $payload['slug'],
                'term_group' => $payload['term_group'] ?? 0,
                'thumbnail' => $payload['thumbnail'] ?? null
            ]);
            $termId = (int) $this->db->lastInsertId();

            $taxonomyStmt = $this->db->prepare("
                INSERT INTO {$this->taxonomyTable} (term_id, taxonomy, description, parent, count)
                VALUES (:term_id, :taxonomy, :description, :parent, :count)
            ");
            $taxonomyStmt->execute([
                'term_id' => $termId,
                'taxonomy' => $payload['taxonomy'],
                'description' => $payload['description'],
                'parent' => $payload['parent'],
                'count' => $payload['count'] ?? 0
            ]);
            $taxonomyId = (int) $this->db->lastInsertId();

            $this->db->commit();
            return $this->findTaxonomy($payload['taxonomy'], $taxonomyId);
        } catch (\Throwable $e) {
            $this->db->rollBack();
            throw $e;
        }
    }

    public function updateTerm(int $taxonomyId, array $payload): ?array
    {
        $record = $this->findTaxonomy($payload['taxonomy'], $taxonomyId);
        if (!$record) {
            return null;
        }

        $this->db->beginTransaction();
        try {
            $termStmt = $this->db->prepare("UPDATE {$this->termsTable} SET name = :name, slug = :slug, thumbnail = :thumbnail WHERE id = :term_id");
            $termStmt->execute([
                'name' => $payload['name'],
                'slug' => $payload['slug'],
                'thumbnail' => $payload['thumbnail'] ?? null,
                'term_id' => $record['term_id']
            ]);

            $taxonomyStmt = $this->db->prepare("
                UPDATE {$this->taxonomyTable}
                SET description = :description, parent = :parent
                WHERE id = :taxonomy_id
            ");
            $taxonomyStmt->execute([
                'description' => $payload['description'],
                'parent' => $payload['parent'],
                'taxonomy_id' => $taxonomyId
            ]);

            $this->db->commit();
            return $this->findTaxonomy($payload['taxonomy'], $taxonomyId);
        } catch (\Throwable $e) {
            $this->db->rollBack();
            throw $e;
        }
    }

    public function deleteTerm(string $taxonomy, int $taxonomyId): void
    {
        $record = $this->findTaxonomy($taxonomy, $taxonomyId);
        if (!$record) {
            return;
        }

        $this->db->beginTransaction();
        try {
            $stmt = $this->db->prepare("DELETE FROM {$this->taxonomyTable} WHERE id = :id AND taxonomy = :taxonomy");
            $stmt->execute([
                'id' => $taxonomyId,
                'taxonomy' => $taxonomy
            ]);

            $countStmt = $this->db->prepare("SELECT COUNT(*) FROM {$this->taxonomyTable} WHERE term_id = :term_id");
            $countStmt->execute(['term_id' => $record['term_id']]);
            $remaining = (int) $countStmt->fetchColumn();
            if ($remaining === 0) {
                $deleteTerm = $this->db->prepare("DELETE FROM {$this->termsTable} WHERE id = :id");
                $deleteTerm->execute(['id' => $record['term_id']]);
            }

            $this->db->commit();
        } catch (\Throwable $e) {
            $this->db->rollBack();
            throw $e;
        }
    }

    public function slugExists(string $slug, ?int $excludeTermId = null): bool
    {
        $sql = "SELECT id FROM {$this->termsTable} WHERE slug = :slug";
        if ($excludeTermId) {
            $sql .= " AND id != :exclude_id";
        }

        $stmt = $this->db->prepare($sql);
        $params = ['slug' => $slug];
        if ($excludeTermId) {
            $params['exclude_id'] = $excludeTermId;
        }
        $stmt->execute($params);
        return (bool) $stmt->fetchColumn();
    }

    private function buildFilters(string $taxonomy, array $options): array
    {
        $conditions = ['tt.taxonomy = :taxonomy'];
        $params = ['taxonomy' => $taxonomy];

        $search = trim((string) ($options['search'] ?? ''));
        if ($search !== '') {
            $conditions[] = 't.name LIKE :search';
            $params['search'] = '%' . $search . '%';
        }

        if (isset($options['parent'])) {
            $conditions[] = 'tt.parent = :parent';
            $params['parent'] = (int) $options['parent'];
        }

        $where = $conditions ? 'WHERE ' . implode(' AND ', $conditions) : '';
        return ['clause' => $where, 'params' => $params];
    }

    private function buildFiltersForTaxonomies(array $taxonomies, array $options): array
    {
        $filtered = array_values(array_filter(array_unique(array_map(fn ($value) => strtolower(trim((string) $value)), $taxonomies))));
        if (empty($filtered)) {
            return ['clause' => '', 'params' => []];
        }

        $conditions = [];
        $params = [];
        $placeholders = [];
        foreach ($filtered as $index => $value) {
            $key = 'taxonomy_' . $index;
            $placeholders[] = ':' . $key;
            $params[$key] = $value;
        }

        $conditions[] = 'tt.taxonomy IN (' . implode(',', $placeholders) . ')';

        $search = trim((string) ($options['search'] ?? ''));
        if ($search !== '') {
            $conditions[] = 't.name LIKE :search';
            $params['search'] = '%' . $search . '%';
        }

        if (isset($options['parent'])) {
            $conditions[] = 'tt.parent = :parent';
            $params['parent'] = (int) $options['parent'];
        }

        $where = $conditions ? 'WHERE ' . implode(' AND ', $conditions) : '';
        return ['clause' => $where, 'params' => $params];
    }
}
