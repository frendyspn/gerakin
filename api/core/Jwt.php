<?php

declare(strict_types=1);

namespace App\Core;

use DateTimeImmutable;

class Jwt
{
    public static function encode(array $payload, ?int $ttl = null): string
    {
        $header = ['alg' => 'HS256', 'typ' => 'JWT'];
        $ttl = $ttl ?? (int) env('JWT_TTL', 900);
        $now = new DateTimeImmutable();
        $payload = array_merge($payload, [
            'iat' => $now->getTimestamp(),
            'exp' => $now->getTimestamp() + $ttl,
        ]);

        $secret = env('JWT_SECRET');
        if (!$secret) {
            Response::error('JWT secret tidak diset', 500);
        }

        $segments = [
            self::urlsafeB64Encode(json_encode($header)),
            self::urlsafeB64Encode(json_encode($payload)),
        ];
        $signature = hash_hmac('sha256', implode('.', $segments), $secret, true);
        $segments[] = self::urlsafeB64Encode($signature);

        return implode('.', $segments);
    }

    public static function decode(string $token): array
    {
        $parts = explode('.', $token);
        if (count($parts) !== 3) {
            throw new \InvalidArgumentException('Token tidak valid');
        }

        [$header, $payload, $signature] = $parts;
        $secret = env('JWT_SECRET');
        if (!$secret) {
            Response::error('JWT secret tidak diset', 500);
        }

        $validSignature = hash_hmac('sha256', "$header.$payload", $secret, true);
        if (!hash_equals($validSignature, self::urlsafeB64Decode($signature))) {
            throw new \InvalidArgumentException('Signature tidak valid');
        }

        $decoded = json_decode(self::urlsafeB64Decode($payload), true);
        if (!$decoded) {
            throw new \InvalidArgumentException('Payload tidak valid');
        }

        if (($decoded['exp'] ?? 0) < time()) {
            throw new \InvalidArgumentException('Token kadaluarsa');
        }

        return $decoded;
    }

    private static function urlsafeB64Encode(string $data): string
    {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }

    private static function urlsafeB64Decode(string $data): string
    {
        $remainder = strlen($data) % 4;
        if ($remainder) {
            $data .= str_repeat('=', 4 - $remainder);
        }
        return base64_decode(strtr($data, '-_', '+/'));
    }
}
