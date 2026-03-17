<?php

declare(strict_types=1);

namespace App\Core;

class Request
{
    public string $method;
    public string $path;
    public array $headers;
    public array $query;
    public array $body;
    public array $files;
    public ?array $user = null;

    public function __construct()
    {
        $this->method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
        $this->path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?? '/';
        $this->headers = $this->parseHeaders();
        $this->query = $_GET ?? [];
        $this->body = $this->parseBody();
        $this->files = $_FILES ?? [];
    }

    protected function parseHeaders(): array
    {
        $headers = [];
        foreach ($_SERVER as $key => $value) {
            if (str_starts_with($key, 'HTTP_')) {
                $header = str_replace(' ', '-', ucwords(strtolower(str_replace('_', ' ', substr($key, 5)))));
                $headers[$header] = $value;
            }
        }
        if (isset($_SERVER['CONTENT_TYPE'])) {
            $headers['Content-Type'] = $_SERVER['CONTENT_TYPE'];
        }
        if (isset($_SERVER['AUTHORIZATION'])) {
            $headers['Authorization'] = $_SERVER['AUTHORIZATION'];
        }
        return $headers;
    }

    protected function parseBody(): array
    {
        if ($this->method === 'GET') {
            return $_GET ?? [];
        }

        // Check if it's a multipart/form-data request (for file uploads)
        $contentType = $this->headers['Content-Type'] ?? '';
        if (strpos($contentType, 'multipart/form-data') !== false || !empty($_FILES)) {
            return $_POST ?? [];
        }

        $input = file_get_contents('php://input');
        if ($input === false || $input === '') {
            return $_POST ?? [];
        }

        $decoded = json_decode($input, true);
        if (json_last_error() === JSON_ERROR_NONE) {
            return $decoded;
        }

        parse_str($input, $parsed);
        return $parsed;
    }

    public function input(string $key, $default = null)
    {
        return $this->body[$key] ?? $this->query[$key] ?? $default;
    }
    
    public function file(string $key, $default = null)
    {
        return $this->files[$key] ?? $default;
    }
}
