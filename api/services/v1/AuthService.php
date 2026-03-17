<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Jwt;
use App\Core\Response;
use App\Repositories\v1\KwardaRepository;
use App\Repositories\v1\OptionRepository;
use App\Repositories\v1\UserMetaRepository;
use App\Repositories\v1\UserRepository;
use App\Resources\v1\AuthResource;
use Exception;

class AuthService
{
    private UserRepository $users;
    private UserMetaRepository $meta;
    private OptionRepository $options;
    private KwardaRepository $kwarda;
    private MailService $mail;

    public function __construct()
    {
        $this->users = new UserRepository();
        $this->meta = new UserMetaRepository();
        $this->options = new OptionRepository();
        $this->kwarda = new KwardaRepository();
        $this->mail = new MailService();
    }

    public function registerAnggota(array $payload): array
    {
        $required = [
            'email',
            'password',
            'nama_lengkap',
            'nip_pramuka',
            'tingkat_keanggotaan',
            'alamat_lengkap',
            'tanggal_lahir',
            'kwarda_id',
        ];
        $this->validate($payload, $required);

        $kwardaId = (int) $payload['kwarda_id'];
        $this->ensureKwardaExists($kwardaId);
        $user = $this->createUser($payload, 'anggota', [
            'nip_pramuka' => $payload['nip_pramuka'],
            'tingkat_keanggotaan' => $payload['tingkat_keanggotaan'],
            'alamat_lengkap' => $payload['alamat_lengkap'],
            'tanggal_lahir' => $payload['tanggal_lahir'],
            'nik' => $payload['nik'] ?? null,
            'kwarda_id' => $kwardaId,
        ]);

        $meta = $this->meta->all($user['id']);
        $verificationToken = $this->createEmailVerification($user['id']);
        $this->sendVerification($user, $verificationToken);

        return [
            'message' => 'Registrasi anggota berhasil. Silakan cek email untuk verifikasi.',
            'user' => AuthResource::user($user, $meta),
            'tokens' => $this->issueTokens($user),
        ];
    }

    public function registerKwarda(array $payload): array
    {
        $required = [
            'email',
            'password',
            'nama_lengkap',
            'nip_pramuka',
            'alamat_lengkap',
            'tanggal_lahir',
            'kwarda_id',
        ];
        $this->validate($payload, $required);
        $kwardaId = (int) $payload['kwarda_id'];
        $this->ensureKwardaExists($kwardaId);

        $user = $this->createUser($payload, 'admin_kwarda', [
            'nip_pramuka' => $payload['nip_pramuka'],
            'alamat_lengkap' => $payload['alamat_lengkap'],
            'tanggal_lahir' => $payload['tanggal_lahir'],
            'tingkat_keanggotaan' => 'KWARDA',
            'nik' => $payload['nik'] ?? null,
            'kwarda_id' => $kwardaId,
        ]);

        $meta = $this->meta->all($user['id']);
        $verificationToken = $this->createEmailVerification($user['id']);
        $this->sendVerification($user, $verificationToken);

        return [
            'message' => 'Registrasi admin kwarda berhasil. Silakan cek email verifikasi.',
            'user' => AuthResource::user($user, $meta),
            'tokens' => $this->issueTokens($user),
        ];
    }

    public function registerKga(array $payload): array
    {
        $required = ['email', 'password', 'nama_lengkap', 'tanggal_lahir', 'alamat'];
        $this->validate($payload, $required);

        $user = $this->createUser($payload, 'admin_kga', [
            'tanggal_lahir' => $payload['tanggal_lahir'],
            'alamat_lengkap' => $payload['alamat'],
            'nik' => $payload['nik'] ?? null,
        ]);

        $meta = $this->meta->all($user['id']);
        $verificationToken = $this->createEmailVerification($user['id']);
        $this->sendVerification($user, $verificationToken);

        return [
            'message' => 'Registrasi admin KGA berhasil. Silakan verifikasi email.',
            'user' => AuthResource::user($user, $meta),
            'tokens' => $this->issueTokens($user),
        ];
    }

