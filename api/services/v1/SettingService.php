<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Repositories\v1\OptionRepository;
use App\Repositories\v1\KwardaRepository;

class SettingService
{
    private const ORGANIZATION_OPTION_NAME = 'organization_profile';

    private const HERO_OPTION_NAME = 'home_hero_content';

    private const HERO_DEFAULT = [
        'pre_title' => 'Selamat datang',
        'title' => 'Platform Kolaborasi Anggota Pramuka',
        'description' => 'Eksplorasi katalog produk resmi, kelola proses registrasi, dan akses informasi terbaru kegiatan.'
    ];

    private const ORGANIZATION_DEFAULT = [
        'nama' => 'Gerakan Pramuka',
        'kode' => '',
        'alamat' => '',
        'email' => '',
        'phone' => '',
        'bank_name' => '',
        'bank_account' => '',
        'bank_holder' => ''
    ];

    private const BANK_DEFAULT = [
        'bank_name' => '',
        'bank_account' => '',
        'bank_holder' => ''
    ];

    private OptionRepository $options;
    private KwardaRepository $kwardaRepository;

    public function __construct()
    {
        $this->options = new OptionRepository();
        $this->kwardaRepository = new KwardaRepository();
    }

    public function getHomeHero(): array
    {
        $saved = $this->options->get(self::HERO_OPTION_NAME);
        if (!is_array($saved)) {
            return self::HERO_DEFAULT;
        }

        return [
            'pre_title' => trim((string) ($saved['pre_title'] ?? self::HERO_DEFAULT['pre_title'])),
            'title' => trim((string) ($saved['title'] ?? self::HERO_DEFAULT['title'])),
            'description' => trim((string) ($saved['description'] ?? self::HERO_DEFAULT['description']))
        ];
    }

    public function updateHomeHero(array $payload): array
    {
        $clean = [
            'pre_title' => trim((string) ($payload['pre_title'] ?? '')),
            'title' => trim((string) ($payload['title'] ?? '')),
            'description' => trim((string) ($payload['description'] ?? ''))
        ];

        $normalized = [
            'pre_title' => $clean['pre_title'] !== '' ? $clean['pre_title'] : self::HERO_DEFAULT['pre_title'],
            'title' => $clean['title'] !== '' ? $clean['title'] : self::HERO_DEFAULT['title'],
            'description' => $clean['description'] !== '' ? $clean['description'] : self::HERO_DEFAULT['description']
        ];

        $this->options->set(self::HERO_OPTION_NAME, $normalized);

        return $normalized;
    }

    public function getOrganizationProfile(array $actor = []): array
    {
        $role = $actor['role'] ?? '';
        if ($role === 'admin_kwarda') {
            return $this->getKwardaProfile($actor);
        }

        if (in_array($role, ['admin_kga', 'super_admin'], true)) {
            return $this->getGlobalOrganizationProfile();
        }

        // Izinkan peran lainnya membaca profil organisasi global (read-only)
        return $this->getGlobalOrganizationProfile();
    }

    public function updateOrganizationProfile(array $actor, array $payload): array
    {
        $role = $actor['role'] ?? '';
        if ($role === 'admin_kwarda') {
            return $this->updateKwardaProfile($actor, $payload);
        }

        if (in_array($role, ['admin_kga', 'super_admin'], true)) {
            return $this->updateGlobalOrganizationProfile($payload);
        }

        Response::error('Tidak punya akses mengubah pengaturan organisasi', 403);
        return [];
    }

    private function getKwardaProfile(array $actor): array
    {
        $kwardaId = $this->resolveKwardaId($actor);
        $record = $this->kwardaRepository->find($kwardaId);
        if (!$record) {
            Response::error('Data kwarda tidak ditemukan', 404);
        }

        $bank = $this->decodeKwardaBank($record['rekening'] ?? null);

        return [
            'source' => 'kwarda',
            'kwarda_id' => $kwardaId,
            'nama' => $record['nama_kwarda'] ?? '',
            'kode' => $record['kode_kwarda'] ?? '',
            'alamat' => $record['alamat_kantor'] ?? '',
            'email' => $record['email_kantor'] ?? '',
            'phone' => $record['nomor_kontak'] ?? '',
            'bank_name' => $bank['bank_name'],
            'bank_account' => $bank['bank_account'],
            'bank_holder' => $bank['bank_holder'],
        ];
    }

