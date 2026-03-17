<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Repositories\v1\KwardaRepository;

class OrderAddressHelper
{
    public static function buildAddressList(array $user, array $meta): array
    {
        $role = strtolower((string) ($user['role'] ?? ''));
        if ($role === 'mitra') {
            $mitra = self::buildMitraAddresses($user, $meta);
            if ($mitra) {
                return array_values($mitra);
            }
        }

        $addresses = [];
        $home = self::buildHomeAddress($user, $meta);
        if ($home) {
            $addresses[] = $home;
        }

        $kwarda = self::resolveKwarda($user);
        if ($kwarda) {
            $addresses[] = [
                'id' => 'kwarda-' . $kwarda['id'],
                'label' => 'Ambil di Kwarda ' . ($kwarda['nama_kwarda'] ?? 'Kwarda'),
                'type' => 'pickup',
                'recipient' => $kwarda['nama_kwarda'] ?? 'Kwarda',
                'phone' => $kwarda['nomor_kontak'] ?? null,
                'detail' => $kwarda['alamat_kantor'] ?? '',
                'city' => null,
                'province' => null,
                'postalCode' => null,
                'notes' => '',
                'isDefault' => true
            ];
        }

        return $addresses;
    }

    public static function buildHomeAddress(array $user, array $meta): ?array
    {
        $detail = trim((string) ($meta['alamat_lengkap'] ?? ''));
        if ($detail === '') {
            return null;
        }
        $phone = trim((string) ($meta['telepon'] ?? $meta['phone'] ?? $user['user_email'] ?? ''));

        return [
            'id' => 'user-address',
            'label' => 'Diantar ke Rumah',
            'type' => 'delivery',
            'recipient' => $user['display_name'] ?? $user['user_nicename'] ?? 'Anggota',
            'phone' => $phone ?: null,
            'detail' => $detail,
            'city' => $meta['kota'] ?? $meta['city'] ?? null,
            'province' => $meta['provinsi'] ?? $meta['province'] ?? null,
            'postalCode' => $meta['kode_pos'] ?? $meta['postal_code'] ?? null,
            'notes' => $meta['catatan_alamat'] ?? null,
            'isDefault' => false
        ];
    }

    private static function buildMitraAddresses(array $user, array $meta): array
    {
        $candidates = [
            [
                'key' => 'alamat_perusahaan',
                'label' => 'Alamat Perusahaan',
                'recipient' => $meta['nama_perusahaan'] ?? $user['display_name'] ?? 'Mitra',
                'phoneKey' => 'telepon_perusahaan',
                'notes' => isset($meta['email_perusahaan']) && trim($meta['email_perusahaan']) !== ''
                    ? 'Email: ' . $meta['email_perusahaan']
                    : null
            ],
            [
                'key' => 'alamat_gudang',
                'label' => 'Alamat Gudang',
                'recipient' => $meta['nama_perusahaan'] ?? $user['display_name'] ?? 'Mitra',
                'phoneKey' => 'telepon_gudang',
                'notes' => null
            ],
            [
                'key' => 'alamat_pic',
                'label' => 'Alamat PIC',
                'recipient' => $meta['nama_pic'] ?? 'PIC Mitra',
                'phoneKey' => 'telepon_pic',
                'notes' => isset($meta['email_pic']) && trim($meta['email_pic']) !== ''
                    ? 'Email PIC: ' . $meta['email_pic']
                    : null
            ]
        ];

        $addresses = [];
        foreach ($candidates as $candidate) {
            $detail = trim((string) ($meta[$candidate['key']] ?? ''));
            if ($detail === '') {
                continue;
            }
            $phone = null;
            if (!empty($candidate['phoneKey'])) {
                $phoneValue = trim((string) ($meta[$candidate['phoneKey']] ?? ''));
                if ($phoneValue !== '') {
                    $phone = $phoneValue;
                }
            }
            $addresses[] = [
                'id' => 'mitra-' . $candidate['key'],
                'label' => $candidate['label'],
                'type' => 'delivery',
                'recipient' => $candidate['recipient'],
                'phone' => $phone,
                'detail' => $detail,
                'city' => null,
                'province' => null,
                'postalCode' => null,
                'notes' => $candidate['notes'],
                'isDefault' => empty($addresses)
            ];
        }

        return $addresses;
    }

    public static function resolveKwarda(array $user): ?array
    {
        $kwardaId = (int) ($user['kwarda_id'] ?? 0);
        if ($kwardaId <= 0) {
            return null;
        }
        $repository = new KwardaRepository();
        return $repository->find($kwardaId);
    }

    public static function findAddressById(array $addresses, $addressId): ?array
    {
        if ($addressId === null) {
            return $addresses[0] ?? null;
        }
        foreach ($addresses as $address) {
            if ((string) ($address['id'] ?? '') === (string) $addressId) {
                return $address;
            }
        }
        return $addresses[0] ?? null;
    }
}
