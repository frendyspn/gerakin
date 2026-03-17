<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\KwardaRepository;
use App\Repositories\v1\UserMetaRepository;
use App\Repositories\v1\UserRepository;
use App\Resources\v1\UserResource;

class UserService
{
    private const ROLE_CONFIG = [
        'anggota' => [
            'required' => [
                'email',
                'password',
                'nama_lengkap',
                'nip_pramuka',
                'tingkat_keanggotaan',
                'alamat_lengkap',
                'tanggal_lahir',
                'kwarda_id',
            ],
            'name_key' => 'nama_lengkap',
            'email_field' => 'email',
            'requires_kwarda' => true,
            'meta_map' => [
                'nip_pramuka' => 'nip_pramuka',
                'tingkat_keanggotaan' => 'tingkat_keanggotaan',
                'alamat_lengkap' => 'alamat_lengkap',
                'tanggal_lahir' => 'tanggal_lahir',
                'nik' => 'nik',
                'kwarda_id' => 'kwarda_id',
            ],
        ],
        'mitra' => [
            'required' => [
                'nama_perusahaan',
                'alamat_perusahaan',
                'alamat_gudang',
                'telepon_perusahaan',
                'email_perusahaan',
                'nama_pic',
                'no_ktp',
                'alamat_pic',
                'telepon_pic',
                'email',
                'password',
            ],
            'name_key' => 'nama_perusahaan',
            'email_field' => 'email',
            'meta_map' => [
                'nama_perusahaan' => 'nama_perusahaan',
                'alamat_perusahaan' => 'alamat_perusahaan',
                'alamat_gudang' => 'alamat_gudang',
                'telepon_perusahaan' => 'telepon_perusahaan',
                'email_perusahaan' => 'email_perusahaan',
                'nama_pic' => 'nama_pic',
                'no_ktp' => 'no_ktp',
                'alamat_pic' => 'alamat_pic',
                'telepon_pic' => 'telepon_pic',
            ],
        ],
        'admin_kwarda' => [
            'required' => [
                'email',
                'password',
                'nama_lengkap',
                'nip_pramuka',
                'alamat_lengkap',
                'tanggal_lahir',
                'kwarda_id',
            ],
            'name_key' => 'nama_lengkap',
            'email_field' => 'email',
            'requires_kwarda' => true,
            'meta_map' => [
                'nip_pramuka' => 'nip_pramuka',
                'alamat_lengkap' => 'alamat_lengkap',
                'tanggal_lahir' => 'tanggal_lahir',
                'nik' => 'nik',
                'kwarda_id' => 'kwarda_id',
            ],
        ],
        'admin_kga' => [
            'required' => ['email', 'password', 'nama_lengkap', 'alamat', 'tanggal_lahir'],
            'name_key' => 'nama_lengkap',
            'email_field' => 'email',
            'meta_map' => [
                'alamat' => 'alamat_lengkap',
                'tanggal_lahir' => 'tanggal_lahir',
                'nik' => 'nik',
            ],
        ],
        'super_admin' => [
            'required' => ['email', 'password', 'nama_lengkap'],
            'name_key' => 'nama_lengkap',
            'email_field' => 'email',
            'meta_map' => [
                'telepon' => 'telepon',
            ],
        ],
        'umum' => [
            'required' => ['email', 'password', 'nama_lengkap', 'alamat_lengkap', 'tanggal_lahir'],
            'name_key' => 'nama_lengkap',
            'email_field' => 'email',
            'meta_map' => [
                'alamat_lengkap' => 'alamat_lengkap',
                'tanggal_lahir' => 'tanggal_lahir',
                'nik' => 'nik',
            ],
        ],
    ];

    private UserRepository $users;
    private UserMetaRepository $meta;
    private KwardaRepository $kwarda;

    public function __construct()
    {
        $this->users = new UserRepository();
        $this->meta = new UserMetaRepository();
        $this->kwarda = new KwardaRepository();
    }

    public function listAnggota(array $query, array $actor): array
    {
        [$filters, $pagination] = $this->prepareFilters($query);
        if (($actor['role'] ?? '') === 'admin_kwarda') {
            $filters['kwarda_id'] = $this->getActorKwardaId($actor);
        }
        return $this->buildListResponse(['anggota'], $filters, $pagination);
    }

    public function createAnggota(array $payload, array $actor): array
    {
        if (($actor['role'] ?? '') === 'admin_kwarda') {
            $payload['kwarda_id'] = $this->getActorKwardaId($actor);
        }

        $user = $this->createUserWithConfig($payload, 'anggota');
        return $this->formatSingle((int) $user['id']);
    }

