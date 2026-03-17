<?php

declare(strict_types=1);

namespace App\Core;

abstract class Controller
{
    protected Request $request;

    public function __construct(Request $request)
    {
        $this->request = $request;
    }

    protected function json(array $data, int $status = 200): void
    {
        Response::success($data, $status);
    }

    protected function error(string $message, int $status = 400, array $errors = []): void
    {
        Response::error($message, $status, $errors);
    }
}
