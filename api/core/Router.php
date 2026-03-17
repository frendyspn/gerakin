<?php

declare(strict_types=1);

namespace App\Core;

use App\Core\Response;

class Router
{
    private array $routes = [];

    public function add(string $method, string $pattern, array $handler, array $middleware = []): void
    {
        $this->routes[] = [
            'method' => strtoupper($method),
            'pattern' => $this->compilePattern($pattern),
            'original' => $pattern,
            'handler' => $handler,
            'middleware' => $middleware,
        ];
    }

    public function dispatch(Request $request): void
    {
        foreach ($this->routes as $route) {
            if ($route['method'] !== $request->method) {
                continue;
            }

            $matches = [];
            if (preg_match($route['pattern'], $request->path, $matches)) {
                $params = $this->extractParams($matches);
                $this->handle($request, $route, $params);
                return;
            }
        }

        Response::error('Endpoint tidak ditemukan', 404);
    }

    private function handle(Request $request, array $route, array $params): void
    {
        $handler = $route['handler'];
        [$controllerClass, $method] = $handler;
        if (!class_exists($controllerClass)) {
            Response::error('Controller tidak ditemukan', 500);
        }

        $controller = new $controllerClass($request);
        $middlewareStack = $route['middleware'];
        $next = function () use ($controller, $method, $params) {
            if (!method_exists($controller, $method)) {
                Response::error('Method tidak ditemukan', 500);
            }
            
            // Get method reflection to determine parameter types
            $reflection = new \ReflectionMethod($controller, $method);
            $methodParams = $reflection->getParameters();
            
            $convertedParams = [];
            foreach ($methodParams as $index => $param) {
                if (isset($params[$index])) {
                    $type = $param->getType();
                    if ($type && $type->getName() === 'int') {
                        // Convert to integer if the type hint is int
                        $convertedParams[] = (int)$params[$index];
                    } else {
                        // Use the original value for other types
                        $convertedParams[] = $params[$index];
                    }
                }
            }
            
            $controller->$method(...$convertedParams);
        };

        $this->runMiddleware($middlewareStack, $request, $next);
    }

    private function compilePattern(string $pattern): string
    {
        $regex = preg_replace('#:([a-zA-Z_][\w-]*)#', '(?P<$1>[^/]+)', $pattern);
        // Add optional trailing slash to all routes
        return '#^' . $regex . '/?$#';
    }

    private function extractParams(array $matches): array
    {
        $params = [];
        foreach ($matches as $key => $value) {
            if (is_string($key)) {
                $params[] = $value; // Only add values to indexed array for unpacking
            }
        }
        return $params;
    }

    private function runMiddleware(array $middlewareStack, Request $request, callable $next): void
    {
        $runner = $next;
        foreach (array_reverse($middlewareStack) as $middleware) {
            $runner = function () use ($middleware, $request, $runner) {
                [$class, $method, $options] = $middleware + [2 => []];
                $instance = new $class();
                $instance->$method($request, $runner, $options);
            };
        }
        $runner();
    }
}