    public function detailAnggota(int $id, array $actor): array
    {
        $user = $this->findTargetUser($id, ['anggota'], $actor);
        $meta = $this->meta->all((int) $user['id']);
        return UserResource::item($user, $meta);
    }

    public function updateAnggota(int $id, array $payload, array $actor): array
    {
        $user = $this->findTargetUser($id, ['anggota'], $actor);
        if (($actor['role'] ?? '') === 'admin_kwarda') {
            $payload['kwarda_id'] = $this->getActorKwardaId($actor);
        }

        $updated = $this->updateUserWithConfig($user, $payload, 'anggota');
        $meta = $this->meta->all((int) $user['id']);
        return UserResource::item($updated, $meta);
    }

    public function deleteAnggota(int $id, array $actor): array
    {
        $user = $this->findTargetUser($id, ['anggota'], $actor);
        $this->users->delete((int) $user['id']);
        return ['message' => 'Pengguna anggota berhasil dihapus'];
    }

    public function listMitra(array $query): array
    {
        [$filters, $pagination] = $this->prepareFilters($query);
        return $this->buildListResponse(['mitra'], $filters, $pagination);
    }

    public function listUmum(array $query): array
    {
        [$filters, $pagination] = $this->prepareFilters($query);
        return $this->buildListResponse(['umum'], $filters, $pagination);
    }

    public function createMitra(array $payload): array
    {
        $user = $this->createUserWithConfig($payload, 'mitra');
        return $this->formatSingle((int) $user['id']);
    }

    public function detailMitra(int $id): array
    {
        $user = $this->findTargetUser($id, ['mitra']);
        $meta = $this->meta->all((int) $user['id']);
        return UserResource::item($user, $meta);
    }

    public function detailUmum(int $id): array
    {
        $user = $this->findTargetUser($id, ['umum']);
        $meta = $this->meta->all((int) $user['id']);
        return UserResource::item($user, $meta);
    }

    public function updateMitra(int $id, array $payload): array
    {
        $user = $this->findTargetUser($id, ['mitra']);
        $updated = $this->updateUserWithConfig($user, $payload, 'mitra');
        $meta = $this->meta->all((int) $user['id']);
        return UserResource::item($updated, $meta);
    }

    public function deleteMitra(int $id): array
    {
        $user = $this->findTargetUser($id, ['mitra']);
        $this->users->delete((int) $user['id']);
        return ['message' => 'Pengguna mitra berhasil dihapus'];
    }

    public function createUmum(array $payload): array
    {
        $user = $this->createUserWithConfig($payload, 'umum');
        return $this->formatSingle((int) $user['id']);
    }

    public function updateUmum(int $id, array $payload): array
    {
        $user = $this->findTargetUser($id, ['umum']);
        $updated = $this->updateUserWithConfig($user, $payload, 'umum');
        $meta = $this->meta->all((int) $user['id']);
        return UserResource::item($updated, $meta);
    }

    public function deleteUmum(int $id): array
    {
        $user = $this->findTargetUser($id, ['umum']);
        $this->users->delete((int) $user['id']);
        return ['message' => 'Pengguna umum berhasil dihapus'];
    }

    public function listKwardaAdmins(array $query): array
    {
        [$filters, $pagination] = $this->prepareFilters($query);
        return $this->buildListResponse(['admin_kwarda'], $filters, $pagination);
    }

    public function createKwardaAdmin(array $payload): array
    {
        $user = $this->createUserWithConfig($payload, 'admin_kwarda');
        return $this->formatSingle((int) $user['id']);
    }

    public function detailKwardaAdmin(int $id): array
    {
        $user = $this->findTargetUser($id, ['admin_kwarda']);
        $meta = $this->meta->all((int) $user['id']);
        return UserResource::item($user, $meta);
    }

    public function updateKwardaAdmin(int $id, array $payload): array
    {
        $user = $this->findTargetUser($id, ['admin_kwarda']);
        $updated = $this->updateUserWithConfig($user, $payload, 'admin_kwarda');
        $meta = $this->meta->all((int) $user['id']);
        return UserResource::item($updated, $meta);
    }

    public function deleteKwardaAdmin(int $id): array
    {
        $user = $this->findTargetUser($id, ['admin_kwarda']);
        $this->users->delete((int) $user['id']);
        return ['message' => 'Admin kwarda berhasil dihapus'];
    }

