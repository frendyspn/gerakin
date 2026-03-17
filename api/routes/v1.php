<?php

use App\Controllers\api\v1\AuthController;
use App\Controllers\api\v1\HomepageController;
use App\Controllers\api\v1\KwardaController;
use App\Controllers\api\v1\MediaController;
use App\Controllers\api\v1\PostController;
use App\Controllers\api\v1\ProductController;
use App\Controllers\api\v1\ProductKwardaController;
use App\Controllers\api\v1\ProductMitraController;
use App\Controllers\api\v1\SettingController;
use App\Controllers\api\v1\CategoryController;
use App\Controllers\api\v1\CategoryProductController;
use App\Controllers\api\v1\ProductSearchController;
use App\Controllers\api\v1\TopicController;
use App\Controllers\api\v1\TopicPostController;
use App\Controllers\api\v1\TaxonomyController;
use App\Controllers\api\v1\UserController;
use App\Controllers\api\v1\AdminBiddingController;
use App\Controllers\api\v1\AdminOrderController;
use App\Controllers\api\v1\BiddingController;
use App\Controllers\api\v1\OrderController;
use App\Controllers\api\v1\AdminOrderWorkflowController;
use App\Controllers\api\v1\CheckoutController;
use App\Controllers\api\v1\ProjectController;
use App\Controllers\api\v1\InvoiceController;
use App\Middleware\AuthMiddleware;
use App\Middleware\OptionalAuthMiddleware;
use App\Middleware\RoleMiddleware;

