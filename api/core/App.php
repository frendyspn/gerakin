<?php

declare(strict_types=1);

namespace App\Core;

use Throwable;

class App
{
    private Router $router;

    public function __construct()
    {
        $this->router = new Router();
    }

    public function registerRoutes(array $routes): void
    {
        foreach ($routes as $route) {
            $this->router->add(
                $route['method'],
                $route['path'],
                $route['handler'],
                $route['middleware'] ?? []
            );
        }
    }

    public function run(): void
    {
        $request = new Request();
        Logger::info('Incoming request', [
            'method' => $request->method,
            'path' => $request->path,
            'query' => $request->query,
            'body' => $request->method === 'GET' ? [] : $request->body,
        ]);
        try {
            $this->router->dispatch($request);
        } catch (Throwable $th) {
            Logger::error('Unhandled exception', [
                'message' => $th->getMessage(),
                'trace' => $th->getTraceAsString(),
            ]);
            $code = (int) $th->getCode();
            $status = $code >= 400 && $code <= 599 ? $code : 500;
            Response::error(
                env('APP_DEBUG', 'false') === 'true' ? $th->getMessage() : 'Terjadi kesalahan pada server',
                $status
            );
        }
    }
}
