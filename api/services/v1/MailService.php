<?php

declare(strict_types=1);

namespace App\Services\v1;

use App\Core\Logger;

class MailService
{
    private const DEFAULT_FROM_NAME = 'Pramuka Digital';

    public function send(string $to, string $subject, string $template, array $data, $from): void
    {
        $templatePath = base_path($template);
        if (!is_file($templatePath)) {
            Logger::warning('Template email tidak ditemukan', [
                'template' => $template,
                'resolved_path' => $templatePath,
                'to' => $to,
                'subject' => $subject,
            ]);
            return;
        }

        $driver = $this->resolveDriver();
        ['address' => $fromAddress, 'name' => $fromName] = $this->prepareSender($from, $driver);

        $data['from'] = $fromAddress;
        extract($data);
        ob_start();
        include $templatePath;
        $body = ob_get_clean();

        if ($driver === 'log') {
            $this->logMailEntry($to, $subject, $body, $driver, 'queued for log driver');
            return;
        }

        if ($driver === 'smtp') {
            if (!$this->hasSmtpConfig()) {
                Logger::warning('SMTP dipilih tetapi konfigurasi tidak lengkap', [
                    'to' => $to,
                    'subject' => $subject,
                    'host' => env('MAIL_HOST'),
                    'username' => env('MAIL_USERNAME'),
                ]);
            }
            $this->sendViaSmtp($to, $subject, $body, $fromAddress, $fromName);
        } else {
            $this->sendViaMailFunction($to, $subject, $body, $fromAddress, $fromName, $driver, 'mail() fallback');
        }
    }

    private function resolveDriver(): string
    {
        $driver = strtolower(trim((string) env('MAIL_DRIVER', 'mail')));
        if ($driver !== 'smtp' && $this->hasSmtpConfig()) {
            return 'smtp';
        }
        return $driver;
    }

    private function hasSmtpConfig(): bool
    {
        return (string) env('MAIL_HOST') !== '' && (string) env('MAIL_USERNAME') !== '';
    }

    private function sendViaSmtp(string $to, string $subject, string $body, string $fromAddress, string $fromName): void
    {
        if (!class_exists('PHPMailer\PHPMailer\PHPMailer')) {
            $this->sendViaMailFunction($to, $subject, $body, $fromAddress, $fromName, 'smtp', 'missing PHPMailer library');
            return;
        }

        $this->sendWithPHPMailer($to, $subject, $body, $fromAddress, $fromName);
    }

    private function sendWithPHPMailer(string $to, string $subject, string $body, string $fromAddress, string $fromName): void
    {
        $mail = new \PHPMailer\PHPMailer\PHPMailer(true);

        try {
            $mail->isSMTP();
            $mail->Host = env('MAIL_HOST', 'localhost');
            $mail->SMTPAuth = true;
            $mail->Username = env('MAIL_USERNAME');
            $mail->Password = env('MAIL_PASSWORD');
            if ((string) $mail->Username === '') {
                $mail->SMTPAuth = false;
            }

            if ($this->isDebugEnabled()) {
                $mail->SMTPDebug = 2;
                $mail->Debugoutput = function (string $message, int $level): void {
                    Logger::info('SMTP debug', [
                        'level' => $level,
                        'message' => trim($message),
                    ]);
                };
            }

            $encryption = $this->resolveEncryption(env('MAIL_ENCRYPTION', ''));
            if ($encryption !== '') {
                $mail->SMTPSecure = $encryption;
            } else {
                $mail->SMTPSecure = '';
            }

            $mail->Port = $this->resolvePort($encryption);

            $mail->setFrom($fromAddress, $fromName);
            $mail->addAddress($to);

            $mail->isHTML(true);
            $mail->Subject = $subject;
            $mail->Body = $body;

            $mail->send();
            $this->logMailEntry($to, $subject, $body, 'smtp', 'sent via PHPMailer');
        } catch (\Exception $e) {
            error_log("Message could not be sent. Mailer Error: " . $e->getMessage());
            $this->logMailEntry($to, $subject, $body, 'smtp', 'failed: ' . $e->getMessage());
            Logger::error('Gagal mengirim email melalui SMTP', [
                'to' => $to,
                'subject' => $subject,
                'driver' => 'smtp',
                'error' => $e->getMessage(),
                'from' => $fromAddress,
                'from_name' => $fromName,
            ]);
            $this->sendViaMailFunction($to, $subject, $body, $fromAddress, $fromName, 'mail', 'smtp fallback after exception');
        }
    }