    private function getGlobalOrganizationProfile(): array
    {
        $saved = $this->options->get(self::ORGANIZATION_OPTION_NAME, []);
        $normalized = array_merge(self::ORGANIZATION_DEFAULT, is_array($saved) ? $saved : []);

        return [
            'source' => 'options',
            'nama' => trim((string) $normalized['nama']),
            'kode' => trim((string) $normalized['kode']),
            'alamat' => trim((string) $normalized['alamat']),
            'email' => trim((string) $normalized['email']),
            'phone' => trim((string) $normalized['phone']),
            'bank_name' => trim((string) $normalized['bank_name']),
            'bank_account' => trim((string) $normalized['bank_account']),
            'bank_holder' => trim((string) $normalized['bank_holder']),
        ];
    }

    private function updateKwardaProfile(array $actor, array $payload): array
    {
        $kwardaId = $this->resolveKwardaId($actor);
        $record = $this->kwardaRepository->find($kwardaId);
        if (!$record) {
            Response::error('Data kwarda tidak ditemukan', 404);
        }

        $updates = [
            'nama_kwarda' => $this->cleanString($payload['nama'] ?? null),
            'kode_kwarda' => $this->cleanString($payload['kode'] ?? null),
            'alamat_kantor' => $this->cleanString($payload['alamat'] ?? null),
            'email_kantor' => $this->cleanString($payload['email'] ?? null),
            'nomor_kontak' => $this->cleanString($payload['phone'] ?? null),
        ];

        if ($updates['kode_kwarda'] !== null && $updates['kode_kwarda'] !== '') {
            $updates['kode_kwarda'] = strtoupper($updates['kode_kwarda']);
        }

        $updatesToApply = array_filter($updates, fn ($value) => $value !== null);
        $updatesToApply['rekening'] = json_encode($this->extractBankData($payload), JSON_UNESCAPED_SLASHES);
        $this->kwardaRepository->update($kwardaId, $updatesToApply);

        return $this->getKwardaProfile($actor);
    }

    private function updateGlobalOrganizationProfile(array $payload): array
    {
        $data = array_merge(self::ORGANIZATION_DEFAULT, [
            'nama' => $this->cleanString($payload['nama'] ?? self::ORGANIZATION_DEFAULT['nama']),
            'kode' => $this->cleanString($payload['kode'] ?? ''),
            'alamat' => $this->cleanString($payload['alamat'] ?? ''),
            'email' => $this->cleanString($payload['email'] ?? ''),
            'phone' => $this->cleanString($payload['phone'] ?? ''),
        ], $this->extractBankData($payload));

        $this->options->set(self::ORGANIZATION_OPTION_NAME, $data);

        return $this->getGlobalOrganizationProfile();
    }

    private function extractBankData(array $payload): array
    {
        return [
            'bank_name' => $this->cleanString($payload['bank_name'] ?? self::BANK_DEFAULT['bank_name']),
            'bank_account' => $this->cleanString($payload['bank_account'] ?? self::BANK_DEFAULT['bank_account']),
            'bank_holder' => $this->cleanString($payload['bank_holder'] ?? self::BANK_DEFAULT['bank_holder']),
        ];
    }

    private function resolveKwardaId(array $actor): int
    {
        $kwardaId = (int) ($actor['kwarda_id'] ?? 0);
        if ($kwardaId <= 0) {
            Response::error('Akun belum terhubung ke kwarda', 422);
        }
        return $kwardaId;
    }

    private function cleanString($value): ?string
    {
        if ($value === null) {
            return null;
        }
        return trim((string) $value);
    }

    private function decodeKwardaBank($raw): array
    {
        if (is_array($raw)) {
            return [
                'bank_name' => $this->cleanString($raw['bank_name'] ?? '') ?? '',
                'bank_account' => $this->cleanString($raw['bank_account'] ?? '') ?? '',
                'bank_holder' => $this->cleanString($raw['bank_holder'] ?? '') ?? '',
            ];
        }

        if (is_string($raw) && $raw !== '') {
            $decoded = json_decode($raw, true);
            if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
                return [
                    'bank_name' => $this->cleanString($decoded['bank_name'] ?? '') ?? '',
                    'bank_account' => $this->cleanString($decoded['bank_account'] ?? '') ?? '',
                    'bank_holder' => $this->cleanString($decoded['bank_holder'] ?? '') ?? '',
                ];
            }
        }

        return self::BANK_DEFAULT;
    }
}
