<?php

declare(strict_types=1);

namespace App\Controllers\api\v1;

use App\Core\Controller;
use App\Core\Request;
use App\Core\Response;
use App\Services\v1\AuthService;

class AuthController extends Controller
{
    private AuthService $service;

    public function __construct(Request $request)
    {
        parent::__construct($request);
        $this->service = new AuthService();
    }

    public function registerAnggota(): void
    {
        $result = $this->service->registerAnggota($this->request->body);
        Response::success($result, 201);
    }

    public function registerKwarda(): void
    {
        $result = $this->service->registerKwarda($this->request->body);
        Response::success($result, 201);
    }

    public function registerKga(): void
    {
        $result = $this->service->registerKga($this->request->body);
        Response::success($result, 201);
    }

    public function registerMitra(): void
    {
        $result = $this->service->registerMitra($this->request->body);
        Response::success($result, 201);
    }

    public function registerUmum(): void
    {
        $result = $this->service->registerUmum($this->request->body);
        Response::success($result, 201);
    }

    public function login(): void
    {
        $result = $this->service->login($this->request->body);
        Response::success($result);
    }

    public function verifyEmail(): void
    {
        $token = $this->request->input('token');
        if (!$token) {
            Response::error('Token wajib dikirim', 422);
        }
        $result = $this->service->verifyEmail($token);
        Response::success($result);
    }

    public function resendVerification(): void
    {
        $email = trim((string) ($this->request->input('email') ?? ''));
        if ($email === '') {
            Response::error('Email wajib dikirim', 422);
        }
        $result = $this->service->resendVerificationEmail($email);
        Response::success($result);
    }

    public function checkStatus(): void
    {
        $email = trim((string) ($this->request->input('email') ?? ''));
        if ($email === '') {
            Response::error('Email wajib dikirim', 422);
        }
        $result = $this->service->checkStatusByEmail($email);
        Response::success($result);
    }

    public function verifyEmailByCode(): void
    {
        $token = $this->request->input('kode');
        if (!$token) {
            // For a GET request to a verification endpoint, provide a user-friendly response
            $this->redirectToFrontend('/verify-email?error=token_not_provided');
            exit;
        }
        
        try {
            $result = $this->service->verifyEmail($token);
            // On success, redirect to waiting approval page
            $this->redirectToFrontend('/waiting-approval');
        } catch (\Exception $e) {
            // Log the actual error for debugging but redirect user to verify-email page
            error_log("Email verification error: " . $e->getMessage());
            $this->redirectToFrontend('/verify-email?error=verification_failed');
        }
        
        exit;
    }
    
    private function redirectToFrontend(string $path): void
    {
        // Build frontend URL from the current request context to ensure it's accurate
        $protocol = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on') ? 'https' : 'http';
        $host = $_SERVER['HTTP_HOST'] ?? $_SERVER['SERVER_NAME'];
        $frontendUrl = $protocol . '://' . $host . $path;
        header('Location: ' . $frontendUrl);
    }

    public function forgotPassword(): void
    {
        $email = $this->request->input('email');
        if (!$email) {
            Response::error('Email wajib dikirim', 422);
        }
        $result = $this->service->forgotPassword($email);
        Response::success($result);
    }

    public function resetPassword(): void
    {
        $token = $this->request->input('token');
        $password = $this->request->input('password');
        if (!$token || !$password) {
            Response::error('Token dan password wajib diisi', 422);
        }
        $result = $this->service->resetPassword($token, $password);
        Response::success($result);
    }

    public function profile(): void
    {
        $userId = (int) ($this->request->user['id'] ?? 0);
        $result = $this->service->getProfile($userId);
        Response::success($result);
    }

    public function updateProfile(): void
    {
        $userId = (int) ($this->request->user['id'] ?? 0);
        $result = $this->service->updateProfile($userId, $this->request->body);
        Response::success($result);
    }

    public function logout(): void
    {
        $userId = (int) ($this->request->user['id'] ?? 0);
        $token = $this->request->input('refresh_token');
        if (!$token) {
            Response::error('Refresh token wajib dikirim', 422);
        }
        $result = $this->service->logout($userId, $token);
        Response::success($result);
    }

    public function refresh(): void
    {
        $token = $this->request->input('refresh_token');
        if (!$token) {
            Response::error('Refresh token wajib dikirim', 422);
        }
        $result = $this->service->refresh($token);
        Response::success($result);
    }

    public function install(): void
    {
        $result = $this->service->installDatabase();
        Response::success($result);
    }
}
