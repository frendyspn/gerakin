<?php

declare(strict_types=1);

namespace App\Utils;

final class OrderStatus
{
    public const ORDER_PENDING_KWARDA = 'MK';
    public const ORDER_PENDING_KGA = 'MG';
    public const ORDER_PROCUREMENT = 'PG';
    public const ORDER_PRODUCTION = 'PP';
    public const ORDER_DISTRIBUTION = 'PD';
    public const ORDER_IN_QUEUE = 'DA';
    public const ORDER_PACKAGING = 'DK';
    public const ORDER_AWAITING_PICKUP = 'MA';
    public const ORDER_IN_TRANSIT = 'PA';
    public const ORDER_COMPLETED = 'PS';
    public const ORDER_CANCELLED = 'CB';

    public const PAYMENT_PENDING = 'BT';
    public const PAYMENT_ANGGOTA_DONE = 'PA';
    public const PAYMENT_KWARDA_DONE = 'PK';
    public const PAYMENT_MITRA_PARTIAL = 'TP';
    public const PAYMENT_MITRA_FULL = 'TF';

    private const ORDER_LABELS = [
        self::ORDER_PENDING_KWARDA => 'Menunggu Konfirmasi Kwarda',
        self::ORDER_PENDING_KGA => 'Menunggu Konfirmasi KGA',
        self::ORDER_PROCUREMENT => 'Proses Pengadaan',
        self::ORDER_PRODUCTION => 'Proses Produksi',
        self::ORDER_DISTRIBUTION => 'Proses Distribusi',
        self::ORDER_IN_QUEUE => 'Dalam Antrian',
        self::ORDER_PACKAGING => 'Dikemas',
        self::ORDER_AWAITING_PICKUP => 'Menunggu Diambil Anggota',
        self::ORDER_IN_TRANSIT => 'Pengiriman ke Alamat Anggota',
        self::ORDER_COMPLETED => 'Pemesanan Selesai',
        self::ORDER_CANCELLED => 'Dibatalkan'
    ];

    private const PAYMENT_LABELS = [
        self::PAYMENT_PENDING => 'Belum Terbayar',
        self::PAYMENT_ANGGOTA_DONE => 'Pembayaran Anggota Selesai',
        self::PAYMENT_KWARDA_DONE => 'Pembayaran Kwarda Selesai',
        self::PAYMENT_MITRA_PARTIAL => 'Terbayar Ke Mitra Sebagian',
        self::PAYMENT_MITRA_FULL => 'Terbayar'
    ];

    private const ORDER_SEQUENCE = [
        self::ORDER_PENDING_KWARDA,
        self::ORDER_PENDING_KGA,
        self::ORDER_IN_QUEUE,
        self::ORDER_PROCUREMENT,
        self::ORDER_PACKAGING,
        self::ORDER_PRODUCTION,
        self::ORDER_DISTRIBUTION,
        self::ORDER_AWAITING_PICKUP,
        self::ORDER_IN_TRANSIT,
        self::ORDER_COMPLETED,
        self::ORDER_CANCELLED
    ];

    private const ACTIVE_STATUSES = [
        self::ORDER_PENDING_KWARDA,
        self::ORDER_PENDING_KGA,
        self::ORDER_IN_QUEUE,
        self::ORDER_PROCUREMENT,
        self::ORDER_PACKAGING,
        self::ORDER_PRODUCTION,
        self::ORDER_DISTRIBUTION,
        self::ORDER_AWAITING_PICKUP,
        self::ORDER_IN_TRANSIT
    ];

    private const COMPLETED_STATUSES = [
        self::ORDER_COMPLETED
    ];

    private const CANCELLED_STATUSES = [
        self::ORDER_CANCELLED
    ];

    private const PAYMENT_PENDING_STATUSES = [
        self::PAYMENT_PENDING
    ];

    public static function getOrderLabel(string $code): string
    {
        return self::ORDER_LABELS[$code] ?? $code;
    }

    public static function getPaymentLabel(string $code): string
    {
        return self::PAYMENT_LABELS[$code] ?? $code;
    }

    public static function getOrderSequence(): array
    {
        return self::ORDER_SEQUENCE;
    }

    public static function isActiveStatus(string $code): bool
    {
        return in_array($code, self::ACTIVE_STATUSES, true);
    }

    public static function isCompletedStatus(string $code): bool
    {
        return in_array($code, self::COMPLETED_STATUSES, true);
    }

    public static function getFilterCondition(string $group): array
    {
        switch ($group) {
            case 'active':
                return ['status' => self::ACTIVE_STATUSES];
            case 'completed':
                return ['status' => self::COMPLETED_STATUSES];
            case 'cancelled':
                return ['status' => self::CANCELLED_STATUSES];
            default:
                return [];
        }
    }

    public static function buildTimeline(string $currentStatus, array $timestamps = []): array
    {
        $sequence = self::ORDER_SEQUENCE;
        $result = [];
        foreach ($sequence as $code) {
            $result[] = [
                'code' => $code,
                'status' => self::getOrderLabel($code),
                'timestamp' => $timestamps[$code] ?? null,
                'completed' => self::codeIsBeforeOrEqual($code, $currentStatus, $sequence)
            ];
            if ($code === $currentStatus) {
                break;
            }
        }
        if (!$result) {
            $result[] = [
                'code' => $currentStatus,
                'status' => self::getOrderLabel($currentStatus),
                'timestamp' => $timestamps[$currentStatus] ?? null,
                'completed' => true
            ];
        }
        return $result;
    }

    private static function codeIsBeforeOrEqual(string $code, string $current, array $sequence): bool
    {
        $currentIndex = array_search($current, $sequence, true);
        $codeIndex = array_search($code, $sequence, true);
        if ($currentIndex === false || $codeIndex === false) {
            return $code === $current;
        }
        return $codeIndex <= $currentIndex;
    }
}