    public function registerMitra(array $payload): array
    {
        $required = [
            'nama_perusahaan',
            'alamat_perusahaan',
            'alamat_gudang',
            'telepon_perusahaan',
            'email_perusahaan',
            'nama_pic',
            'no_ktp',
            'alamat_pic',
            'telepon_pic',
            'email',
            'password',
        ];
        $this->validate($payload, $required);

        $user = $this->createUser($payload, 'mitra', [
            'nama_perusahaan' => $payload['nama_perusahaan'],
            'alamat_perusahaan' => $payload['alamat_perusahaan'],
            'alamat_gudang' => $payload['alamat_gudang'],
            'telepon_perusahaan' => $payload['telepon_perusahaan'],
            'email_perusahaan' => $payload['email_perusahaan'],
            'nama_pic' => $payload['nama_pic'],
            'no_ktp' => $payload['no_ktp'],
            'alamat_pic' => $payload['alamat_pic'],
            'telepon_pic' => $payload['telepon_pic'],
            'rekening' => $payload['rekening'] ?? null,
        ]);

        // Handle file uploads for NIB and NPWP documents
        $nibUrl = null;
        $npwpUrl = null;
        
        // Get the global request instance to access files
        $request = new \App\Core\Request();
        
        if (isset($_FILES['nibDocument']) && $_FILES['nibDocument']['error'] === UPLOAD_ERR_OK) {
            $nibFile = $_FILES['nibDocument'];
            $nibData = $this->uploadFile($nibFile, $user['id']);
            $nibUrl = $nibData['file_path'];
        }
        
        if (isset($_FILES['npwpDocument']) && $_FILES['npwpDocument']['error'] === UPLOAD_ERR_OK) {
            $npwpFile = $_FILES['npwpDocument'];
            $npwpData = $this->uploadFile($npwpFile, $user['id']);
            $npwpUrl = $npwpData['file_path'];
        }

        // Update user meta with file paths
        $this->meta->set($user['id'], 'nib_url', $nibUrl);
        $this->meta->set($user['id'], 'npwp_url', $npwpUrl);

        $meta = $this->meta->all($user['id']);
        $verificationToken = $this->createEmailVerification($user['id']);
        $this->sendVerification($user, $verificationToken);

        return [
            'message' => 'Registrasi mitra berhasil. Silakan verifikasi email.',
            'user' => AuthResource::user($user, $meta),
            'tokens' => $this->issueTokens($user),
        ];
    }

    public function registerUmum(array $payload): array
    {
        $required = ['email', 'password', 'nama_lengkap', 'alamat_lengkap', 'tanggal_lahir'];
        $this->validate($payload, $required);

        $user = $this->createUser($payload, 'umum', [
            'alamat_lengkap' => $payload['alamat_lengkap'],
            'tanggal_lahir' => $payload['tanggal_lahir'],
            'nik' => $payload['nik'] ?? null,
        ]);

        $meta = $this->meta->all($user['id']);
        $verificationToken = $this->createEmailVerification($user['id']);
        $this->sendVerification($user, $verificationToken);

        return [
            'message' => 'Registrasi akun umum berhasil. Silakan verifikasi email.',
            'user' => AuthResource::user($user, $meta),
            'tokens' => $this->issueTokens($user),
        ];
    }
    
    private function uploadFile(array $file, int $uploadedBy): array
    {
        $uploader = new \App\Utils\FileUploader('../storage');
        $fileData = $uploader->upload($file, $uploadedBy);
        
        // Save to media table
        $mediaRepository = new \App\Repositories\v1\MediaRepository();
        return $mediaRepository->create($fileData);
    }

