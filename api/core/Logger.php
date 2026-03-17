<?php

declare(strict_types=1);

namespace App\Core;

class Logger
{
    private const FILE = '../storage/logs/app.log';

    public static function info(string $message, array $context = []): void
    {
        self::write('INFO', $message, $context);
    }

    public static function error(string $message, array $context = []): void
    {
        self::write('ERROR', $message, $context);
    }

    public static function warning(string $message, array $context = []): void
    {
        self::write('WARNING', $message, $context);
    }

    private static function write(string $level, string $message, array $context): void
    {
        $record = [
            'time' => date('c'),
            'level' => $level,
            'message' => $message,
            'context' => $context,
        ];

        $logPath = base_path(self::FILE);
        $dir = dirname($logPath);
        if (!is_dir($dir)) {
            @mkdir($dir, 0777, true);
        }

        $payload = json_encode($record, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        @file_put_contents($logPath, $payload . PHP_EOL, FILE_APPEND);
    }
}
