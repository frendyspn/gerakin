<?php

declare(strict_types=1);

namespace App\Middleware;

use App\Core\Jwt;
use App\Core\Request;
use App\Repositories\v1\UserRepository;

class OptionalAuthMiddleware
{
    public function handle(Request $request, callable $next): void
    {
        $authHeader = $request->headers['Authorization'] ?? '';
        if ($authHeader && preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
            $token = trim($matches[1]);
            try {
                $payload = Jwt::decode($token);
                $userId = (int) ($payload['sub'] ?? 0);
                if ($userId > 0) {
                    $repository = new UserRepository();
                    $user = $repository->findById($userId);
                    if ($user) {
                        $request->user = $user;
                    }
                }
            } catch (\Throwable $th) {
                // abaikan token tidak valid pada akses publik
            }
        }

        $next();
    }
}
