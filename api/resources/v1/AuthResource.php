<?php

declare(strict_types=1);

namespace App\Resources\v1;

class AuthResource
{
    public static function user(array $user, array $meta = []): array
    {
        return [
            'id' => (int) $user['id'],
            'email' => $user['user_email'],
            'name' => $user['display_name'],
            'role' => $user['role'],
            'kwarda_id' => (int) $user['kwarda_id'],
            'kwarda_name' => $user['nama_kwarda'] ?? null,
            'verified_email' => (bool) $user['verified_email'],
            'status' => (int) $user['user_status'],
            'meta' => $meta,
        ];
    }

    public static function tokenResponse(array $user, array $meta, array $tokens): array
    {
        return [
            'user' => self::user($user, $meta),
            'tokens' => $tokens,
        ];
    }
}
