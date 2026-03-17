<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Response;
use App\Core\Logger;
use App\Repositories\v1\BiddingRepository;
use App\Repositories\v1\TransactionRepository;
use App\Repositories\v1\FinanceTransactionRepository;
use App\Utils\OrderStatus;

class AdminOrderWorkflowService
{
    private TransactionRepository $transactions;
    private BiddingRepository $biddings;
    private MailService $mailService;
    private FinanceTransactionRepository $financeTransactions;

    public function __construct()
    {
        $this->transactions = new TransactionRepository();
        $this->biddings = new BiddingRepository();
        $this->mailService = new MailService();
        $this->financeTransactions = new FinanceTransactionRepository();
    }

    public function handleStatusChange(int $orderId, string $action, array $payload, array $user): array
    {
        Logger::info('[AdminOrderWorkflow] handleStatusChange', [
            'orderId' => $orderId,
            'action' => $action,
            'userRole' => $user['role'] ?? null
        ]);

        $order = $this->transactions->find($orderId);
        if (!$order) {
            Response::error('Pesanan tidak ditemukan', 404);
        }

        $role = strtolower((string) (isset($user['role']) ? $user['role'] : ''));
        $isKwardaAdmin = $role === 'admin_kwarda';
        $isKgaAdmin = in_array($role, ['admin_kga', 'super_admin'], true);
        $updates = [];

        if ($isKwardaAdmin && $action === 'mark_paid') {
            $currentPaymentStatus = $order['payment_status'] ?? '';
            if ($currentPaymentStatus === OrderStatus::PAYMENT_PENDING) {
                $updates['payment_status'] = OrderStatus::PAYMENT_ANGGOTA_DONE;
                $this->createAnggotaToKwardaTransaction($order, 'paid');
                $this->createKwardaToKgaTransaction($order, 'unpaid');
            } elseif (in_array($currentPaymentStatus, [OrderStatus::PAYMENT_ANGGOTA_DONE, OrderStatus::PAYMENT_PENDING], true)) {
                // Update payment status to ensure it's marked as done and create transaction if needed
                $updates['payment_status'] = OrderStatus::PAYMENT_ANGGOTA_DONE;
                
                // Ensure the anggota_to_kwarda transaction exists and is marked as paid
                $this->createAnggotaToKwardaTransaction($order, 'paid');
                
                // Check if kwarda_to_kga transaction already exists and update its status, or create it if missing
                $existingKwardaToKga = $this->financeTransactions->findByOrder((int) ($order['id'] ?? 0), 'kwarda_to_kga');
                if ($existingKwardaToKga && isset($existingKwardaToKga['id'])) {
                    $this->financeTransactions->update((int) $existingKwardaToKga['id'], [
                        'status' => 'paid',
                        'paid_at' => date('Y-m-d H:i:s')
                    ]);
                } else {
                    $this->createKwardaToKgaTransaction($order, 'paid');
                }
            } else {
                Response::error('Pembayaran sudah tercatat.', 422);
            }
        } elseif ($isKwardaAdmin && (isset($order['status']) ? $order['status'] : '') === OrderStatus::ORDER_PENDING_KWARDA) {
            if ($action === 'accept_kwarda') {
                $updates['status'] = OrderStatus::ORDER_PENDING_KGA;
            } elseif ($action === 'reject') {
                $updates['status'] = OrderStatus::ORDER_CANCELLED;
                $updates['note'] = $this->mergeRejectionNote($order['note'] ?? '', (string) ($payload['note'] ?? $payload['reason'] ?? ''));
            }
        } elseif ($isKwardaAdmin && (isset($order['status']) ? $order['status'] : '') === OrderStatus::ORDER_AWAITING_PICKUP) {
            if ($action === 'pickup') {
                $updates['status'] = OrderStatus::ORDER_COMPLETED;
            } elseif ($action === 'pickup_paid') {
                $updates['status'] = OrderStatus::ORDER_COMPLETED;
                $updates['payment_status'] = OrderStatus::PAYMENT_ANGGOTA_DONE;
                
                // Check if kwarda_to_kga transaction already exists and update its status
                $existingKwardaToKga = $this->financeTransactions->findByOrder((int) ($order['id'] ?? 0), 'kwarda_to_kga');
                if ($existingKwardaToKga && isset($existingKwardaToKga['id'])) {
                    $this->financeTransactions->update((int) $existingKwardaToKga['id'], [
                        'status' => 'paid',
                        'paid_at' => date('Y-m-d H:i:s')
                    ]);
                } else {
                    $this->createKwardaToKgaTransaction($order, 'paid');
                }
            }
        } elseif ($isKgaAdmin && (isset($order['status']) ? $order['status'] : '') === OrderStatus::ORDER_PENDING_KGA) {
            $typeLower = strtolower((string) ($order['type'] ?? ''));
            $isMitraOrder = $typeLower === 'mitra';
            $isUmumOrder = $typeLower === 'umum';
            if ($action === 'accept_kga') {
                $updates['status'] = OrderStatus::ORDER_IN_QUEUE;
                if (!$isMitraOrder && !$isUmumOrder) {
                    $this->createBidding($orderId, $order, $user, $payload);
                    $financeStatus = ((isset($order['payment_status']) ? $order['payment_status'] : '') === OrderStatus::PAYMENT_ANGGOTA_DONE) ? 'paid' : 'unpaid';
                    $this->createAnggotaToKwardaTransaction($order, $financeStatus);
                    $this->createKwardaToKgaTransaction($order, $financeStatus);
                }
            } elseif ($action === 'accept_mitra') {
                $updates['status'] = OrderStatus::ORDER_IN_QUEUE;
                if ($isMitraOrder) {
                    $this->createMitraToKgaTransaction($order, 'unpaid');
                } elseif ($isUmumOrder) {
                    $this->createUmumToKgaTransaction($order, 'unpaid');
                }
            } elseif ($action === 'reject') {
                $updates['status'] = OrderStatus::ORDER_CANCELLED;
                $updates['note'] = $this->mergeRejectionNote($order['note'] ?? '', (string) ($payload['note'] ?? $payload['reason'] ?? ''));
            }
        } elseif ($isKgaAdmin) {
            $typeLower = strtolower((string) ($order['type'] ?? ''));
            $isMitraOrder = $typeLower === 'mitra';
            $isUmumOrder = $typeLower === 'umum';
            $currentStatus = $order['status'] ?? '';
            if (($isMitraOrder || $isUmumOrder) && $currentStatus === OrderStatus::ORDER_IN_QUEUE && $action === 'ship_mitra') {
                $updates['status'] = OrderStatus::ORDER_IN_TRANSIT;
            } elseif (($isMitraOrder || $isUmumOrder) && $currentStatus === OrderStatus::ORDER_IN_TRANSIT && $action === 'complete_mitra') {
                $updates['status'] = OrderStatus::ORDER_COMPLETED;
            } elseif (($isMitraOrder || $isUmumOrder) && ($order['payment_status'] ?? '') === OrderStatus::PAYMENT_PENDING && $action === 'mark_paid_mitra') {
                $updates['payment_status'] = OrderStatus::PAYMENT_MITRA_FULL;
                if ($isMitraOrder) {
                    $this->markMitraToKgaTransactionPaid((int) ($order['id'] ?? 0));
                } elseif ($isUmumOrder) {
                    $this->markUmumToKgaTransactionPaid((int) ($order['id'] ?? 0));
                }
            } else {
                Response::error('Aksi tidak tersedia untuk status saat ini', 403);
            }
        } else {
            Response::error('Aksi tidak tersedia untuk status saat ini', 403);
        }

        if (!$updates) {
            Response::error('Aksi tidak dikenali', 422);
        }

        $updates['updated_at'] = date('Y-m-d H:i:s');
        Logger::info('[AdminOrderWorkflow] applying updates', [
            'orderId' => $orderId,
            'updates' => $updates
        ]);

        try {
            $updatedOrder = $this->transactions->updateTransaction($orderId, $updates);
            $this->notifyCustomer($updatedOrder);
            Logger::info('[AdminOrderWorkflow] update success', ['orderId' => $orderId]);
            return $updatedOrder;
        } catch (\Throwable $th) {
            Logger::error('[AdminOrderWorkflow] update failed', [
                'orderId' => $orderId,
                'error' => $th->getMessage()
            ]);
            Response::error('Tidak dapat memperbarui status pesanan.', 500);
        }
    }

