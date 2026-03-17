<?php

declare(strict_types=1);

namespace App\Middleware;

use App\Core\Jwt;
use App\Core\Request;
use App\Core\Response;
use App\Repositories\v1\UserRepository;

class AuthMiddleware
{
    public function handle(Request $request, callable $next): void
    {
        $authHeader = $request->headers['Authorization'] ?? '';
        if (!preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
            Response::error('Authorization header tidak ditemukan', 401);
        }

        $token = trim($matches[1]);
        try {
            $payload = Jwt::decode($token);
        } catch (\Throwable $th) {
            Response::error($th->getMessage(), 401);
        }

        $userId = (int) ($payload['sub'] ?? 0);
        if ($userId <= 0) {
            Response::error('Payload token tidak valid', 401);
        }

        $repository = new UserRepository();
        $user = $repository->findById($userId);
        if (!$user) {
            Response::error('Pengguna tidak ditemukan', 401);
        }

        $request->user = $user;
        $request->user['token_id'] = $payload['jti'] ?? null;
        $request->user['token'] = $token;

        $next();
    }
}
