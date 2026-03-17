<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Informasi Akun Pramuka</title>
</head>
<body style="font-family: Arial, Helvetica, sans-serif;">
    <h2>Halo, <?= htmlspecialchars($name ?? 'Pengguna'); ?></h2>
    <p>Terima kasih sudah menggunakan platform Pramuka Digital.</p>
    <p>Silakan gunakan tautan berikut untuk menyelesaikan proses:</p>
    <p><a href="<?= htmlspecialchars($verificationUrl ?? '#'); ?>" target="_blank"><?= htmlspecialchars($verificationUrl ?? $token ?? ''); ?></a></p>
    <p>Atau gunakan token berikut bila diminta di aplikasi:</p>
    <pre style="background:#f4f4f4;padding:12px;display:inline-block;"><?= htmlspecialchars($token ?? ''); ?></pre>
    <p>Email ini dikirim oleh sistem menggunakan alamat <?= htmlspecialchars($from ?? 'no-reply@pramuka.local'); ?>.</p>
    <p>Salam hangat,<br>Kwarda - Sistem Pramuka</p>
</body>
</html>
