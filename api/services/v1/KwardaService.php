<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\KwardaRepository;
use App\Resources\v1\KwardaResource;

class KwardaService
{
    private KwardaRepository $repository;

    public function __construct()
    {
        $this->repository = new KwardaRepository();
    }

    public function list(array $query, ?string $role = null): array
    {
        // Query listing dengan filter status opsional; nonaktif hanya untuk admin_kga/super_admin
        $filters = [];
        if (isset($query['status'])) {
            $status = strtolower((string) $query['status']);
            if (!in_array($status, ['aktif', 'nonaktif'], true)) {
                Response::error('Status tidak valid', 422);
            }
            if ($status === 'nonaktif' && !in_array($role, ['admin_kga', 'super_admin'], true)) {
                Response::error('Hanya admin KGA atau super admin yang bisa melihat data nonaktif', 403);
            }
            $filters['status'] = $status;
        }

        $data = $this->repository->all($filters);
        return KwardaResource::collection($data);
    }

    public function detail(int $id): array
    {
        $record = $this->repository->find($id);
        if (!$record) {
            Response::error('Kwarda tidak ditemukan', 404);
        }
        return KwardaResource::item($record);
    }

    public function create(array $payload): array
    {
        $required = ['nama_kwarda', 'kode_kwarda', 'alamat_kantor', 'email_kantor', 'nomor_kontak'];
        $this->validate($payload, $required);
        $this->assertUniqueKode($payload['kode_kwarda']);

        $record = $this->repository->create([
            'nama_kwarda' => $payload['nama_kwarda'],
            'kode_kwarda' => strtoupper($payload['kode_kwarda']),
            'alamat_kantor' => $payload['alamat_kantor'],
            'email_kantor' => $payload['email_kantor'],
            'nomor_kontak' => $payload['nomor_kontak'],
            'status' => $payload['status'] ?? 'aktif',
        ]);

        return KwardaResource::item($record);
    }

    public function update(int $id, array $payload): array
    {
        $record = $this->repository->find($id);
        if (!$record) {
            Response::error('Kwarda tidak ditemukan', 404);
        }

        if (isset($payload['kode_kwarda']) && strtoupper($payload['kode_kwarda']) !== $record['kode_kwarda']) {
            $this->assertUniqueKode($payload['kode_kwarda']);
        }

        $payload['kode_kwarda'] = isset($payload['kode_kwarda'])
            ? strtoupper($payload['kode_kwarda'])
            : $record['kode_kwarda'];

        $updated = $this->repository->update($id, array_filter($payload, fn ($value) => $value !== null && $value !== ''));
        return KwardaResource::item($updated);
    }

    public function delete(int $id): array
    {
        $record = $this->repository->find($id);
        if (!$record) {
            Response::error('Kwarda tidak ditemukan', 404);
        }
        $deleted = $this->repository->softDelete($id);
        return [
            'message' => 'Data kwarda dinonaktifkan',
            'data' => KwardaResource::item($deleted),
        ];
    }

    private function validate(array $payload, array $required): void
    {
        $missing = [];
        foreach ($required as $field) {
            if (!isset($payload[$field]) || $payload[$field] === '') {
                $missing[] = $field;
            }
        }

        if ($missing) {
            Response::error('Field wajib: ' . implode(', ', $missing), 422);
        }
    }

    private function assertUniqueKode(string $kode): void
    {
        $kode = strtoupper($kode);
        $existing = $this->repository->all();
        foreach ($existing as $item) {
            if ($item['kode_kwarda'] === $kode) {
                Response::error('Kode kwarda sudah digunakan', 422);
            }
        }
    }
}