    public function login(array $payload): array
    {
        $this->validate($payload, ['email', 'password']);

        $user = $this->users->findByEmailWithStatus($payload['email']);
        if (!$user) {
            // Check if user exists but is suspended to show appropriate message
            $userCheck = $this->users->findByEmail($payload['email']);
            if ($userCheck && $userCheck['user_status'] == 2) {
                Response::error('Akun Anda telah ditangguhkan (suspended)', 401);
            }
            
            Response::error('Email atau password tidak sesuai', 401);
        }

        if (!password_verify($payload['password'], $user['user_pass'])) {
            Response::error('Email atau password tidak sesuai', 401);
        }

        $userId = (int) $user['id'];

        $tokens = $this->issueTokens($user);
        $meta = $this->meta->all($userId);
        $this->users->recordLogin($userId);

        return AuthResource::tokenResponse($user, $meta, $tokens);
    }

    public function verifyEmail(string $token): array
    {
        [$userId, $rawToken] = $this->parseCompositeToken($token);
        $record = $this->meta->get($userId, 'email_verify_token');
        if (!$record) {
            Response::error('Token tidak ditemukan', 400);
        }

        $record = is_array($record) ? $record : json_decode((string) $record, true);
        if (($record['expires_at'] ?? 0) < time()) {
            Response::error('Token kadaluarsa', 400);
        }

        $hash = hash('sha256', $rawToken);
        if (!hash_equals($record['token'] ?? '', $hash)) {
            Response::error('Token tidak valid', 400);
        }

        $this->users->setEmailVerified($userId);
        $this->meta->delete($userId, 'email_verify_token');

        return ['message' => 'Email berhasil diverifikasi'];
    }

    public function resendVerificationEmail(string $email): array
    {
        $user = $this->users->findByEmail($email);
        if (!$user) {
            Response::error('Email tidak terdaftar', 404);
        }

        $status = (int) ($user['user_status'] ?? 0);
        if ($status === 2) {
            Response::error('Akun Anda telah ditangguhkan', 403);
        }

        $verified = (int) ($user['verified_email'] ?? 0) === 1;
        if ($verified) {
            return ['message' => 'Email sudah diverifikasi'];
        }

        $token = $this->createEmailVerification((int) $user['id']);
        $this->sendVerification($user, $token);

        return ['message' => 'Email verifikasi berhasil dikirim ulang'];
    }

    public function checkStatusByEmail(string $email): array
    {
        $user = $this->users->findByEmail($email);
        if (!$user) {
            Response::error('Email tidak terdaftar', 404);
        }

        $status = (int) ($user['user_status'] ?? 0);
        $emailVerified = (int) ($user['verified_email'] ?? 0) === 1;
        $approved = $status === 1;

        if ($status === 2) {
            $statusLabel = 'suspended';
            $message = 'Akun Anda ditangguhkan. Silakan hubungi administrator.';
        } elseif (!$emailVerified) {
            $statusLabel = 'email_verification_pending';
            $message = 'Silakan cek email Anda untuk menyelesaikan verifikasi.';
        } elseif (!$approved) {
            $statusLabel = 'pending_approval';
            $message = 'Email telah diverifikasi dan menunggu persetujuan administrator.';
        } else {
            $statusLabel = 'active';
            $message = 'Akun telah aktif dan dapat digunakan.';
        }

        return [
            'status' => $statusLabel,
            'message' => $message,
            'email_verified' => $emailVerified,
            'verified_email' => $emailVerified,
            'approved' => $approved,
            'user_status' => $status,
            'role' => $user['role'] ?? null,
        ];
    }

    public function forgotPassword(string $email): array
    {
        $user = $this->users->findByEmail($email);
        if (!$user) {
            Response::error('Email tidak terdaftar', 404);
        }

        $token = $this->createPasswordResetToken((int) $user['id']);
        $this->sendResetPassword($user, $token);

        return ['message' => 'Link reset password dikirim ke email'];
    }

