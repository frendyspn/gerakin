<?php

declare(strict_types=1);

namespace App\Resources\v1;

class KwardaResource
{
    public static function item(array $data): array
    {
        return [
            'id' => (int) $data['id'],
            'nama_kwarda' => $data['nama_kwarda'],
            'kode_kwarda' => $data['kode_kwarda'],
            'alamat_kantor' => $data['alamat_kantor'],
            'email_kantor' => $data['email_kantor'],
            'nomor_kontak' => $data['nomor_kontak'],
            'rekening' => $data['rekening'] ?? null,
            'status' => $data['status'],
            'created_at' => $data['created_at'],
            'updated_at' => $data['updated_at'],
        ];
    }

    public static function collection(array $items): array
    {
        return array_map(fn ($item) => self::item($item), $items);
    }
}