    private function sendViaMailFunction(string $to, string $subject, string $body, string $fromAddress, string $fromName, string $driver, string $note): void
    {
        $headers = [
            'MIME-Version: 1.0',
            'Content-type: text/html; charset=UTF-8',
            'From: ' . ($fromName !== '' ? "{$fromName} <{$fromAddress}>" : $fromAddress),
        ];

        $result = @mail($to, $subject, $body, implode("\r\n", $headers));
        $status = $result ? 'sent' : 'failed';
        $this->logMailEntry($to, $subject, $body, $driver, "{$note} ({$status})");
        Logger::warning('Email dikirim menggunakan fallback mail()', [
            'to' => $to,
            'subject' => $subject,
            'driver' => $driver,
            'status' => $status,
            'note' => $note,
            'from' => $fromAddress,
            'from_name' => $fromName,
        ]);
    }

    private function prepareSender($from, string $driver = ''): array
    {
        $candidate = is_string($from) ? trim($from) : '';
        $address = '';
        $name = '';

        if (is_array($from)) {
            $address = trim((string) ($from['email'] ?? $from['address'] ?? $from['from'] ?? ''));
            $name = trim((string) ($from['name'] ?? $from['from_name'] ?? ''));
        } elseif ($candidate !== '') {
            if (preg_match('/^(?:"?([^"<]+)"?\\s*)?<([^>]+)>$/', $candidate, $matches)) {
                $name = trim($matches[1]);
                $address = trim($matches[2]);
            } elseif (filter_var($candidate, FILTER_VALIDATE_EMAIL)) {
                $address = $candidate;
            }
        }

        if ($address === '') {
            $address = trim((string) env('MAIN_EMAIL', env('MAIN_EMAIL_FALLBACK', 'no-reply@example.com')));
        }

        if ($name === '') {
            $name = trim((string) env('MAIL_FROM_NAME', self::DEFAULT_FROM_NAME));
        }

        if ($driver === 'smtp') {
            $forced = trim((string) env('MAIL_FROM_ADDRESS', ''));
            $smtpUser = trim((string) env('MAIL_USERNAME', ''));
            if ($forced !== '') {
                if ($address !== '' && strcasecmp($address, $forced) !== 0) {
                    Logger::warning('Alamat pengirim ditimpa MAIL_FROM_ADDRESS untuk SMTP', [
                        'original' => $address,
                        'override' => $forced,
                    ]);
                }
                $address = $forced;
            } elseif ($smtpUser !== '' && filter_var($smtpUser, FILTER_VALIDATE_EMAIL)) {
                if ($address !== '' && strcasecmp($address, $smtpUser) !== 0) {
                    Logger::warning('Alamat pengirim ditimpa MAIL_USERNAME untuk SMTP', [
                        'original' => $address,
                        'override' => $smtpUser,
                    ]);
                }
                $address = $smtpUser;
            }
        }

        if (!filter_var($address, FILTER_VALIDATE_EMAIL)) {
            Logger::warning('Alamat pengirim tidak valid, gunakan default', [
                'candidate' => $candidate,
                'resolved' => $address,
            ]);
            $address = 'no-reply@example.com';
        }

        return [
            'address' => $address,
            'name' => $name,
        ];
    }

    private function isDebugEnabled(): bool
    {
        return strtolower((string) env('MAIL_DEBUG', 'false')) === 'true';
    }

    private function resolveEncryption(string $encryption): string
    {
        $value = strtolower(trim($encryption));
        if ($value === 'tls' || $value === 'starttls') {
            return \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
        }
        if ($value === 'ssl') {
            return \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS;
        }
        return '';
    }

    private function resolvePort(string $encryption): int
    {
        if ($encryption === \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS) {
            return (int) env('MAIL_PORT', 465);
        }
        return (int) env('MAIL_PORT', 587);
    }

    private function logMailEntry(string $to, string $subject, string $body, string $driver, string $note): void
    {
        $log = sprintf(
            "[%s] [%s] %s | To:%s | Subject:%s\n%s\n\n",
            date('c'),
            strtoupper($driver),
            $note,
            $to,
            $subject,
            $body
        );
        file_put_contents($this->getLogPath(), $log, FILE_APPEND);
    }

    private function getLogPath(): string
    {
        return base_path('../storage/logs/mail.log');
    }
}