    public function resetPassword(string $token, string $password): array
    {
        [$userId, $rawToken] = $this->parseCompositeToken($token);
        $record = $this->meta->get($userId, 'password_reset_token');
        if (!$record) {
            Response::error('Token reset tidak ditemukan', 400);
        }

        $record = is_array($record) ? $record : json_decode((string) $record, true);
        if (($record['expires_at'] ?? 0) < time()) {
            Response::error('Token reset kadaluarsa', 400);
        }

        if (!hash_equals($record['token'] ?? '', hash('sha256', $rawToken))) {
            Response::error('Token reset tidak valid', 400);
        }

        if (strlen($password) < 8) {
            Response::error('Password minimal 8 karakter', 422);
        }

        $this->users->update($userId, ['user_pass' => password_hash($password, PASSWORD_BCRYPT)]);
        $this->meta->delete($userId, 'password_reset_token');
        $this->meta->delete($userId, 'refresh_tokens');

        return ['message' => 'Password berhasil diperbarui'];
    }

    public function getProfile(int $userId): array
    {
        $user = $this->users->findByIdWithKwarda($userId);
        if (!$user) {
            Response::error('Profil tidak ditemukan', 404);
        }
        
        // Check if user is suspended
        if ($user['user_status'] == 2) {
            Response::error('Akun Anda telah ditangguhkan (suspended)', 401);
        }

        $meta = $this->meta->all($userId);
        return AuthResource::user($user, $meta);
    }

    public function updateProfile(int $userId, array $payload): array
    {
        $user = $this->users->findById($userId);
        if (!$user) {
            Response::error('Profil tidak ditemukan', 404);
        }

        $fields = array_intersect_key($payload, array_flip([
            'display_name',
            'user_nicename',
            'user_email',
        ]));

        if (isset($fields['user_email']) && $fields['user_email'] !== $user['user_email']) {
            $this->ensureUniqueEmail($fields['user_email'], $userId);
            $this->meta->delete($userId, 'email_verify_token');
            $this->users->update($userId, ['verified_email' => 0]);
            $verificationToken = $this->createEmailVerification($userId);
            $user['user_email'] = $fields['user_email'];
            $this->sendVerification($user, $verificationToken);
        }

        if ($fields) {
            $this->users->update($userId, $fields);
        }

        $metaFields = array_diff_key($payload, $fields);
        foreach ($metaFields as $key => $value) {
            $this->meta->set($userId, $key, $value);
        }

        return $this->getProfile($userId);
    }

    public function logout(int $userId, string $refreshToken): array
    {
        $this->revokeRefreshToken($userId, $refreshToken);
        return ['message' => 'Logout berhasil'];
    }

    public function refresh(string $refreshToken): array
    {
        [$userId, $rawToken] = $this->parseCompositeToken($refreshToken);
        $tokens = $this->meta->get($userId, 'refresh_tokens', []);
        $tokens = is_array($tokens) ? $tokens : json_decode((string) $tokens, true);
        $hash = hash('sha256', $rawToken);
        $valid = false;

        foreach ($tokens as $token) {
            if ($token['hash'] === $hash && $token['expires_at'] >= time()) {
                $valid = true;
                break;
            }
        }

        if (!$valid) {
            Response::error('Refresh token tidak valid', 401);
        }

        $user = $this->users->findById($userId);
        if (!$user) {
            Response::error('Pengguna tidak ditemukan', 404);
        }

        $this->revokeRefreshToken($userId, $refreshToken);
        return $this->issueTokens($user);
    }

    public function installDatabase(): array
    {
        // Eksekusi ulang skrip SQL dasar agar struktur + dummy data tersedia
        $sqlPath = base_path('database/install.sql');
        if (!is_file($sqlPath)) {
            Response::error('Berkas instalasi tidak ditemukan', 500);
        }

        $contents = file_get_contents($sqlPath);
        if ($contents === false) {
            Response::error('Gagal membaca berkas instalasi', 500);
        }

        $pdo = $this->users::connection();
        $statements = array_filter(array_map('trim', explode(';', $contents)));
        foreach ($statements as $statement) {
            if ($statement === '' || str_starts_with($statement, '--')) {
                continue;
            }
            $pdo->exec($statement);
        }

        return ['message' => 'Instalasi database berhasil dijalankan'];
    }