    function createAnggotaToKwardaTransaction(array $order, string $status = 'paid'): void
    {
        $orderId = (int) ($order['id'] ?? 0);

        Logger::info('[AdminOrderWorkflow] createAnggotaToKwardaTransaction:start', [
            'orderId' => $orderId,
            'status_request' => $status,
            'user_id' => $order['user_id'] ?? null,
            'kwarda_id' => $order['kwarda_id'] ?? null,
            'total_amount' => $order['total_amount'] ?? null,
        ]);

        if ($orderId <= 0) {
            Logger::info('[AdminOrderWorkflow] createAnggotaToKwardaTransaction:invalid_order', [
                'orderId' => $orderId
            ]);
            return;
        }

        // Cari transaksi anggota_to_kwarda
        $existing = $this->financeTransactions->findByOrder($orderId, 'anggota_to_kwarda');

        Logger::info('[AdminOrderWorkflow] createAnggotaToKwardaTransaction:existing', [
            'orderId' => $orderId,
            'exists' => (bool) $existing,
            'existingId' => $existing['id'] ?? null,
            'existingStatus' => $existing['status'] ?? null,
        ]);

        // Jika transaksi sudah ada
        if ($existing && isset($existing['id'])) {
            $currentStatus = $existing['status'] ?? null;

            // Jika existing unpaid, dan request paid => update jadi paid
            if ($currentStatus === 'unpaid' && $status === 'paid') {
                $this->financeTransactions->update((int) $existing['id'], [
                    'status' => 'paid',
                    'paid_at' => date('Y-m-d H:i:s')
                ]);

                Logger::info('[AdminOrderWorkflow] createAnggotaToKwardaTransaction:update_unpaid_to_paid', [
                    'orderId' => $orderId,
                    'transactionId' => (int) $existing['id']
                ]);

                return;
            }

            // Selain itu biarkan (paid/failed/etc)
            Logger::info('[AdminOrderWorkflow] createAnggotaToKwardaTransaction:skip_no_change', [
                'orderId' => $orderId,
                'transactionId' => (int) $existing['id'],
                'existingStatus' => $currentStatus,
                'requestedStatus' => $status
            ]);

            return;
        }

        // Kalau belum ada: buat transaksi baru
        $kwardaId = (int) ($order['kwarda_id'] ?? 0);
        $userId = (int) ($order['user_id'] ?? 0);
        $total = (float) ($order['total_amount'] ?? 0);

        Logger::info('[AdminOrderWorkflow] createAnggotaToKwardaTransaction:creating', [
            'orderId' => $orderId,
            'type' => 'anggota_to_kwarda',
            'status' => $status,
            'total' => $total,
            'kwarda_id' => $kwardaId,
            'user_id' => $userId,
        ]);

        $this->financeTransactions->create([
            'code' => $this->generateFinanceCode(),
            'order_id' => $orderId,
            'kwarda_id' => $kwardaId,
            'user_id' => $userId,
            'type' => 'anggota_to_kwarda',
            'total' => $total,
            'status' => $status,
            'paid_at' => $status === 'paid' ? date('Y-m-d H:i:s') : null,
            'created_at' => date('Y-m-d H:i:s')
        ]);

        Logger::info('[AdminOrderWorkflow] createAnggotaToKwardaTransaction:created', [
            'orderId' => $orderId,
            'status' => $status
        ]);
    }