    public function listAdmins(array $query): array
    {
        [$filters, $pagination] = $this->prepareFilters($query);
        $roles = ['admin_kga', 'super_admin'];
        if (!empty($query['role']) && in_array($query['role'], $roles, true)) {
            $roles = [$query['role']];
        }
        return $this->buildListResponse($roles, $filters, $pagination);
    }

    public function createAdmin(array $payload): array
    {
        $role = $payload['role'] ?? null;
        if (!$role || !in_array($role, ['admin_kga', 'super_admin'], true)) {
            Response::error('Role admin tidak valid', 422);
        }

        $user = $this->createUserWithConfig($payload, $role);
        return $this->formatSingle((int) $user['id']);
    }

    public function detailAdmin(int $id): array
    {
        $user = $this->findTargetUser($id, ['admin_kga', 'super_admin']);
        $meta = $this->meta->all((int) $user['id']);
        return UserResource::item($user, $meta);
    }

    public function updateAdmin(int $id, array $payload): array
    {
        $user = $this->findTargetUser($id, ['admin_kga', 'super_admin']);
        $targetRole = $payload['role'] ?? $user['role'];
        if (!in_array($targetRole, ['admin_kga', 'super_admin'], true)) {
            Response::error('Role admin tidak valid', 422);
        }

        if ($targetRole !== $user['role']) {
            $this->users->update((int) $user['id'], ['role' => $targetRole]);
            $user['role'] = $targetRole;
        }

        $updated = $this->updateUserWithConfig($user, $payload, $targetRole);
        $meta = $this->meta->all((int) $user['id']);
        return UserResource::item($updated, $meta);
    }

    public function deleteAdmin(int $id): array
    {
        $user = $this->findTargetUser($id, ['admin_kga', 'super_admin']);
        $this->users->delete((int) $user['id']);
        return ['message' => 'Admin berhasil dihapus'];
    }

    public function activateUser(int $id, string $type, array $actor): array
    {
        $normalizedType = $this->normalizeActionType($type);
        $validTypes = ['anggota', 'umum', 'mitra', 'admin_kwarda', 'admin_kga', 'super_admin'];
        if (!in_array($normalizedType, $validTypes, true)) {
            Response::error('Tipe pengguna tidak valid', 422);
        }
        
        // Check if actor has permission to activate this user type
        $this->validateActivationPermission($actor, $normalizedType);
        
        $user = $this->findTargetUser($id, [$normalizedType], $actor);
        
        // Update user status to active (1)
        $result = $this->users->update((int) $user['id'], [
            'user_status' => 1
        ]);
        
        if (!$result) {
            Response::error('Gagal mengaktifkan pengguna', 500);
        }
        
        // Return updated user details
        $updatedUser = $this->users->findByIdWithKwarda((int) $user['id']);
        $meta = $this->meta->all((int) $user['id']);
        return UserResource::item($updatedUser, $meta);
    }
    
    public function suspendUser(int $id, string $type, array $actor): array
    {
        $normalizedType = $this->normalizeActionType($type);
        $validTypes = ['anggota', 'umum', 'mitra', 'admin_kwarda', 'admin_kga', 'super_admin'];
        if (!in_array($normalizedType, $validTypes, true)) {
            Response::error('Tipe pengguna tidak valid', 422);
        }
        
        // Check if actor has permission to suspend this user type
        $this->validateActivationPermission($actor, $normalizedType);
        
        $user = $this->findTargetUser($id, [$normalizedType], $actor);
        
        // Update user status to suspended (2)
        $result = $this->users->update((int) $user['id'], [
            'user_status' => 2
        ]);
        
        if (!$result) {
            Response::error('Gagal men-suspend pengguna', 500);
        }
        
        // Return updated user details
        $updatedUser = $this->users->findByIdWithKwarda((int) $user['id']);
        $meta = $this->meta->all((int) $user['id']);
        return UserResource::item($updatedUser, $meta);
    }
    
    private function validateActivationPermission(array $actor, string $targetType): void
    {
        $actorRole = $actor['role'] ?? '';
        
        // Define permission rules for activation/suspension
        $permissions = [
            // Super admin can manage all types
            'super_admin' => ['anggota', 'umum', 'mitra', 'admin_kwarda', 'admin_kga', 'super_admin'],
            // Admin KGA can manage most types except super admin
            'admin_kga' => ['anggota', 'umum', 'mitra', 'admin_kwarda', 'admin_kga'],
            // Admin Kwarda can only manage anggota in their kwarda
            'admin_kwarda' => ['anggota'],
        ];
        
        $allowedTypes = $permissions[$actorRole] ?? [];
        
        if (!in_array($targetType, $allowedTypes, true)) {
            Response::error('Anda tidak memiliki izin untuk mengelola tipe pengguna ini', 403);
        }
        
        // Additional check for admin_kwarda to ensure they manage only their own region
        if ($actorRole === 'admin_kwarda' && $targetType === 'anggota') {
            // The findTargetUser method already handles this check
        }
    }