    private function createUser(array $payload, string $role, array $meta): array
    {
        $email = $payload['email'] ?? ($payload['user_email'] ?? null);
        if (!$email) {
            Response::error('Email wajib diisi', 422);
        }

        $this->ensureUniqueEmail($email);

        $userData = [
            'user_login' => $this->generateUserLogin($email),
            'user_pass' => password_hash($payload['password'], PASSWORD_BCRYPT),
            'user_email' => $email,
            'user_nicename' => $payload['nama_lengkap'] ?? $payload['nama_perusahaan'] ?? $email,
            'display_name' => $payload['nama_lengkap'] ?? $payload['nama_perusahaan'] ?? $email,
            'role' => $role,
            'kwarda_id' => (int) ($payload['kwarda_id'] ?? 0),
        ];

        $user = $this->users->create($userData);
        $userId = (int) $user['id'];
        foreach ($meta as $key => $value) {
            if ($value !== null && $value !== '') {
                $this->meta->set($userId, $key, $value);
            }
        }

        $user['id'] = $userId;
        $user['kwarda_id'] = (int) $user['kwarda_id'];
        return $user;
    }

    private function validate(array $payload, array $required): void
    {
        $missing = [];
        foreach ($required as $field) {
            if (!array_key_exists($field, $payload) || $payload[$field] === '' || $payload[$field] === null) {
                $missing[] = $field;
            }
        }

        if ($missing) {
            Response::error('Field wajib: ' . implode(', ', $missing), 422);
        }
    }

    private function ensureUniqueEmail(string $email, ?int $ignoreId = null): void
    {
        $existing = $this->users->findByEmail($email);
        if ($existing && (int) $existing['id'] !== $ignoreId) {
            Response::error('Email sudah terdaftar', 422);
        }
    }

    private function ensureKwardaExists(int $kwardaId): void
    {
        if ($kwardaId <= 0 || !$this->kwarda->find($kwardaId)) {
            Response::error('Kwarda tidak ditemukan', 422);
        }
    }

    private function generateUserLogin(string $email): string
    {
        $base = preg_replace('/[^a-z0-9]/i', '', strstr($email, '@', true) ?: $email);
        return strtolower($base . time());
    }

    private function issueTokens(array $user): array
    {
        // Generate access token JWT dan refresh token berbasis komposit userId|random
        $ttl = (int) env('JWT_TTL', 900);
        $refreshTtl = (int) env('JWT_REFRESH_TTL', 1209600);
        $jti = bin2hex(random_bytes(8));

        $access = Jwt::encode([
            'sub' => (int) $user['id'],
            'role' => $user['role'],
            'jti' => $jti,
        ], $ttl);

        $refreshRaw = bin2hex(random_bytes(32));
        $refreshToken = $this->makeCompositeToken((int) $user['id'], $refreshRaw);
        $this->storeRefreshToken((int) $user['id'], $refreshRaw, $refreshTtl);

        return [
            'token_type' => 'Bearer',
            'access_token' => $access,
            'expires_in' => $ttl,
            'refresh_token' => $refreshToken,
            'refresh_expires_in' => $refreshTtl,
        ];
    }

    private function storeRefreshToken(int $userId, string $rawToken, int $ttl): void
    {
        // Simpan daftar refresh token aktif di user_meta agar bisa direvoke saat logout/reset
        $tokens = $this->meta->get($userId, 'refresh_tokens', []);
        $tokens = is_array($tokens) ? $tokens : json_decode((string) $tokens, true);
        $tokens = array_filter($tokens ?? [], fn ($token) => ($token['expires_at'] ?? 0) > time());

        $tokens[] = [
            'hash' => hash('sha256', $rawToken),
            'expires_at' => time() + $ttl,
        ];

        $this->meta->set($userId, 'refresh_tokens', array_values($tokens));
    }

