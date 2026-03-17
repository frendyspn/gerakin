<?php

declare(strict_types=1);

namespace App\Resources\v1;

class UserResource
{
    public static function item(array $user, array $meta = []): array
    {
        return [
            'id' => (int) $user['id'],
            'email' => $user['user_email'],
            'name' => $user['display_name'],
            'role' => $user['role'],
            'status' => (int) $user['user_status'],
            'kwarda_id' => (int) $user['kwarda_id'],
            'kwarda_name' => $user['nama_kwarda'] ?? null,
            'verified_email' => (bool) $user['verified_email'],
            'registered_at' => $user['user_registered'],
            'last_login' => $user['last_login'] ?? null,
            'meta' => $meta,
        ];
    }

    public static function collection(array $users, array $metaMap = []): array
    {
        return array_map(function ($user) use ($metaMap) {
            $meta = $metaMap[(int) $user['id']] ?? [];
            return self::item($user, $meta);
        }, $users);
    }
}
