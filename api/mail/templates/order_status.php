<div style="font-family: sans-serif; color: #1f2933;">
  <p>Yth. <?= htmlspecialchars($order['customerName'] ?? 'Anggota') ?>,</p>
  <p>Status pesanan <strong><?= htmlspecialchars($order['code'] ?? '–') ?></strong> telah diperbarui.</p>
  <p>Status pesanan: <strong><?= htmlspecialchars($statusLabel ?? '') ?></strong></p>
  <p>Status pembayaran: <strong><?= htmlspecialchars($paymentLabel ?? '') ?></strong></p>
  <?php
    $rejectionNote = null;
    if (isset($order['note'])) {
        $decoded = json_decode($order['note'], true);
        if (json_last_error() === JSON_ERROR_NONE && is_array($decoded) && !empty($decoded['rejection_note'])) {
            $rejectionNote = $decoded['rejection_note'];
        }
    }
  ?>
  <?php if ($rejectionNote): ?>
    <p>Catatan penolakan: <em><?= htmlspecialchars($rejectionNote) ?></em></p>
  <?php endif; ?>
  <p>Silakan cek detail transaksi melalui dashboard peserta untuk informasi lebih lanjut.</p>
  <p>Terima kasih,<br/>Tim Pramuka</p>
</div>