    private function revokeRefreshToken(int $userId, string $refreshToken): void
    {
        [$decodedUser, $rawToken] = $this->parseCompositeToken($refreshToken);
        if ($decodedUser !== $userId) {
            Response::error('Token tidak sesuai dengan pengguna', 400);
        }

        $tokens = $this->meta->get($userId, 'refresh_tokens', []);
        $tokens = is_array($tokens) ? $tokens : json_decode((string) $tokens, true);
        $hash = hash('sha256', $rawToken);
        $tokens = array_filter($tokens ?? [], fn ($token) => $token['hash'] !== $hash);
        $this->meta->set($userId, 'refresh_tokens', array_values($tokens));
    }

    private function createEmailVerification(int $userId): string
    {
        // Token verifikasi disimpan dalam bentuk hash, sedangkan user menerima token gabungan base64
        $raw = bin2hex(random_bytes(16));
        $payload = [
            'token' => hash('sha256', $raw),
            'expires_at' => time() + 86400,
        ];
        $this->meta->set($userId, 'email_verify_token', $payload);
        return $this->makeCompositeToken($userId, $raw);
    }

    private function createPasswordResetToken(int $userId): string
    {
        // Token reset password berlaku 60 menit dan ikut menghapus refresh token aktif
        $raw = bin2hex(random_bytes(16));
        $payload = [
            'token' => hash('sha256', $raw),
            'expires_at' => time() + 3600,
        ];
        $this->meta->set($userId, 'password_reset_token', $payload);
        return $this->makeCompositeToken($userId, $raw);
    }

    private function sendVerification(array $user, string $token): void
    {
        $template = env('MAIL_VERIFY_TEMPLATE', 'mail/templates/verify_email.php');
        $sender = $this->options->get('main_email', env('MAIN_EMAIL_FALLBACK', 'no-reply@example.com'));
        
        // Build URL from the current request context to ensure it's accurate
        $protocol = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on') ? 'https' : 'http';
        $host = $_SERVER['HTTP_HOST'] ?? $_SERVER['SERVER_NAME'];
        $url = $protocol . '://' . $host . '/verification-email/?kode=' . urlencode($token);
        
        $this->mail->send(
            $user['user_email'],
            'Verifikasi Email Akun Pramuka',
            $template,
            [
                'name' => $user['display_name'],
                'token' => $token,
                'verificationUrl' => $url,
            ],
            (string) $sender
        );
    }

    private function sendResetPassword(array $user, string $token): void
    {
        $template = env('MAIL_VERIFY_TEMPLATE', 'mail/templates/verify_email.php');
        $sender = $this->options->get('main_email', env('MAIN_EMAIL_FALLBACK', 'no-reply@example.com'));
        
        // Build URL from the current request context to ensure it's accurate
        $protocol = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on') ? 'https' : 'http';
        $host = $_SERVER['HTTP_HOST'] ?? $_SERVER['SERVER_NAME'];
        $url = $protocol . '://' . $host . '/reset-password/?token=' . urlencode($token);
        
        $this->mail->send(
            $user['user_email'],
            'Reset Password Akun Pramuka',
            $template,
            [
                'name' => $user['display_name'],
                'token' => $token,
                'verificationUrl' => $url,
            ],
            (string) $sender
        );
    }

    private function makeCompositeToken(int $userId, string $token): string
    {
        return base64_encode($userId . '|' . $token);
    }

    private function parseCompositeToken(string $token): array
    {
        $decoded = base64_decode($token, true);
        if (!$decoded) {
            Response::error('Token tidak valid', 400);
        }

        $parts = explode('|', $decoded);
        if (count($parts) !== 2) {
            Response::error('Token tidak valid', 400);
        }

        return [(int) $parts[0], $parts[1]];
    }
}