    private function prepareFilters(array $query): array
    {
        $filters = [];
        if (array_key_exists('status', $query)) {
            $filters['status'] = (int) $query['status'];
        }
        if (array_key_exists('kwarda_id', $query)) {
            $kwardaId = (int) $query['kwarda_id'];
            if ($kwardaId > 0) {
                $filters['kwarda_id'] = $kwardaId;
            }
        }
        if (array_key_exists('verified', $query)) {
            $filters['verified'] = (int) $query['verified'];
        }
        if (!empty($query['search'])) {
            $filters['search'] = trim((string) $query['search']);
        }

        $pagination = $this->extractPagination($query);
        $filters['limit'] = $pagination['limit'];
        $filters['offset'] = $pagination['offset'];

        return [$filters, $pagination];
    }

    private function extractPagination(array $query): array
    {
        $perPage = isset($query['per_page']) ? (int) $query['per_page'] : 20;
        $perPage = max(1, min($perPage, 100));
        $page = isset($query['page']) ? (int) $query['page'] : 1;
        $page = max(1, $page);

        return [
            'page' => $page,
            'per_page' => $perPage,
            'limit' => $perPage,
            'offset' => ($page - 1) * $perPage,
        ];
    }

    private function buildListResponse(array $roles, array $filters, array $pagination): array
    {
        $rows = $this->users->listByRolesWithKwarda($roles, $filters);
        $metaMap = $this->meta->mapForUsers(array_column($rows, 'id'));
        $countFilters = $this->withoutPagination($filters);
        $total = $this->users->countByRoles($roles, $countFilters);

        return [
            'items' => UserResource::collection($rows, $metaMap),
            'pagination' => [
                'page' => $pagination['page'],
                'per_page' => $pagination['per_page'],
                'total' => $total,
            ],
        ];
    }

    private function withoutPagination(array $filters): array
    {
        unset($filters['limit'], $filters['offset']);
        return $filters;
    }

    private function formatSingle(int $userId): array
    {
        $user = $this->users->findByIdWithKwarda($userId);
        if (!$user) {
            Response::error('Pengguna tidak ditemukan', 404);
        }
        $meta = $this->meta->all($userId);
        return UserResource::item($user, $meta);
    }

    private function createUserWithConfig(array $payload, string $role): array
    {
        $config = self::ROLE_CONFIG[$role] ?? null;
        if (!$config) {
            Response::error('Role pengguna tidak dikenali', 422);
        }

        $this->validate($payload, $config['required'] ?? []);

        $emailField = $config['email_field'] ?? 'email';
        $email = $payload[$emailField] ?? $payload['email'] ?? null;
        if (!$email) {
            Response::error('Email wajib diisi', 422);
        }

        $this->ensureUniqueEmail($email);

        if (($config['requires_kwarda'] ?? false)) {
            $kwardaId = (int) ($payload['kwarda_id'] ?? 0);
            if ($kwardaId <= 0) {
                Response::error('kwarda_id wajib diisi', 422);
            }
            $this->ensureKwardaExists($kwardaId);
        } elseif (array_key_exists('kwarda_id', $payload) && (int) $payload['kwarda_id'] > 0) {
            $this->ensureKwardaExists((int) $payload['kwarda_id']);
        }

        $nameKey = $config['name_key'] ?? 'nama_lengkap';
        $name = $payload[$nameKey] ?? $payload['display_name'] ?? $email;

        $userData = [
            'user_login' => $this->generateUserLogin($email),
            'user_pass' => password_hash($payload['password'], PASSWORD_BCRYPT),
            'user_email' => $email,
            'user_nicename' => $name,
            'display_name' => $name,
            'role' => $role,
            'kwarda_id' => (int) ($payload['kwarda_id'] ?? 0),
            'verified_email' => (int) ($payload['verified_email'] ?? 1),
            'user_status' => (int) ($payload['user_status'] ?? 0),
        ];

        $user = $this->users->create($userData);
        $this->syncMeta((int) $user['id'], $payload, $config['meta_map'] ?? []);
        return $user;
    }