    private function createKwardaToKgaTransaction(array $order, string $status = 'unpaid'): void
    {
        $orderId = (int) ($order['id'] ?? 0);
        if ($orderId <= 0) {
            return;
        }

        $existing = $this->financeTransactions->findByOrder($orderId, 'kwarda_to_kga');
        if ($existing) {
            return;
        }

        $kwardaId = (int) ($order['kwarda_id'] ?? 0);
        // Use total_kga as the sole source (fallback to total_amount only if total_kga is absent)
        $total = (float) ($order['total_kga'] ?? $order['total_amount'] ?? 0);

        $this->financeTransactions->create([
            'code' => $this->generateFinanceCode(),
            'type' => 'kwarda_to_kga',
            'user_id' => null,
            'kwarda_id' => $kwardaId > 0 ? $kwardaId : null,
            'user_verif_id' => null,
            'total' => $total > 0 ? $total : 0,
            'status' => $status,
            'order_id' => $orderId,
            'project_id' => null,
            'notes' => $order['code'] ?? null
        ]);
    }

    private function createMitraToKgaTransaction(array $order, string $status = 'unpaid'): void
    {
        $orderId = (int) ($order['id'] ?? 0);
        if ($orderId <= 0) {
            return;
        }

        $existing = $this->financeTransactions->findByOrder($orderId, 'mitra_to_kga');
        if ($existing) {
            return;
        }

        $userId = (int) ($order['user_id'] ?? 0);
        $kwardaId = (int) ($order['kwarda_id'] ?? 0);
        $total = (float) ($order['total_amount'] ?? $order['total'] ?? 0);

        $this->financeTransactions->create([
            'code' => $this->generateFinanceCode(),
            'type' => 'mitra_to_kga',
            'user_id' => $userId > 0 ? $userId : null,
            'kwarda_id' => $kwardaId > 0 ? $kwardaId : null,
            'user_verif_id' => null,
            'total' => $total > 0 ? $total : 0,
            'status' => $status,
            'order_id' => $orderId,
            'project_id' => null,
            'notes' => $order['code'] ?? null
        ]);
    }