return [
    [
        'method' => 'POST',
        'path' => '/api/v1/auth/register/anggota',
        'handler' => [AuthController::class, 'registerAnggota'],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/auth/register/kwarda',
        'handler' => [AuthController::class, 'registerKwarda'],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/auth/register/kga',
        'handler' => [AuthController::class, 'registerKga'],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/auth/register/mitra',
        'handler' => [AuthController::class, 'registerMitra'],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/auth/register/umum',
        'handler' => [AuthController::class, 'registerUmum'],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/auth/login',
        'handler' => [AuthController::class, 'login'],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/auth/verify-email',
        'handler' => [AuthController::class, 'verifyEmail'],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/auth/resend-verification',
        'handler' => [AuthController::class, 'resendVerification'],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/auth/check-status',
        'handler' => [AuthController::class, 'checkStatus'],
    ],
    [
        'method' => 'GET',
        'path' => '/verification-email',
        'handler' => [AuthController::class, 'verifyEmailByCode'],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/auth/forgot-password',
        'handler' => [AuthController::class, 'forgotPassword'],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/auth/reset-password',
        'handler' => [AuthController::class, 'resetPassword'],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/invoice/:id/proof',
        'handler' => [InvoiceController::class, 'uploadProof'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/invoice/order/:order_id',
        'handler' => [InvoiceController::class, 'findByOrder'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/product/kwarda',
        'handler' => [ProductKwardaController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'admin_kwarda', 'super_admin']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/product/kwarda',
        'handler' => [ProductKwardaController::class, 'store'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'admin_kwarda', 'super_admin']]],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/product/kwarda/:id',
        'handler' => [ProductKwardaController::class, 'update'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'admin_kwarda', 'super_admin']]],
        ],
    ],
    [
        'method' => 'DELETE',
        'path' => '/api/v1/product/kwarda/:id',
        'handler' => [ProductKwardaController::class, 'destroy'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'admin_kwarda', 'super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/product/mitra-stock',
        'handler' => [ProductMitraController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['mitra']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/product/mitra-stock',
        'handler' => [ProductMitraController::class, 'store'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['mitra']]],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/product/mitra-stock/:id',
        'handler' => [ProductMitraController::class, 'update'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['mitra']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/settings/home-hero',
        'handler' => [SettingController::class, 'homeHero'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/settings/home-hero',
        'handler' => [SettingController::class, 'updateHomeHero'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/settings/organization',
        'handler' => [SettingController::class, 'organization'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'admin_kwarda', 'super_admin', 'mitra', 'umum', 'anggota']]],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/settings/organization',
        'handler' => [SettingController::class, 'updateOrganization'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'admin_kwarda', 'super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/categories',
        'handler' => [CategoryController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/search/products',
        'handler' => [ProductSearchController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/category/:slug/products',
        'handler' => [CategoryProductController::class, 'list'],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/topics',
        'handler' => [TopicController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/topics/:slug/posts',
        'handler' => [TopicPostController::class, 'list'],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/homepage',
        'handler' => [HomepageController::class, 'index'],
        'middleware' => [
            [AuthMiddleware::class, 'handle']
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/product/:type',
        'handler' => [ProductController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/product/:type/:id',
        'handler' => [ProductController::class, 'detail'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/product/:type',
        'handler' => [ProductController::class, 'store'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/product/:type/:id',
        'handler' => [ProductController::class, 'update'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'DELETE',
        'path' => '/api/v1/product/:type/:id',
        'handler' => [ProductController::class, 'destroy'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/post/:type',
        'handler' => [PostController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/post/:type/:id',
        'handler' => [PostController::class, 'detail'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/post/:type',
        'handler' => [PostController::class, 'store'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/post/:type/:id',
        'handler' => [PostController::class, 'update'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'DELETE',
        'path' => '/api/v1/post/:type/:id',
        'handler' => [PostController::class, 'destroy'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/taxonomy/:taxonomy/:id',
        'handler' => [TaxonomyController::class, 'detail'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/taxonomy/:taxonomy',
        'handler' => [TaxonomyController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/taxonomy/:taxonomy',
        'handler' => [TaxonomyController::class, 'store'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/taxonomy/:taxonomy/:id',
        'handler' => [TaxonomyController::class, 'update'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'DELETE',
        'path' => '/api/v1/taxonomy/:taxonomy/:id',
        'handler' => [TaxonomyController::class, 'destroy'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/media',
        'handler' => [MediaController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/media/upload',
        'handler' => [MediaController::class, 'upload'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/auth/profile',
        'handler' => [AuthController::class, 'profile'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/auth/profile',
        'handler' => [AuthController::class, 'updateProfile'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/auth/logout',
        'handler' => [AuthController::class, 'logout'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/auth/refresh',
        'handler' => [AuthController::class, 'refresh'],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/install/database',
        'handler' => [AuthController::class, 'install'],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/kwarda',
        'handler' => [KwardaController::class, 'index'],
        'middleware' => [
            [OptionalAuthMiddleware::class, 'handle'],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/kwarda',
        'handler' => [KwardaController::class, 'store'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/kwarda/:id',
        'handler' => [KwardaController::class, 'show'],
        'middleware' => [
            [OptionalAuthMiddleware::class, 'handle'],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/kwarda/:id',
        'handler' => [KwardaController::class, 'update'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'DELETE',
        'path' => '/api/v1/kwarda/:id',
        'handler' => [KwardaController::class, 'delete'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/checkout/info',
        'handler' => [CheckoutController::class, 'info'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/checkout/order',
        'handler' => [CheckoutController::class, 'store'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/bidding',
        'handler' => [BiddingController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin', 'admin_kga', 'mitra']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/bidding/:id',
        'handler' => [BiddingController::class, 'detail'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin', 'admin_kga', 'mitra']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/bidding/:id/offer',
        'handler' => [BiddingController::class, 'offer'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['mitra']]],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/bidding/:id/offer',
        'handler' => [BiddingController::class, 'offer'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['mitra']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/orders',
        'handler' => [OrderController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/admin/bidding',
        'handler' => [AdminBiddingController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin', 'admin_kga']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/admin/bidding/:id',
        'handler' => [AdminBiddingController::class, 'detail'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin', 'admin_kga']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/admin/bidding/:id/accept',
        'handler' => [AdminBiddingController::class, 'accept'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin', 'admin_kga']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/admin/bidding/:id/close',
        'handler' => [AdminBiddingController::class, 'close'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin', 'admin_kga']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/admin/bidding/:id/open',
        'handler' => [AdminBiddingController::class, 'open'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin', 'admin_kga']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/project',
        'handler' => [ProjectController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin', 'admin_kga', 'admin_kwarda', 'mitra']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/project/:id',
        'handler' => [ProjectController::class, 'detail'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin', 'admin_kga', 'admin_kwarda', 'mitra']]],
        ],
    ],
    // Finance transactions
    [
        'method' => 'GET',
        'path' => '/api/v1/admin/invoice',
        'handler' => [InvoiceController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin', 'admin_kga']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/admin/invoice/:id/status',
        'handler' => [InvoiceController::class, 'update'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin', 'admin_kga']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/invoice',
        'handler' => [InvoiceController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin', 'admin_kga', 'admin_kwarda', 'mitra', 'anggota']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/invoice/:id',
        'handler' => [InvoiceController::class, 'detail'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin', 'admin_kga', 'admin_kwarda', 'mitra', 'anggota']]],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/invoice/:id',
        'handler' => [InvoiceController::class, 'update'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin', 'admin_kga']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/project/:projectId/detail/:detailId/status',
        'handler' => [ProjectController::class, 'updateDetailStatus'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin', 'admin_kga', 'admin_kwarda', 'mitra']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/admin/orders',
        'handler' => [AdminOrderController::class, 'list'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin', 'admin_kwarda']]],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/admin/orders/:id',
        'handler' => [AdminOrderController::class, 'update'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin', 'admin_kwarda']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/admin/orders/:id/status',
        'handler' => [AdminOrderWorkflowController::class, 'status'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin', 'admin_kwarda']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/orders/:id',
        'handler' => [OrderController::class, 'detail'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
        ],
    ],
    // User management - Anggota
    [
        'method' => 'GET',
        'path' => '/api/v1/user/anggota',
        'handler' => [UserController::class, 'listAnggota'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kwarda', 'admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/user/anggota',
        'handler' => [UserController::class, 'createAnggota'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kwarda', 'admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/user/anggota/:id',
        'handler' => [UserController::class, 'detailAnggota'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kwarda', 'admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/user/anggota/:id',
        'handler' => [UserController::class, 'updateAnggota'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kwarda', 'admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'DELETE',
        'path' => '/api/v1/user/anggota/:id',
        'handler' => [UserController::class, 'deleteAnggota'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kwarda', 'admin_kga', 'super_admin']]],
        ],
    ],
    // User management - Mitra
    [
        'method' => 'GET',
        'path' => '/api/v1/user/mitra',
        'handler' => [UserController::class, 'listMitra'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/user/mitra',
        'handler' => [UserController::class, 'createMitra'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/user/mitra/:id',
        'handler' => [UserController::class, 'detailMitra'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/user/mitra/:id',
        'handler' => [UserController::class, 'updateMitra'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'DELETE',
        'path' => '/api/v1/user/mitra/:id',
        'handler' => [UserController::class, 'deleteMitra'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    // User management - Umum
    [
        'method' => 'GET',
        'path' => '/api/v1/user/umum',
        'handler' => [UserController::class, 'listUmum'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/user/umum',
        'handler' => [UserController::class, 'createUmum'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/user/umum/:id',
        'handler' => [UserController::class, 'detailUmum'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/user/umum/:id',
        'handler' => [UserController::class, 'updateUmum'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'DELETE',
        'path' => '/api/v1/user/umum/:id',
        'handler' => [UserController::class, 'deleteUmum'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    // User management - Admin Kwarda
    [
        'method' => 'GET',
        'path' => '/api/v1/user/kwarda',
        'handler' => [UserController::class, 'listKwardaAdmin'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/user/kwarda',
        'handler' => [UserController::class, 'createKwardaAdmin'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/user/kwarda/:id',
        'handler' => [UserController::class, 'detailKwardaAdmin'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/user/kwarda/:id',
        'handler' => [UserController::class, 'updateKwardaAdmin'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    [
        'method' => 'DELETE',
        'path' => '/api/v1/user/kwarda/:id',
        'handler' => [UserController::class, 'deleteKwardaAdmin'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin']]],
        ],
    ],
    // User management - Admin KGA & Super Admin
    [
        'method' => 'GET',
        'path' => '/api/v1/user/admin',
        'handler' => [UserController::class, 'listAdmin'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/user/admin',
        'handler' => [UserController::class, 'createAdmin'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin']]],
        ],
    ],
    [
        'method' => 'GET',
        'path' => '/api/v1/user/admin/:id',
        'handler' => [UserController::class, 'detailAdmin'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin']]],
        ],
    ],
    [
        'method' => 'PUT',
        'path' => '/api/v1/user/admin/:id',
        'handler' => [UserController::class, 'updateAdmin'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin']]],
        ],
    ],
    [
        'method' => 'DELETE',
        'path' => '/api/v1/user/admin/:id',
        'handler' => [UserController::class, 'deleteAdmin'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['super_admin']]],
        ],
    ],
    // User activation endpoints
    [
        'method' => 'POST',
        'path' => '/api/v1/user/:type/:id/activate',
        'handler' => [UserController::class, 'activateUser'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin', 'admin_kwarda']]],
        ],
    ],
    [
        'method' => 'POST',
        'path' => '/api/v1/user/:type/:id/suspend',
        'handler' => [UserController::class, 'suspendUser'],
        'middleware' => [
            [AuthMiddleware::class, 'handle'],
            [RoleMiddleware::class, 'handle', ['roles' => ['admin_kga', 'super_admin', 'admin_kwarda']]],
        ],
    ],
];
