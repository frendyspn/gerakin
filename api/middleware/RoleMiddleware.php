<?php

declare(strict_types=1);

namespace App\Middleware;

use App\Core\Request;
use App\Core\Response;

class RoleMiddleware
{
    public function handle(Request $request, callable $next, array $options = []): void
    {
        $allowed = $options['roles'] ?? [];
        if (empty($allowed)) {
            $next();
            return;
        }

        $role = $request->user['role'] ?? null;
        if (!$role || !in_array($role, $allowed, true)) {
            Response::error('Akses ditolak', 403);
        }

        $next();
    }
}