    private function createUmumToKgaTransaction(array $order, string $status = 'unpaid'): void
    {
        $orderId = (int) ($order['id'] ?? 0);
        if ($orderId <= 0) {
            return;
        }

        $existing = $this->financeTransactions->findByOrder($orderId, 'umum_to_kga');
        if ($existing) {
            return;
        }

        $userId = (int) ($order['user_id'] ?? 0);
        $kwardaId = (int) ($order['kwarda_id'] ?? 0);
        $total = (float) ($order['total_amount'] ?? $order['total'] ?? 0);

        $this->financeTransactions->create([
            'code' => $this->generateFinanceCode(),
            'type' => 'umum_to_kga',
            'user_id' => $userId > 0 ? $userId : null,
            'kwarda_id' => $kwardaId > 0 ? $kwardaId : null,
            'user_verif_id' => null,
            'total' => $total > 0 ? $total : 0,
            'status' => $status,
            'order_id' => $orderId,
            'project_id' => null,
            'notes' => $order['code'] ?? null
        ]);
    }

    private function markMitraToKgaTransactionPaid(int $orderId): void
    {
        if ($orderId <= 0) {
            return;
        }
        $existing = $this->financeTransactions->findByOrder($orderId, 'mitra_to_kga');
        if (!$existing || !isset($existing['id'])) {
            return;
        }
        $this->financeTransactions->update((int) $existing['id'], [
            'status' => 'paid',
            'paid_at' => date('Y-m-d H:i:s')
        ]);
    }

    private function markUmumToKgaTransactionPaid(int $orderId): void
    {
        if ($orderId <= 0) {
            return;
        }
        $existing = $this->financeTransactions->findByOrder($orderId, 'umum_to_kga');
        if (!$existing || !isset($existing['id'])) {
            return;
        }
        $this->financeTransactions->update((int) $existing['id'], [
            'status' => 'paid',
            'paid_at' => date('Y-m-d H:i:s')
        ]);
    }

    private function generateFinanceCode(): string
    {
        try {
            $nonce = strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));
        } catch (\Throwable $th) {
            $nonce = strtoupper(substr(bin2hex((string) time()), 0, 6));
        }
        return 'TRX-' . $nonce . '-' . date('YmdHis');
    }

    private function createBidding(int $orderId, array $order, array $user, array $payload): void
    {
        $description = trim((string) (isset($payload['description']) ? $payload['description'] : ''));
        $deadline = trim((string) (isset($payload['deadline']) ? $payload['deadline'] : ''));
        if (!$description || !$deadline) {
            Response::error('Deskripsi dan deadline wajib untuk membuat bidding', 422);
        }
        $deadlineTimestamp = strtotime($deadline);
        if (!$deadlineTimestamp) {
            Response::error('Format deadline tidak valid', 422);
        }

        $kgaId = (int) (isset($user['id']) ? $user['id'] : 0);
        $kode = 'BID-' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 6)) . '-' . date('YmdHis');

        $this->biddings->create([
            'kode_bidding' => $kode,
            'kga_id' => $kgaId,
            'order_id' => $orderId,
            'kwarda_id' => (int) (isset($order['kwarda_id']) ? $order['kwarda_id'] : 0),
            'status' => 'open',
            'deadline' => date('Y-m-d H:i:s', $deadlineTimestamp),
            'description' => $description
        ]);
    }

    private function notifyCustomer(array $order): void
    {
        if (isset($order['user_email'])) {
            $customerEmail = $order['user_email'];
        } elseif (isset($order['email'])) {
            $customerEmail = $order['email'];
        } else {
            $customerEmail = null;
        }
        if (!$customerEmail) {
            return;
        }
        $code = isset($order['code']) ? $order['code'] : '';
        $subject = "Status pesanan {$code} diperbarui";
        $template = '../api/mail/templates/order_status.php';
        $data = [
            'order' => $order,
            'statusLabel' => OrderStatus::getOrderLabel(isset($order['status']) ? $order['status'] : ''),
            'paymentLabel' => OrderStatus::getPaymentLabel(isset($order['payment_status']) ? $order['payment_status'] : '')
        ];
        $this->mailService->send($customerEmail, $subject, $template, $data, env('MAIN_EMAIL', 'no-reply@pramuka.local'));
    }

    private function mergeRejectionNote(string $existingNote, string $reason): string
    {
        $payload = [];
        $decoded = json_decode($existingNote, true);
        if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
            $payload = $decoded;
        } elseif ($existingNote !== '') {
            $payload['notes'] = $existingNote;
        }
        $trimmed = trim($reason);
        if ($trimmed !== '') {
            $payload['rejection_note'] = $trimmed;
        }
        return json_encode($payload, JSON_UNESCAPED_UNICODE);
    }
}