    private function updateUserWithConfig(array $user, array $payload, string $role): array
    {
        $config = self::ROLE_CONFIG[$role] ?? null;
        if (!$config) {
            Response::error('Role pengguna tidak dikenali', 422);
        }

        $updates = [];
        if (isset($payload['email']) && $payload['email'] !== $user['user_email']) {
            $this->ensureUniqueEmail($payload['email'], (int) $user['id']);
            $updates['user_email'] = $payload['email'];
        }

        $nameKey = $config['name_key'] ?? 'nama_lengkap';
        if (isset($payload[$nameKey])) {
            $updates['display_name'] = $payload[$nameKey];
            $updates['user_nicename'] = $payload[$nameKey];
        } elseif (isset($payload['display_name'])) {
            $updates['display_name'] = $payload['display_name'];
            $updates['user_nicename'] = $payload['display_name'];
        }

        if (array_key_exists('kwarda_id', $payload)) {
            $kwardaId = (int) $payload['kwarda_id'];
            if (($config['requires_kwarda'] ?? false) && $kwardaId <= 0) {
                Response::error('kwarda_id wajib diisi', 422);
            }
            if ($kwardaId > 0) {
                $this->ensureKwardaExists($kwardaId);
            }
            $updates['kwarda_id'] = $kwardaId;
        }

        if (!empty($payload['password'])) {
            $updates['user_pass'] = password_hash($payload['password'], PASSWORD_BCRYPT);
        }

        if (array_key_exists('user_status', $payload)) {
            $updates['user_status'] = (int) $payload['user_status'];
        }

        if (array_key_exists('verified_email', $payload)) {
            $updates['verified_email'] = (int) $payload['verified_email'];
        }

        if ($updates) {
            $this->users->update((int) $user['id'], $updates);
        }

        $this->syncMeta((int) $user['id'], $payload, $config['meta_map'] ?? []);
        return $this->users->findByIdWithKwarda((int) $user['id']);
    }

    private function findTargetUser(int $id, array $roles, array $actor = []): array
    {
        $user = $this->users->findByIdWithKwarda($id);
        if (!$user || !in_array($user['role'], $roles, true)) {
            Response::error('Pengguna tidak ditemukan', 404);
        }

        if (($actor['role'] ?? '') === 'admin_kwarda' && $user['role'] === 'anggota') {
            $actorKwarda = (int) ($actor['kwarda_id'] ?? 0);
            if ($actorKwarda <= 0 || $actorKwarda !== (int) $user['kwarda_id']) {
                Response::error('Pengguna tidak ditemukan', 404);
            }
        }

        return $user;
    }

    private function getActorKwardaId(array $actor): int
    {
        $kwardaId = (int) ($actor['kwarda_id'] ?? 0);
        if ($kwardaId <= 0) {
            Response::error('Akun admin kwarda belum terhubung dengan kwarda', 422);
        }
        return $kwardaId;
    }

    private function syncMeta(int $userId, array $payload, array $map, bool $skipMissing = true): void
    {
        foreach ($map as $payloadKey => $metaKey) {
            if ($skipMissing && !array_key_exists($payloadKey, $payload)) {
                continue;
            }
            $value = $payload[$payloadKey] ?? null;
            if ($value === null || $value === '') {
                continue;
            }
            $this->meta->set($userId, $metaKey, $value);
        }
    }

    private function validate(array $payload, array $required): void
    {
        $missing = [];
        foreach ($required as $field) {
            if (!array_key_exists($field, $payload) || $payload[$field] === '' || $payload[$field] === null) {
                $missing[] = $field;
            }
        }

        if ($missing) {
            Response::error('Field wajib: ' . implode(', ', $missing), 422);
        }
    }

    private function ensureUniqueEmail(string $email, ?int $ignoreId = null): void
    {
        $existing = $this->users->findByEmail($email);
        if ($existing && (int) $existing['id'] !== $ignoreId) {
            Response::error('Email sudah terdaftar', 422);
        }
    }

    private function ensureKwardaExists(int $kwardaId): void
    {
        if ($kwardaId <= 0 || !$this->kwarda->find($kwardaId)) {
            Response::error('Kwarda tidak ditemukan', 422);
        }
    }

    private function normalizeActionType(string $type): string
    {
        $aliases = [
            'kwarda' => 'admin_kwarda'
        ];
        $value = strtolower(trim($type));
        return $aliases[$value] ?? $value;
    }

    private function generateUserLogin(string $email): string
    {
        $base = preg_replace('/[^a-z0-9]/i', '', strstr($email, '@', true) ?: $email);
        return strtolower(($base ?: 'user') . time());
    }
}
