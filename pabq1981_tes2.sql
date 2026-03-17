-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Waktu pembuatan: 26 Feb 2026 pada 14.00
-- Versi server: 11.4.9-MariaDB-cll-lve
-- Versi PHP: 8.4.17

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `pabq1981_tes2`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `activity_log`
--

CREATE TABLE `activity_log` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `action` varchar(100) DEFAULT NULL,
  `object_type` varchar(100) DEFAULT NULL,
  `object_id` int(11) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `ip_address` varchar(50) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `bidding`
--

CREATE TABLE `bidding` (
  `id` int(11) NOT NULL,
  `kode_bidding` varchar(50) NOT NULL,
  `kga_id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `kwarda_id` int(11) NOT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'open',
  `deadline` datetime DEFAULT NULL,
  `description` text DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `bidding`
--

INSERT INTO `bidding` (`id`, `kode_bidding`, `kga_id`, `order_id`, `kwarda_id`, `status`, `deadline`, `description`, `created_at`) VALUES
(9, 'BID-321175-20251204194203', 2, 17, 1, 'closed', '2025-12-13 19:41:00', 'tes biding', '2025-12-04 19:42:03'),
(10, 'BID-74A96A-20251209201929', 2, 18, 1, 'open', '2025-12-20 20:19:00', 'tes biding', '2025-12-09 20:19:29'),
(11, 'BID-38103E-20260110145203', 2, 19, 1, 'closed', '2026-01-31 14:52:00', 'Segera', '2026-01-10 14:52:03');

-- --------------------------------------------------------

--
-- Struktur dari tabel `bidding_offer`
--

CREATE TABLE `bidding_offer` (
  `id` int(11) NOT NULL,
  `bidding_id` int(11) NOT NULL,
  `mitra_id` int(11) NOT NULL,
  `items` text DEFAULT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'waiting',
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `bidding_offer`
--

INSERT INTO `bidding_offer` (`id`, `bidding_id`, `mitra_id`, `items`, `status`, `created_at`) VALUES
(15, 9, 94, '[{\"product_id\":5,\"stock\":1,\"eta\":3}]', 'selected', '2025-12-05 17:34:42'),
(16, 10, 94, '[{\"product_id\":5,\"stock\":2,\"eta\":2}]', 'selected', '2025-12-09 20:29:55'),
(17, 11, 94, '[{\"product_id\":5,\"stock\":1,\"eta\":1}]', 'selected', '2026-01-10 14:53:53');

-- --------------------------------------------------------

--
-- Struktur dari tabel `kwarda`
--

CREATE TABLE `kwarda` (
  `id` int(11) NOT NULL,
  `nama_kwarda` varchar(150) DEFAULT NULL,
  `kode_kwarda` varchar(20) DEFAULT NULL,
  `alamat_kantor` text DEFAULT NULL,
  `email_kantor` varchar(200) DEFAULT NULL,
  `nomor_kontak` varchar(50) DEFAULT NULL,
  `rekening` varchar(150) DEFAULT NULL,
  `status` enum('aktif','nonaktif') DEFAULT 'aktif',
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `kwarda`
--

INSERT INTO `kwarda` (`id`, `nama_kwarda`, `kode_kwarda`, `alamat_kantor`, `email_kantor`, `nomor_kontak`, `rekening`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Kwarda Jawa Timur', 'JATIM', 'Jl. Pramuka No.1, Surabaya', 'jatim@pramuka.or.id', '08123456789', '{\"bank_name\":\"tes bank\",\"bank_account\":\"2222\",\"bank_holder\":\"bendahara\"}', 'aktif', '2025-11-09 16:59:41', '2025-12-05 17:45:53'),
(2, 'Kwarda Jawa Tengah', 'JATENG', 'Jl. Pramuka No.2, Semarang', 'jateng@pramuka.or.id', '08129876543', NULL, 'aktif', '2025-11-09 16:59:41', '2025-11-09 16:59:41');

-- --------------------------------------------------------

--
-- Struktur dari tabel `media`
--

CREATE TABLE `media` (
  `id` int(11) NOT NULL,
  `file_name` varchar(255) NOT NULL COMMENT 'Nama file',
  `file_path` varchar(255) NOT NULL COMMENT 'Path lengkap ke file',
  `mime_type` varchar(100) DEFAULT NULL COMMENT 'Jenis MIME file',
  `file_size` bigint(20) DEFAULT NULL COMMENT 'Ukuran file (byte)',
  `uploaded_by` int(11) DEFAULT NULL COMMENT 'FK → users.id',
  `created_at` datetime DEFAULT current_timestamp() COMMENT 'Tanggal upload'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `media`
--

INSERT INTO `media` (`id`, `file_name`, `file_path`, `mime_type`, `file_size`, `uploaded_by`, `created_at`) VALUES
(12, 'IDE-00019_1728005676_1.png', '/storage/2025/11/IDE-00019_1728005676_1_1763426679_6073bbe80cbd6247.png', 'image/png', 24364, 2, '2025-11-18 07:44:39'),
(13, '1.png', '/storage/2025/11/1_1763426865_3e195e594ada395b.png', 'image/png', 1304858, 2, '2025-11-18 07:47:45'),
(14, '04e1c52f-b0f2-4fbe-84f2-10ff1ad8039e.jpg', '/storage/2026/01/04e1c52f-b0f2-4fbe-84f2-10ff1ad8039e_1768871241_98043f3b1da194dd.jpg', 'image/jpeg', 89622, 2, '2026-01-20 08:07:21'),
(15, 'xxxx.png', '/storage/2026/01/xxxx_1768874984_86b1b81608ae26a4.png', 'image/png', 962506, 2, '2026-01-20 09:09:44');

-- --------------------------------------------------------

--
-- Struktur dari tabel `options`
--

CREATE TABLE `options` (
  `id` int(11) NOT NULL,
  `option_name` varchar(191) DEFAULT NULL,
  `option_value` longtext DEFAULT NULL,
  `autoload` tinyint(4) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `options`
--

INSERT INTO `options` (`id`, `option_name`, `option_value`, `autoload`) VALUES
(1, 'main_email', 'motivasibelajar.web.id@gmail.com', 1);

-- --------------------------------------------------------

--
-- Struktur dari tabel `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `code` varchar(50) NOT NULL,
  `type` varchar(50) NOT NULL,
  `user_id` int(11) NOT NULL,
  `kwarda_id` int(11) NOT NULL,
  `total_amount` decimal(15,2) NOT NULL DEFAULT 0.00,
  `total_kga` decimal(15,2) NOT NULL DEFAULT 0.00,
  `total_mitra` decimal(15,2) NOT NULL DEFAULT 0.00,
  `pengiriman` varchar(50) NOT NULL,
  `payment_method` varchar(50) DEFAULT NULL,
  `payment_status` varchar(50) DEFAULT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'waiting',
  `note` text DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `orders`
--

INSERT INTO `orders` (`id`, `code`, `type`, `user_id`, `kwarda_id`, `total_amount`, `total_kga`, `total_mitra`, `pengiriman`, `payment_method`, `payment_status`, `status`, `note`, `created_at`, `updated_at`) VALUES
(17, 'ORD-97A3AE-20251204193204', 'anggota', 4, 1, 200000.00, 890000.00, 840000.00, 'diantar', 'transfer', 'PA', 'PS', '{\"notes\":\"\",\"address\":{\"id\":\"user-address\",\"label\":\"Diantar ke Rumah\",\"type\":\"delivery\",\"recipient\":\"Bogang\",\"phone\":\"anggota1@example.com\",\"detail\":\"Jl. Mawar No. 1\",\"city\":null,\"province\":null,\"postalCode\":null,\"notes\":null,\"isDefault\":false}}', '2025-12-04 19:32:04', '2026-02-25 14:06:14'),
(18, 'ORD-0A32D2-20251209201612', 'anggota', 4, 1, 400000.00, 1780000.00, 1680000.00, 'diantar', 'transfer', 'PA', 'PP', '{\"notes\":\"\",\"address\":{\"id\":\"user-address\",\"label\":\"Diantar ke Rumah\",\"type\":\"delivery\",\"recipient\":\"Bogang\",\"phone\":\"anggota1@example.com\",\"detail\":\"Jl. Mawar No. 1\",\"city\":null,\"province\":null,\"postalCode\":null,\"notes\":null,\"isDefault\":false}}', '2025-12-09 20:16:12', '2026-02-25 14:14:00'),
(19, 'ORD-9AF1ED-20260110145035', 'anggota', 4, 1, 900000.00, 890000.00, 840000.00, 'diambil', 'transfer', 'BT', 'MA', '{\"notes\":\"\",\"address\":{\"id\":\"kwarda-1\",\"label\":\"Ambil di Kwarda Kwarda Jawa Timur\",\"type\":\"pickup\",\"recipient\":\"Kwarda Jawa Timur\",\"phone\":\"08123456789\",\"detail\":\"Jl. Pramuka No.1, Surabaya\",\"city\":null,\"province\":null,\"postalCode\":null,\"notes\":\"\",\"isDefault\":true}}', '2026-01-10 14:50:35', '2026-02-25 14:03:54'),
(20, 'ORD-C4455C-20260114122913', 'anggota', 130, 1, 900000.00, 890000.00, 840000.00, 'diantar', 'transfer', 'PA', 'MG', '{\"notes\":\"\",\"address\":{\"id\":\"user-address\",\"label\":\"Diantar ke Rumah\",\"type\":\"delivery\",\"recipient\":\"Anggota Pramuka Demo\",\"phone\":\"frnspn03@gmail.com\",\"detail\":\"Jl. Anggota No. 10, Surabaya\",\"city\":null,\"province\":null,\"postalCode\":null,\"notes\":null,\"isDefault\":false}}', '2026-01-14 12:29:13', '2026-01-14 13:12:01'),
(21, 'ORD-8A8DFB-20260114135916', 'anggota', 130, 0, 900000.00, 890000.00, 840000.00, 'diantar', 'transfer', 'BT', 'MK', '{\"notes\":\"\",\"address\":{\"id\":\"user-address\",\"label\":\"Diantar ke Rumah\",\"type\":\"delivery\",\"recipient\":\"Anggota Pramuka Demo\",\"phone\":\"frnspn03@gmail.com\",\"detail\":\"Jl. Anggota No. 10, Surabaya\",\"city\":null,\"province\":null,\"postalCode\":null,\"notes\":null,\"isDefault\":false}}', '2026-01-14 13:59:16', '2026-01-14 13:59:16'),
(22, 'ORD-AF7E11-20260114144609', 'anggota', 130, 0, 900000.00, 890000.00, 840000.00, 'diantar', 'transfer', 'BT', 'DA', '{\"notes\":\"\",\"address\":{\"id\":\"user-address\",\"label\":\"Diantar ke Rumah\",\"type\":\"delivery\",\"recipient\":\"Anggota Pramuka Demo\",\"phone\":\"frnspn03@gmail.com\",\"detail\":\"Jl. Anggota No. 10, Surabaya\",\"city\":null,\"province\":null,\"postalCode\":null,\"notes\":null,\"isDefault\":false}}', '2026-01-14 14:46:09', '2026-02-15 22:31:21'),
(23, 'ORD-66CAD6-20260120080951', 'umum', 138, 0, 100000.00, 100000.00, 0.00, 'diantar', 'transfer', 'TF', 'PA', '{\"notes\":\"tes\",\"address\":{\"id\":\"user-address\",\"label\":\"Diantar ke Rumah\",\"type\":\"delivery\",\"recipient\":\"Kang Rachman\",\"phone\":\"coachrachman@gmail.com\",\"detail\":\"Jl. Melati No. 5, Depok\",\"city\":null,\"province\":null,\"postalCode\":null,\"notes\":null,\"isDefault\":false}}', '2026-01-20 08:09:51', '2026-01-20 08:22:17'),
(24, 'ORD-9BF3EF-20260129091157', 'umum', 138, 0, 100000.00, 100000.00, 0.00, 'diantar', 'transfer', 'BT', 'MG', '{\"notes\":\"\",\"address\":{\"id\":\"user-address\",\"label\":\"Diantar ke Rumah\",\"type\":\"delivery\",\"recipient\":\"Kang Rachman\",\"phone\":\"coachrachman@gmail.com\",\"detail\":\"Jl. Melati No. 5, Depok\",\"city\":null,\"province\":null,\"postalCode\":null,\"notes\":null,\"isDefault\":false}}', '2026-01-29 09:11:57', '2026-01-29 09:11:57'),
(25, 'ORD-739A33-20260211091306', 'anggota', 4, 1, 3600000.00, 3560000.00, 3360000.00, 'diambil', 'transfer', 'PA', 'DA', '{\"notes\":\"\",\"address\":{\"id\":\"kwarda-1\",\"label\":\"Ambil di Kwarda Kwarda Jawa Timur\",\"type\":\"pickup\",\"recipient\":\"Kwarda Jawa Timur\",\"phone\":\"08123456789\",\"detail\":\"Jl. Pramuka No.1, Surabaya\",\"city\":null,\"province\":null,\"postalCode\":null,\"notes\":\"\",\"isDefault\":true}}', '2026-02-11 09:13:06', '2026-02-15 22:48:54'),
(26, 'ORD-3F4D7C-20260213135718', 'anggota', 4, 1, 2700000.00, 2670000.00, 2520000.00, 'diantar', 'transfer', 'BT', 'MK', '{\"notes\":\"\",\"address\":{\"id\":\"user-address\",\"label\":\"Diantar ke Rumah\",\"type\":\"delivery\",\"recipient\":\"Bogang\",\"phone\":\"anggota1@example.com\",\"detail\":\"Jl. Mawar No.00009\",\"city\":null,\"province\":null,\"postalCode\":null,\"notes\":null,\"isDefault\":false}}', '2026-02-13 13:57:18', '2026-02-13 13:57:18'),
(27, 'ORD-CDDAA5-20260217155425', 'anggota', 4, 1, 9000000.00, 8900000.00, 8400000.00, 'diantar', 'transfer', 'PA', 'MG', '{\"notes\":\"\",\"address\":{\"id\":\"user-address\",\"label\":\"Diantar ke Rumah\",\"type\":\"delivery\",\"recipient\":\"Bogang\",\"phone\":\"anggota1@example.com\",\"detail\":\"Jl. Mawar No.00009\",\"city\":null,\"province\":null,\"postalCode\":null,\"notes\":null,\"isDefault\":false}}', '2026-02-17 15:54:25', '2026-02-17 16:44:12'),
(28, 'ORD-556F4A-20260217161535', 'anggota', 4, 1, 5400000.00, 5340000.00, 5040000.00, 'diambil', 'transfer', 'PA', 'DA', '{\"notes\":\"\",\"address\":{\"id\":\"kwarda-1\",\"label\":\"Ambil di Kwarda Kwarda Jawa Timur\",\"type\":\"pickup\",\"recipient\":\"Kwarda Jawa Timur\",\"phone\":\"08123456789\",\"detail\":\"Jl. Pramuka No.1, Surabaya\",\"city\":null,\"province\":null,\"postalCode\":null,\"notes\":\"\",\"isDefault\":true}}', '2026-02-17 16:15:35', '2026-02-17 16:51:27'),
(29, 'ORD-C16717-20260219144428', 'anggota', 4, 1, 1800000.00, 1780000.00, 1680000.00, 'diambil', 'transfer', 'BT', 'DA', '{\"notes\":\"\",\"address\":{\"id\":\"kwarda-1\",\"label\":\"Ambil di Kwarda Kwarda Jawa Timur\",\"type\":\"pickup\",\"recipient\":\"Kwarda Jawa Timur\",\"phone\":\"08123456789\",\"detail\":\"Jl. Pramuka No.1, Surabaya\",\"city\":null,\"province\":null,\"postalCode\":null,\"notes\":\"\",\"isDefault\":true}}', '2026-02-19 14:44:28', '2026-02-19 15:15:15');

-- --------------------------------------------------------

--
-- Struktur dari tabel `order_item`
--

CREATE TABLE `order_item` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `qty` int(11) NOT NULL,
  `harga_kwarda` decimal(15,2) NOT NULL DEFAULT 0.00,
  `harga_kga` decimal(15,2) NOT NULL DEFAULT 0.00,
  `harga_mitra` decimal(15,2) NOT NULL DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `order_item`
--

INSERT INTO `order_item` (`id`, `order_id`, `product_id`, `qty`, `harga_kwarda`, `harga_kga`, `harga_mitra`) VALUES
(24, 17, 5, 1, 200000.00, 890000.00, 840000.00),
(25, 18, 5, 2, 200000.00, 890000.00, 840000.00),
(26, 19, 5, 1, 900000.00, 890000.00, 840000.00),
(27, 20, 5, 1, 900000.00, 890000.00, 840000.00),
(28, 21, 5, 1, 900000.00, 890000.00, 840000.00),
(29, 22, 5, 1, 900000.00, 890000.00, 840000.00),
(30, 23, 9, 1, 100000.00, 100000.00, 0.00),
(31, 24, 9, 1, 100000.00, 100000.00, 0.00),
(32, 25, 5, 4, 900000.00, 890000.00, 840000.00),
(33, 26, 5, 3, 900000.00, 890000.00, 840000.00),
(34, 27, 5, 10, 900000.00, 890000.00, 840000.00),
(35, 28, 5, 6, 900000.00, 890000.00, 840000.00),
(36, 29, 5, 2, 900000.00, 890000.00, 840000.00);

-- --------------------------------------------------------

--
-- Struktur dari tabel `posts`
--

CREATE TABLE `posts` (
  `id` int(11) NOT NULL,
  `post_type` varchar(250) DEFAULT NULL,
  `post_title` varchar(255) DEFAULT NULL,
  `post_slug` varchar(255) DEFAULT NULL,
  `post_content` longtext DEFAULT NULL,
  `post_status` varchar(250) DEFAULT 'draft',
  `post_author` int(11) DEFAULT NULL,
  `post_parent` int(11) DEFAULT 0,
  `thumbnail` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `post_meta`
--

CREATE TABLE `post_meta` (
  `id` int(11) NOT NULL,
  `post_id` int(11) NOT NULL,
  `meta_key` varchar(100) DEFAULT NULL,
  `meta_value` longtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `product`
--

CREATE TABLE `product` (
  `id` int(11) NOT NULL,
  `type` varchar(250) NOT NULL,
  `name` varchar(200) NOT NULL,
  `slug` varchar(200) NOT NULL,
  `sku` varchar(100) DEFAULT NULL,
  `description` longtext DEFAULT NULL,
  `thumbnail` varchar(255) DEFAULT NULL,
  `harga_mitra` decimal(15,2) DEFAULT NULL,
  `harga_kga` decimal(15,2) DEFAULT NULL,
  `stok` int(11) DEFAULT 0,
  `status` varchar(250) DEFAULT 'draft',
  `created_by` int(11) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `product`
--

INSERT INTO `product` (`id`, `type`, `name`, `slug`, `sku`, `description`, `thumbnail`, `harga_mitra`, `harga_kga`, `stok`, `status`, `created_by`, `created_at`, `updated_at`) VALUES
(5, 'anggota', 'Paket Kemah Starter', 'paket-kemah-starter', 'PDK002', '<p class=\"text-sm text-slate-600\" style=\"--tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-position: ; --tw-ordinal: ; --tw-slashed-zero: ; --tw-numeric-figure: ; --tw-numeric-spacing: ; --tw-numeric-fraction: ; --tw-ring-inset: ; --tw-ring-offset-width: 0px; --tw-ring-offset-color: #fff; --tw-ring-color: rgb(59 130 246 / 0.5); --tw-ring-offset-shadow: 0 0 #0000; --tw-ring-shadow: 0 0 #0000; --tw-shadow: 0 0 #0000; --tw-shadow-colored: 0 0 #0000; --tw-blur: ; --tw-brightness: ; --tw-contrast: ; --tw-grayscale: ; --tw-hue-rotate: ; --tw-invert: ; --tw-saturate: ; --tw-sepia: ; --tw-drop-shadow: ; --tw-backdrop-blur: ; --tw-backdrop-brightness: ; --tw-backdrop-contrast: ; --tw-backdrop-grayscale: ; --tw-backdrop-hue-rotate: ; --tw-backdrop-invert: ; --tw-backdrop-opacity: ; --tw-backdrop-saturate: ; --tw-backdrop-sepia: ; --tw-contain-size: ; --tw-contain-layout: ; --tw-contain-paint: ; --tw-contain-style: ; margin-top: calc(0.75rem * calc(1 - var(--tw-space-y-reverse))); margin-bottom: calc(0.75rem * var(--tw-space-y-reverse)); --tw-text-opacity: 1; --tw-space-y-reverse: 0; background-color: rgb(248, 250, 252);\">Didesain sebagai starter pack kegiatan lapangan untuk tim kecil dengan fokus pada portabilitas.</p><p class=\"text-sm text-slate-600\" style=\"--tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-position: ; --tw-ordinal: ; --tw-slashed-zero: ; --tw-numeric-figure: ; --tw-numeric-spacing: ; --tw-numeric-fraction: ; --tw-ring-inset: ; --tw-ring-offset-width: 0px; --tw-ring-offset-color: #fff; --tw-ring-color: rgb(59 130 246 / 0.5); --tw-ring-offset-shadow: 0 0 #0000; --tw-ring-shadow: 0 0 #0000; --tw-shadow: 0 0 #0000; --tw-shadow-colored: 0 0 #0000; --tw-blur: ; --tw-brightness: ; --tw-contrast: ; --tw-grayscale: ; --tw-hue-rotate: ; --tw-invert: ; --tw-saturate: ; --tw-sepia: ; --tw-drop-shadow: ; --tw-backdrop-blur: ; --tw-backdrop-brightness: ; --tw-backdrop-contrast: ; --tw-backdrop-grayscale: ; --tw-backdrop-hue-rotate: ; --tw-backdrop-invert: ; --tw-backdrop-opacity: ; --tw-backdrop-saturate: ; --tw-backdrop-sepia: ; --tw-contain-size: ; --tw-contain-layout: ; --tw-contain-paint: ; --tw-contain-style: ; margin-top: calc(0.75rem * calc(1 - var(--tw-space-y-reverse))); margin-bottom: calc(0.75rem * var(--tw-space-y-reverse)); --tw-text-opacity: 1; --tw-space-y-reverse: 0; background-color: rgb(248, 250, 252);\">Setiap paket disertai kartu perawatan dan panduan keselamatan sederhana.</p>', '/storage/2025/11/IDE-00019_1728005676_1_1763426679_6073bbe80cbd6247.png', 840000.00, 890000.00, 0, 'publish', 2, '2025-11-18 00:00:00', '2025-11-18 07:46:01'),
(9, 'umum', 'contoh produk umum', 'contoh-produk-umum', 'sf1233', 'deskripsi', '/storage/2026/01/04e1c52f-b0f2-4fbe-84f2-10ff1ad8039e_1768871241_98043f3b1da194dd.jpg', 0.00, 100000.00, 100, 'publish', 2, '2026-01-20 00:00:00', '2026-01-20 08:08:45');

-- --------------------------------------------------------

--
-- Struktur dari tabel `product_kwarda`
--

CREATE TABLE `product_kwarda` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `kwarda_id` int(11) NOT NULL,
  `harga` decimal(15,2) DEFAULT NULL,
  `stok_masuk` int(11) DEFAULT 0,
  `stok_keluar` int(11) DEFAULT 0,
  `stok_akhir` int(11) DEFAULT 0,
  `updated_at` datetime DEFAULT NULL,
  `last_modified_by` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `product_kwarda`
--

INSERT INTO `product_kwarda` (`id`, `product_id`, `kwarda_id`, `harga`, `stok_masuk`, `stok_keluar`, `stok_akhir`, `updated_at`, `last_modified_by`) VALUES
(3, 5, 1, 900000.00, 5, 0, 5, '2026-02-25 14:03:54', NULL);

-- --------------------------------------------------------

--
-- Struktur dari tabel `product_meta`
--

CREATE TABLE `product_meta` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `meta_key` varchar(100) DEFAULT NULL,
  `meta_value` longtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `product_meta`
--

INSERT INTO `product_meta` (`id`, `product_id`, `meta_key`, `meta_value`) VALUES
(5, 5, 'product_categories', '[15]');

-- --------------------------------------------------------

--
-- Struktur dari tabel `product_mitra`
--

CREATE TABLE `product_mitra` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `mitra_id` int(11) NOT NULL,
  `stok` int(11) DEFAULT 0,
  `updated_at` datetime DEFAULT NULL,
  `last_modified_by` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `product_relationships`
--

CREATE TABLE `product_relationships` (
  `product_id` int(11) NOT NULL,
  `term_taxonomy_id` int(11) NOT NULL,
  `term_order` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `product_relationships`
--

INSERT INTO `product_relationships` (`product_id`, `term_taxonomy_id`, `term_order`) VALUES
(9, 16, 0);

-- --------------------------------------------------------

--
-- Struktur dari tabel `project_mitra`
--

CREATE TABLE `project_mitra` (
  `id` int(11) NOT NULL,
  `code` varchar(150) NOT NULL DEFAULT '0',
  `order_id` int(11) NOT NULL,
  `bidding_id` int(11) NOT NULL,
  `mitra_id` int(11) NOT NULL,
  `kwarda_id` int(11) NOT NULL,
  `total_nominal` decimal(15,2) NOT NULL DEFAULT 0.00,
  `status` varchar(50) NOT NULL DEFAULT 'waiting',
  `payment_status` varchar(50) NOT NULL DEFAULT 'waiting',
  `estimasi_selesai` datetime DEFAULT NULL,
  `catatan` text DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `project_mitra`
--

INSERT INTO `project_mitra` (`id`, `code`, `order_id`, `bidding_id`, `mitra_id`, `kwarda_id`, `total_nominal`, `status`, `payment_status`, `estimasi_selesai`, `catatan`, `created_at`, `updated_at`) VALUES
(14, 'PSN-7F68BF-20251205173545', 17, 9, 94, 1, 840000.00, 'done', 'waiting', NULL, NULL, '2025-12-05 17:35:45', '2026-02-13 13:32:55'),
(15, 'PSN-9BCD8E-20251209203111', 18, 10, 94, 1, 1680000.00, 'done', 'waiting', NULL, NULL, '2025-12-09 20:31:11', '2025-12-09 20:33:21'),
(16, 'PSN-26F109-20260110145421', 19, 11, 94, 1, 840000.00, 'done', 'waiting', NULL, NULL, '2026-01-10 14:54:21', '2026-01-10 15:10:32'),
(17, 'PSN-E373CE-20260224094154', 19, 11, 94, 1, 840000.00, 'done', 'waiting', NULL, NULL, '2026-02-24 09:41:54', '2026-02-25 14:03:54'),
(18, 'PSN-0C28C0-20260225141400', 18, 10, 94, 1, 1680000.00, 'pengerjaan', 'waiting', NULL, NULL, '2026-02-25 14:14:00', '2026-02-26 08:36:09');

-- --------------------------------------------------------

--
-- Struktur dari tabel `project_mitra_detail`
--

CREATE TABLE `project_mitra_detail` (
  `id` int(11) NOT NULL,
  `project_mitra_id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `kwarda_id` int(11) NOT NULL,
  `qty` int(11) NOT NULL,
  `estimasi_hari` int(11) DEFAULT NULL,
  `nominal` decimal(15,2) NOT NULL,
  `subtotal` decimal(15,2) NOT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'waiting',
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `project_mitra_detail`
--

INSERT INTO `project_mitra_detail` (`id`, `project_mitra_id`, `order_id`, `product_id`, `kwarda_id`, `qty`, `estimasi_hari`, `nominal`, `subtotal`, `status`, `created_at`, `updated_at`) VALUES
(25, 14, 17, 5, 1, 1, NULL, 840000.00, 840000.00, 'done', '2025-12-05 17:35:45', '2026-02-13 13:32:55'),
(26, 15, 18, 5, 1, 2, NULL, 840000.00, 1680000.00, 'done', '2025-12-09 20:31:11', '2025-12-09 20:33:21'),
(27, 16, 19, 5, 1, 1, NULL, 840000.00, 840000.00, 'done', '2026-01-10 14:54:21', '2026-01-10 15:10:32'),
(28, 17, 19, 5, 1, 1, NULL, 840000.00, 840000.00, 'done', '2026-02-24 09:41:54', '2026-02-25 14:03:54'),
(29, 18, 18, 5, 1, 2, NULL, 840000.00, 1680000.00, 'pengerjaan', '2026-02-25 14:14:00', '2026-02-26 08:36:09');

-- --------------------------------------------------------

--
-- Struktur dari tabel `record`
--

CREATE TABLE `record` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `type` varchar(50) NOT NULL,
  `order_id` int(11) DEFAULT NULL,
  `project_id` int(11) DEFAULT NULL,
  `user_id` int(11) DEFAULT NULL,
  `kwarda_id` int(11) DEFAULT NULL,
  `product_id` int(11) DEFAULT NULL,
  `value` decimal(15,2) NOT NULL,
  `extra_value` decimal(15,2) DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `record`
--

INSERT INTO `record` (`id`, `type`, `order_id`, `project_id`, `user_id`, `kwarda_id`, `product_id`, `value`, `extra_value`, `status`, `created_at`) VALUES
(11, 'mitra_pengadaan', 17, 14, 94, 1, NULL, 840000.00, NULL, 'belum_terbayar', '2025-12-05 17:35:45'),
(12, 'mitra_pengadaan', 18, 15, 94, 1, NULL, 1680000.00, NULL, 'belum_terbayar', '2025-12-09 20:31:11'),
(13, 'mitra_pengadaan', 19, 16, 94, 1, NULL, 840000.00, NULL, 'belum_terbayar', '2026-01-10 14:54:21'),
(14, 'mitra_pengadaan', 19, 17, 94, 1, NULL, 840000.00, NULL, 'belum_terbayar', '2026-02-24 09:41:54'),
(15, 'mitra_pengadaan', 18, 18, 94, 1, NULL, 1680000.00, NULL, 'pending', '2026-02-25 14:14:00');

-- --------------------------------------------------------

--
-- Struktur dari tabel `record_meta`
--

CREATE TABLE `record_meta` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `record_id` bigint(20) UNSIGNED NOT NULL,
  `meta_key` varchar(100) NOT NULL,
  `meta_value` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `terms`
--

CREATE TABLE `terms` (
  `id` int(11) NOT NULL,
  `name` varchar(200) DEFAULT NULL,
  `slug` varchar(200) DEFAULT NULL,
  `thumbnail` varchar(250) DEFAULT NULL,
  `term_group` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `terms`
--

INSERT INTO `terms` (`id`, `name`, `slug`, `thumbnail`, `term_group`) VALUES
(10, 'badge', 'badge', NULL, 0),
(14, 'yes', 'yes', '', 0),
(15, 'Peralatan Kegiatan', 'peralatan-kegiatan', '/storage/2025/11/1_1763426865_3e195e594ada395b.png', 0),
(16, 'Fashion Muslim', 'fashion-muslim', '', 0);

-- --------------------------------------------------------

--
-- Struktur dari tabel `term_meta`
--

CREATE TABLE `term_meta` (
  `id` int(11) NOT NULL,
  `term_id` int(11) NOT NULL,
  `meta_key` varchar(100) DEFAULT NULL,
  `meta_value` longtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `term_relationships`
--

CREATE TABLE `term_relationships` (
  `object_id` int(11) NOT NULL,
  `term_taxonomy_id` int(11) NOT NULL,
  `term_order` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Struktur dari tabel `term_taxonomy`
--

CREATE TABLE `term_taxonomy` (
  `id` int(11) NOT NULL,
  `term_id` int(11) NOT NULL,
  `taxonomy` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `parent` int(11) DEFAULT 0,
  `count` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `term_taxonomy`
--

INSERT INTO `term_taxonomy` (`id`, `term_id`, `taxonomy`, `description`, `parent`, `count`) VALUES
(10, 10, 'product_mitra', '', 0, 0),
(14, 14, 'kategori-produk', 'apa', 0, 0),
(15, 15, 'product', 'Seragam resmi, atribut, dan identitas anggota untuk kegiatan upacara.', 0, 0),
(16, 16, 'product', '', 0, 0);

-- --------------------------------------------------------

--
-- Struktur dari tabel `transactions`
--

CREATE TABLE `transactions` (
  `id` int(10) UNSIGNED NOT NULL,
  `code` varchar(50) NOT NULL,
  `type` varchar(50) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `kwarda_id` int(11) DEFAULT NULL,
  `user_verif_id` int(11) DEFAULT NULL,
  `total` decimal(15,2) NOT NULL DEFAULT 0.00,
  `status` varchar(50) NOT NULL DEFAULT 'unpaid',
  `order_id` int(11) DEFAULT NULL,
  `project_id` int(11) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `paid_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data untuk tabel `transactions`
--

INSERT INTO `transactions` (`id`, `code`, `type`, `user_id`, `kwarda_id`, `user_verif_id`, `total`, `status`, `order_id`, `project_id`, `notes`, `created_at`, `paid_at`) VALUES
(21, 'TRX-827CCA-20251204194203', 'anggota_to_kwarda', 4, 1, NULL, 200000.00, 'unpaid', 17, NULL, 'ORD-97A3AE-20251204193204', '2025-12-04 19:42:03', NULL),
(22, 'TRX-05FD05-20251204194203', 'kwarda_to_kga', NULL, 1, NULL, 890000.00, 'paid', 17, NULL, 'ORD-97A3AE-20251204193204', '2025-12-04 19:42:03', '2026-02-25 14:06:14'),
(23, 'TRX-3EF8D9-20251209201929', 'anggota_to_kwarda', 4, 1, NULL, 400000.00, 'unpaid', 18, NULL, 'ORD-0A32D2-20251209201612', '2025-12-09 20:19:29', NULL),
(24, 'TRX-93EA40-20251209201929', 'kwarda_to_kga', NULL, 1, NULL, 1780000.00, 'paid', 18, NULL, 'ORD-0A32D2-20251209201612', '2025-12-09 20:19:29', '2025-12-09 20:36:46'),
(25, 'TRX-EDF6BF-20251209203321', 'kga_to_mitra', 94, 1, NULL, 1680000.00, 'unpaid', 18, 15, 'BID-74A96A-20251209201929', '2025-12-09 20:33:21', NULL),
(26, 'TRX-374EAD-20260110145203', 'anggota_to_kwarda', 4, 1, NULL, 900000.00, 'unpaid', 19, NULL, 'ORD-9AF1ED-20260110145035', '2026-01-10 14:52:03', NULL),
(27, 'TRX-578CEA-20260110145203', 'kwarda_to_kga', NULL, 1, NULL, 890000.00, 'unpaid', 19, NULL, 'ORD-9AF1ED-20260110145035', '2026-01-10 14:52:03', NULL),
(28, 'TRX-E298A0-20260110151032', 'kga_to_mitra', 94, 1, NULL, 840000.00, 'unpaid', 19, 16, 'BID-38103E-20260110145203', '2026-01-10 15:10:32', NULL),
(29, 'TRX-C09042-20260114131142', 'anggota_to_kwarda', 130, 1, NULL, 900000.00, 'paid', 20, NULL, 'ORD-C4455C-20260114122913', '2026-01-14 13:11:42', NULL),
(30, 'TRX-7D9FD6-20260114131142', 'kwarda_to_kga', NULL, 1, NULL, 890000.00, 'paid', 20, NULL, 'ORD-C4455C-20260114122913', '2026-01-14 13:11:42', NULL),
(31, 'TRX-2778D8-20260120082212', 'umum_to_kga', 138, NULL, NULL, 100000.00, 'paid', 23, NULL, 'ORD-66CAD6-20260120080951', '2026-01-20 08:22:12', '2026-01-20 08:22:15'),
(32, 'TRX-A084B1-20260211093955', 'anggota_to_kwarda', 4, 1, NULL, 3600000.00, 'paid', 25, NULL, NULL, '2026-02-11 09:39:55', '2026-02-11 09:39:55'),
(33, 'TRX-440785-20260211093955', 'kwarda_to_kga', NULL, 1, NULL, 3560000.00, 'unpaid', 25, NULL, 'ORD-739A33-20260211091306', '2026-02-11 09:39:55', NULL),
(34, 'TRX-251994-20260213133255', 'kga_to_mitra', 94, 1, NULL, 840000.00, 'unpaid', 17, 14, 'BID-321175-20251204194203', '2026-02-13 13:32:55', NULL),
(35, 'TRX-2D79AF-20260217163808', 'anggota_to_kwarda', 4, 1, NULL, 5400000.00, 'paid', 28, NULL, NULL, '2026-02-17 16:38:08', '2026-02-17 16:38:08'),
(36, 'TRX-DF2116-20260217163808', 'kwarda_to_kga', NULL, 1, NULL, 5340000.00, 'unpaid', 28, NULL, 'ORD-556F4A-20260217161535', '2026-02-17 16:38:08', NULL),
(37, 'TRX-07CEF1-20260217164412', 'anggota_to_kwarda', 4, 1, NULL, 9000000.00, 'paid', 27, NULL, NULL, '2026-02-17 16:44:12', '2026-02-17 16:44:12'),
(38, 'TRX-F27884-20260217164412', 'kwarda_to_kga', NULL, 1, NULL, 8900000.00, 'unpaid', 27, NULL, 'ORD-CDDAA5-20260217155425', '2026-02-17 16:44:12', NULL),
(39, 'TRX-0AD322-20260225140354', 'kga_to_mitra', 94, 1, NULL, 840000.00, 'unpaid', 19, 17, 'BID-38103E-20260110145203', '2026-02-25 14:03:54', NULL);

-- --------------------------------------------------------

--
-- Struktur dari tabel `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `user_login` varchar(100) DEFAULT NULL,
  `user_pass` varchar(255) DEFAULT NULL,
  `user_email` varchar(200) DEFAULT NULL,
  `user_nicename` varchar(100) DEFAULT NULL,
  `display_name` varchar(150) DEFAULT NULL,
  `user_registered` datetime DEFAULT current_timestamp(),
  `user_status` tinyint(4) DEFAULT 0,
  `role` varchar(100) DEFAULT NULL,
  `kwarda_id` int(11) DEFAULT 0,
  `verified_email` tinyint(4) DEFAULT 0,
  `approved_by` int(11) DEFAULT NULL,
  `approved_at` datetime DEFAULT NULL,
  `last_login` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `users`
--

INSERT INTO `users` (`id`, `user_login`, `user_pass`, `user_email`, `user_nicename`, `display_name`, `user_registered`, `user_status`, `role`, `kwarda_id`, `verified_email`, `approved_by`, `approved_at`, `last_login`) VALUES
(1, 'superadmin', '0192023a7bbd73250516f069df18b500', 'motivasibelajar.web.id@gmail.com', NULL, 'Super Admin', '2025-11-09 16:59:41', 0, 'super_admin', 0, 1, NULL, NULL, NULL),
(2, 'kgademo1762889832', '$2y$10$9a.KZhDVCV8to8QfvV3KXO/NuvcqqKQAoCH0rr11TQZHLadCi2j2i', 'kga.demo@example.com', 'Pak Gogon', 'Pak Gogon', '2025-11-12 02:37:13', 1, 'super_admin', 0, 1, NULL, NULL, '2026-02-26 08:52:11'),
(3, 'kwardademo1762892921', '$2y$10$dnggjy1JfeKhYRAlLwYZguyaos.byDIHq6QZzLSn1a4s385UkeKdS', 'kwarda.demo@example.com', 'Administrator Kwarda Demo', 'Administrator Kwarda Demo', '2025-11-12 03:28:41', 1, 'super_admin', 2, 1, NULL, NULL, NULL),
(4, 'anggota11762984983', '$2y$10$W/ZDeYyOQxbE0j1tfAq3gOuWuFWFoFFnHVAPw6paIvdXAwDfZ3jRC', 'anggota1@example.com', 'Bogang', 'Bogang', '2025-11-13 05:03:03', 1, 'anggota', 1, 1, NULL, NULL, '2026-02-25 15:01:49'),
(5, 'anggota21762984985', '$2y$10$NBqUt21oJTTYIk46k4irEOjff1SXGyV6HCqWLQ/sxd0yGhrRVDaEG', 'anggota2@example.com', 'Anggota Dua', 'Anggota Dua', '2025-11-13 05:03:05', 1, 'anggota', 1, 1, NULL, NULL, NULL),
(6, 'anggota31762984986', '$2y$10$ondTqXDvg9t3Nu8EhcG7..gyD3V8OR5doEWlB6hkm71JBQ/m7SNzK', 'anggota3@example.com', 'Anggota Tiga', 'Anggota Tiga', '2025-11-13 05:03:06', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(7, 'anggota41762984987', '$2y$10$iowyq5d1.vzmnAlfN1t5zOnMzWf4FOKpJdY7VOGPj/QhSKxycGxT.', 'anggota4@example.com', 'Anggota Empat', 'Anggota Empat', '2025-11-13 05:03:07', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(8, 'anggota51762984988', '$2y$10$liSykoKriZrQu8V0ZZ8ZJuFSENWnwZo6MICW7HPpLSc/9MHnjdq1C', 'anggota5@example.com', 'Anggota Lima', 'Anggota Lima', '2025-11-13 05:03:08', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(9, 'anggota61762984989', '$2y$10$RFIu0hNbAbnzVsPJErS8VuFU/LhY3w6/A1k9JBOM1yf2m6/2GOR5K', 'anggota6@example.com', 'Anggota Enam', 'Anggota Enam', '2025-11-13 05:03:09', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(10, 'anggota71762984990', '$2y$10$U56ZmG5.zPC3G8O7J54Hc.OKtePS2/EKzHTCtrwzd1oJGYq0IIK2O', 'anggota7@example.com', 'Anggota Tujuh', 'Anggota Tujuh', '2025-11-13 05:03:10', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(11, 'anggota81762984991', '$2y$10$6cyWMMQ3r3NT05o3.pnvzOSc.xXY.X6Al/ZLDD1rEpZ0hMMXTyDIi', 'anggota8@example.com', 'Anggota Delapan', 'Anggota Delapan', '2025-11-13 05:03:11', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(12, 'anggota91762984992', '$2y$10$pli.7ZZZgopgvEdxMGV2buqg2IJpVYOq3bSiWafETNIfM6he2362O', 'anggota9@example.com', 'Anggota Sembilan', 'Anggota Sembilan', '2025-11-13 05:03:12', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(13, 'anggota101762984993', '$2y$10$DnxUhDfQQQ1zzK6u.IODHOFAHH53CNuN6stiXIpDDlRc7MVEOc8Ku', 'anggota10@example.com', 'Anggota Sepuluh', 'Anggota Sepuluh', '2025-11-13 05:03:13', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(14, 'anggota111762984994', '$2y$10$VeyEo.f9q8G2/uoBqXT6b.jWeHVR7LYY0pefnoWQkTqqkT/DVuH8m', 'anggota11@example.com', 'Anggota Sebelas', 'Anggota Sebelas', '2025-11-13 05:03:14', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(15, 'anggota121762984995', '$2y$10$MFe.JRpqlD.eA2AZ0wctZ.6MWSa89SVgRjSs7bkxOmv/Go6dm2BAC', 'anggota12@example.com', 'Anggota Dua Belas', 'Anggota Dua Belas', '2025-11-13 05:03:15', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(16, 'anggota131762984996', '$2y$10$oS9psAmFc2AQqBnrzhaH/e8S5USux3wAxilkBW0PTVPG6SJHgnCUG', 'anggota13@example.com', 'Anggota Tiga Belas', 'Anggota Tiga Belas', '2025-11-13 05:03:16', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(17, 'anggota141762984997', '$2y$10$h7EIEMxpnaf4ZyiVvCegJO29CQa4DdrAWEMF7z6qJAUFT6xR2WKx.', 'anggota14@example.com', 'Anggota Empat Belas', 'Anggota Empat Belas', '2025-11-13 05:03:17', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(18, 'anggota151762984998', '$2y$10$DXqthZAhuRd9INfFlQl6Due7RxA.gOni3bN6gVxRtn58x1Xz9Qzcm', 'anggota15@example.com', 'Anggota Lima Belas', 'Anggota Lima Belas', '2025-11-13 05:03:18', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(19, 'anggota161762984999', '$2y$10$ceb4UP6Dgp67yfVuLE0VRerzKwc14V0adbe/acffiOsvvxNmzLL76', 'anggota16@example.com', 'Anggota Enam Belas', 'Anggota Enam Belas', '2025-11-13 05:03:19', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(20, 'anggota171762985000', '$2y$10$hUrrYlDMeCj5km77gcel1OX.u8FvNghv/9kes3MNmdqzNGIF5oPrG', 'anggota17@example.com', 'Anggota Tujuh Belas', 'Anggota Tujuh Belas', '2025-11-13 05:03:20', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(21, 'anggota181762985001', '$2y$10$xpzr5KScOG2uY1L5zv5J6.nlZglt3cfvqnxGm1Mu6g9NvOzMyf65q', 'anggota18@example.com', 'Anggota Delapan Belas', 'Anggota Delapan Belas', '2025-11-13 05:03:21', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(22, 'anggota191762985002', '$2y$10$TvgeJxg8STlBf5aWKe1Ll.1.HWOMZqQRV5fQVJid44H370YNGan/i', 'anggota19@example.com', 'Anggota Sembilan Belas', 'Anggota Sembilan Belas', '2025-11-13 05:03:22', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(23, 'anggota201762985003', '$2y$10$uLNyuFdWSg8E6iMm3wMHFezda7YLbFaWkPkeYAk6zXysfKzLv2Vf6', 'anggota20@example.com', 'Anggota Dua Puluh', 'Anggota Dua Puluh', '2025-11-13 05:03:23', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(24, 'anggota211762985004', '$2y$10$/dkVbFJi.c2ekE1JR5WEyuq3YBZylsfpAGcygmeW9WcICSEXtkMAS', 'anggota21@example.com', 'Anggota Dua Puluh Satu', 'Anggota Dua Puluh Satu', '2025-11-13 05:03:24', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(25, 'anggota221762985005', '$2y$10$e0ob5fiJqXx8EwHOfzdA6OXKGqSoesKtSWgeRXsa5J4ZTi2qdHitm', 'anggota22@example.com', 'Anggota Dua Puluh Dua', 'Anggota Dua Puluh Dua', '2025-11-13 05:03:25', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(26, 'anggota231762985006', '$2y$10$RMhsnraL05drWHOWC2.VSu/JFNMULxtFM1C0C9.GlX63ltAwLoajW', 'anggota23@example.com', 'Anggota Dua Puluh Tiga', 'Anggota Dua Puluh Tiga', '2025-11-13 05:03:26', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(27, 'anggota241762985007', '$2y$10$cHCjSoCI/X/trt3xFbXNKuE/80zK4ysLHoFj.ce3L.s1c0xq28Vf.', 'anggota24@example.com', 'Anggota Dua Puluh Empat', 'Anggota Dua Puluh Empat', '2025-11-13 05:03:27', 0, 'anggota', 1, 0, NULL, NULL, NULL),
(28, 'anggota251762985008', '$2y$10$mzILiCWj1Z7KzynTGXuLquR6YvrxRRyNTc.oFl.vhx0NpAzl2ZH2y', 'anggota25@example.com', 'Anggota Dua Puluh Lima', 'Anggota Dua Puluh Lima', '2025-11-13 05:03:28', 1, 'anggota', 1, 0, NULL, NULL, NULL),
(29, 'anggota261762985009', '$2y$10$6yOq7atSmogaET90c8m8gupgzIVinOVC1Nr4rgsGeQGxjmKqsieOK', 'anggota26@example.com', 'Anggota Dua Puluh Enam', 'Anggota Dua Puluh Enam', '2025-11-13 05:03:29', 1, 'anggota', 1, 0, NULL, NULL, NULL),
(30, 'anggota271762985010', '$2y$10$2A.LmSLX9sX1lVSn0gnvKOtdsq8gQnebWGI4SztSb6kNyPJbdXcXq', 'anggota27@example.com', 'Anggota Dua Puluh Tujuh', 'Anggota Dua Puluh Tujuh', '2025-11-13 05:03:30', 1, 'anggota', 1, 0, NULL, NULL, NULL),
(31, 'anggota281762985011', '$2y$10$sL5V4BHx3bErjK7ZnLcG7exHTGVSVXlIshNuoMKCZpVYH.N.PGq6u', 'anggota28@example.com', 'Anggota Dua Puluh Delapan', 'Anggota Dua Puluh Delapan', '2025-11-13 05:03:31', 1, 'anggota', 1, 0, NULL, NULL, NULL),
(32, 'anggota291762985012', '$2y$10$fHYgI.MESCVhT/aD78QQBujEk/st8nBbnY5b8tQ/j.cEgLZjgdLuW', 'anggota29@example.com', 'Anggota Dua Puluh Sembilan', 'Anggota Dua Puluh Sembilan', '2025-11-13 05:03:32', 1, 'anggota', 1, 0, NULL, NULL, NULL),
(33, 'anggota301762985013', '$2y$10$sOYEzpje9Cu15IvXEJqHduKwKSn77e0QY8F5wofR9hnbzDrDxCnqq', 'anggota30@example.com', 'Anggota Tiga Puluh', 'Anggota Tiga Puluh', '2025-11-13 05:03:33', 1, 'anggota', 1, 0, NULL, NULL, NULL),
(34, 'adminkga11762985014', '$2y$10$R4lPX.MeN0hHJBSJ/AkQi.TEwCmpyGhHANUeFca0DAn.mISqrnnmW', 'admin.kga1@example.com', 'Admin KGA Satu', 'Admin KGA Satu', '2025-11-13 05:03:34', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(35, 'adminkga21762985014', '$2y$10$1mLMVxdTEax.0aEWn8uCOe4wuC0hE3h3ZanXk5UryiPQWYbWiOZHK', 'admin.kga2@example.com', 'Admin KGA Dua', 'Admin KGA Dua', '2025-11-13 05:03:34', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(36, 'adminkga31762985015', '$2y$10$kyto8tFBjPNOSZxWUPIZQ.0iZIb6.5rSmAncYrnJKtyQUPfMbLlha', 'admin.kga3@example.com', 'Admin KGA Tiga', 'Admin KGA Tiga', '2025-11-13 05:03:35', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(37, 'adminkga41762985016', '$2y$10$7iW9XugrbhSyFWu0IRyp/e38Mtuhvi1XffPkOW1Mbz0IYlWFZ9F2e', 'admin.kga4@example.com', 'Admin KGA Empat', 'Admin KGA Empat', '2025-11-13 05:03:36', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(38, 'adminkga51762985016', '$2y$10$YQRolnbWiQfq17nmOBa8peRcD0eH6LcN9.nBBuwieU.o8QVuLyrKW', 'admin.kga5@example.com', 'Admin KGA Lima', 'Admin KGA Lima', '2025-11-13 05:03:36', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(39, 'adminkga61762985017', '$2y$10$V.7J7XGfcB.6IdVLnLsWhO.rxwD1gSbVwxw59kbgAr7jdY2Qflx4m', 'admin.kga6@example.com', 'Admin KGA Enam', 'Admin KGA Enam', '2025-11-13 05:03:37', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(40, 'adminkga71762985018', '$2y$10$4JNhfCuo7P7ZYhzCTeKVjePAD2v5NcimKOmPsgDfij7wdvviEk/MG', 'admin.kga7@example.com', 'Admin KGA Tujuh', 'Admin KGA Tujuh', '2025-11-13 05:03:38', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(41, 'adminkga81762985018', '$2y$10$JtEScUGE4pLqVJfqaUFBIu7177bQh5HyiuPbuujo6P03G7q5X80RK', 'admin.kga8@example.com', 'Admin KGA Delapan', 'Admin KGA Delapan', '2025-11-13 05:03:38', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(42, 'adminkga91762985019', '$2y$10$DcCfkOgidbQCVgrhQNSAtOIgoS.px8vPxjEDCn8/DpgG.st5nonci', 'admin.kga9@example.com', 'Admin KGA Sembilan', 'Admin KGA Sembilan', '2025-11-13 05:03:39', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(43, 'adminkga101762985020', '$2y$10$f.7ywdoCcik0gOlTeu7zvuAQSwzc0hFhlsH3dvnebm2h56H8CzCo.', 'admin.kga10@example.com', 'Admin KGA Sepuluh', 'Admin KGA Sepuluh', '2025-11-13 05:03:40', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(44, 'adminkga111762985020', '$2y$10$JmNkyQ.XU6CxQRvz9E4CtuIEiv4rH0KoJR3CyC6OpmoeBHlpR2gxW', 'admin.kga11@example.com', 'Admin KGA Sebelas', 'Admin KGA Sebelas', '2025-11-13 05:03:41', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(45, 'adminkga121762985021', '$2y$10$rM19.CuyjEPzeH4Bue/xoeIhIn23niForDSnSyIDLwBk306HQogVa', 'admin.kga12@example.com', 'Admin KGA Dua Belas', 'Admin KGA Dua Belas', '2025-11-13 05:03:41', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(46, 'adminkga131762985022', '$2y$10$o6WkpeBt3vqFawKedNTsSu08V2tZqsr4hqnfmKmFJz6AN2UbhR1pK', 'admin.kga13@example.com', 'Admin KGA Tiga Belas', 'Admin KGA Tiga Belas', '2025-11-13 05:03:42', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(47, 'adminkga141762985023', '$2y$10$LKFpd30JvByDBgw8lJMJRuRw/VI09kRlF.8.r4BoMdcUdAnRHcPFm', 'admin.kga14@example.com', 'Admin KGA Empat Belas', 'Admin KGA Empat Belas', '2025-11-13 05:03:43', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(48, 'adminkga151762985024', '$2y$10$tSpvOkOlLpMEsLqWhconKOC1d.ZN.HctwFOPhTBC2hrO1c2WlXUt2', 'admin.kga15@example.com', 'Admin KGA Lima Belas', 'Admin KGA Lima Belas', '2025-11-13 05:03:44', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(49, 'adminkga161762985025', '$2y$10$c.KBho6JpIB/8YK.lPun7.ZKLZWDSJQpbviMoA7.brvzFVhcrLXaG', 'admin.kga16@example.com', 'Admin KGA Enam Belas', 'Admin KGA Enam Belas', '2025-11-13 05:03:45', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(50, 'adminkga171762985025', '$2y$10$jeYNrLgo/5ZgyzC8pN8M9.gaKQcQxrBz7bV3N8Gu2suptx/DAzjdq', 'admin.kga17@example.com', 'Admin KGA Tujuh Belas', 'Admin KGA Tujuh Belas', '2025-11-13 05:03:45', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(51, 'adminkga181762985026', '$2y$10$7zJ3hW9Z62/vHrn4OIXWFuhE0GOvtgVjaKPtYK6eEEMrYPeYXwQjq', 'admin.kga18@example.com', 'Admin KGA Delapan Belas', 'Admin KGA Delapan Belas', '2025-11-13 05:03:46', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(52, 'adminkga191762985027', '$2y$10$ItOe3R79y3s3D/Ak4khTsOBKg3T5YOYLQBkqK.WrO/LqNLkwi/d.e', 'admin.kga19@example.com', 'Admin KGA Sembilan Belas', 'Admin KGA Sembilan Belas', '2025-11-13 05:03:47', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(53, 'adminkga201762985027', '$2y$10$lULEGCopelT8..MVf3G8A.LK.IU7VZkW9kITP/z04NcgZPPvlIpJy', 'admin.kga20@example.com', 'Admin KGA Dua Puluh', 'Admin KGA Dua Puluh', '2025-11-13 05:03:47', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(54, 'adminkga211762985028', '$2y$10$D.zcdB3D5uz.OB2iIVr85ODFHatBDv1988KcD0QjTZytzSqdfGZbC', 'admin.kga21@example.com', 'Admin KGA Dua Puluh Satu', 'Admin KGA Dua Puluh Satu', '2025-11-13 05:03:48', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(55, 'adminkga221762985028', '$2y$10$fAm1FEzymCrWdLwz1Fc0VeYp0/jPWl6fh9DR2nM25bhqvYQ.D/3Om', 'admin.kga22@example.com', 'Admin KGA Dua Puluh Dua', 'Admin KGA Dua Puluh Dua', '2025-11-13 05:03:48', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(56, 'adminkga231762985029', '$2y$10$Z2feV6CtAt63m1ITELI8q.3tt40bvpfEgDEaDk.8ULLSfsq5Xl0te', 'admin.kga23@example.com', 'Admin KGA Dua Puluh Tiga', 'Admin KGA Dua Puluh Tiga', '2025-11-13 05:03:49', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(57, 'adminkga241762985030', '$2y$10$SOhZyQUWpEmoDVSNnDblPuw4M7b1jFGT65kFXsC3.pH5ixxl5onIi', 'admin.kga24@example.com', 'Admin KGA Dua Puluh Empat', 'Admin KGA Dua Puluh Empat', '2025-11-13 05:03:50', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(58, 'adminkga251762985030', '$2y$10$nGx9SoVaCH3lFq710cWmO.6/yazc2Rw2b1eBCTklcRSgaIxkvZZbe', 'admin.kga25@example.com', 'Admin KGA Dua Puluh Lima', 'Admin KGA Dua Puluh Lima', '2025-11-13 05:03:50', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(59, 'adminkga261762985031', '$2y$10$lMaBRY9sASGxcYgVZ4e4wuhGocPDpEYle3THtCKLa.T0Fx3MevhNG', 'admin.kga26@example.com', 'Admin KGA Dua Puluh Enam', 'Admin KGA Dua Puluh Enam', '2025-11-13 05:03:51', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(60, 'adminkga271762985032', '$2y$10$g4GeEbFF8SNTMtv3x1g.VeBCf4uJW68Mak3qFvaSHXCD.7YlMIsJC', 'admin.kga27@example.com', 'Admin KGA Dua Puluh Tujuh', 'Admin KGA Dua Puluh Tujuh', '2025-11-13 05:03:52', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(61, 'adminkga281762985032', '$2y$10$.4gkzrhtuHj88aF8Q8GSc.duoXsLClKfndpvFfQ71v2KqiwsX89Sq', 'admin.kga28@example.com', 'Admin KGA Dua Puluh Delapan', 'Admin KGA Dua Puluh Delapan', '2025-11-13 05:03:52', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(62, 'adminkga291762985033', '$2y$10$nHo1QsadI7LMHaDVUtfRJ.N2ZMBotJyEAxg9V9jarSxIHFAWJowG6', 'admin.kga29@example.com', 'Admin KGA Dua Puluh Sembilan', 'Admin KGA Dua Puluh Sembilan', '2025-11-13 05:03:53', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(63, 'adminkga301762985033', '$2y$10$RO6KmgBlm8EIF8l1Wa0LPOashNPNNxHOd2FH87vl4vTJXm2gVonYe', 'admin.kga30@example.com', 'Admin KGA Tiga Puluh', 'Admin KGA Tiga Puluh', '2025-11-13 05:03:54', 0, 'admin_kga', 0, 0, NULL, NULL, NULL),
(64, 'adminkwarda11762985034', '$2y$10$axPyH5ubI7lIi0LPsdX.zu7MaGCg.ordP1q8dQHwbgGssNGsf3OYm', 'admin.kwarda1@example.com', 'Admin Kwarda Satu', 'Admin Kwarda Satu', '2025-11-13 05:03:54', 1, 'admin_kwarda', 1, 1, NULL, NULL, '2026-02-26 08:49:42'),
(65, 'adminkwarda21762985035', '$2y$10$mzOf/CJHkRQRegy/nnes2.4ly66TAKZJ/koXEFpXIePJHw6bZmvDK', 'admin.kwarda2@example.com', 'Admin Kwarda Dua', 'Admin Kwarda Dua', '2025-11-13 05:03:55', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(66, 'adminkwarda31762985036', '$2y$10$yqOU0aMZmpi34BPQO1GpKOPxa77/.68KW.UabUjzgUQ6iGhFctUgS', 'admin.kwarda3@example.com', 'Admin Kwarda Tiga', 'Admin Kwarda Tiga', '2025-11-13 05:03:56', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(67, 'adminkwarda41762985037', '$2y$10$oZM8rdeGF1isrfQITcvUWeQMtA8bJM9thHrGmYC2CGp910ZzT2S82', 'admin.kwarda4@example.com', 'Admin Kwarda Empat', 'Admin Kwarda Empat', '2025-11-13 05:03:57', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(68, 'adminkwarda51762985037', '$2y$10$itAGwxIEI0GFZA4SWpDkaO5Ast2YEuNcH9qPtgvVQftDDv5Ihbb2K', 'admin.kwarda5@example.com', 'Admin Kwarda Lima', 'Admin Kwarda Lima', '2025-11-13 05:03:57', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(69, 'adminkwarda61762985038', '$2y$10$3xdQnP716/OsMVg.WnJ4se7Coh.O/QgqecxvzAAX/eY39K9n1glju', 'admin.kwarda6@example.com', 'Admin Kwarda Enam', 'Admin Kwarda Enam', '2025-11-13 05:03:58', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(70, 'adminkwarda71762985039', '$2y$10$ZdcSVUYYMgf0LqyhDsZ4AelPUkTMsZX36RztZDuNiZEIlg4Orlilq', 'admin.kwarda7@example.com', 'Admin Kwarda Tujuh', 'Admin Kwarda Tujuh', '2025-11-13 05:03:59', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(71, 'adminkwarda81762985040', '$2y$10$kgqnItL5vcnUy/HAc4KVEeDshOnyfmNZz2h/UpLhAZvXiJ3Ny3lHG', 'admin.kwarda8@example.com', 'Admin Kwarda Delapan', 'Admin Kwarda Delapan', '2025-11-13 05:04:00', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(72, 'adminkwarda91762985041', '$2y$10$78l/GljgwyMwu5MNxnwsE./E9.MuEdA5GqI/RRpV.1fb3VLNkXn/S', 'admin.kwarda9@example.com', 'Admin Kwarda Sembilan', 'Admin Kwarda Sembilan', '2025-11-13 05:04:01', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(73, 'adminkwarda101762985042', '$2y$10$66ckD0puwvbQtKe1OoHMw.2I0k3o5I9lniuocpilk9dX/hP6gCM02', 'admin.kwarda10@example.com', 'Admin Kwarda Sepuluh', 'Admin Kwarda Sepuluh', '2025-11-13 05:04:02', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(74, 'adminkwarda111762985043', '$2y$10$eoWbgJ4s8k6SRID9Y9gKPedsgxFKwF/LnKixMdID/eyqn1g.VHN/K', 'admin.kwarda11@example.com', 'Admin Kwarda Sebelas', 'Admin Kwarda Sebelas', '2025-11-13 05:04:03', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(75, 'adminkwarda121762985043', '$2y$10$zAnqKATvK66kTwUcsDo0n.13Nt9TI3haMMroFYOMtYtMBhi55Stli', 'admin.kwarda12@example.com', 'Admin Kwarda Dua Belas', 'Admin Kwarda Dua Belas', '2025-11-13 05:04:04', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(76, 'adminkwarda131762985044', '$2y$10$rh2OxcUE3RSDXorCO7deaOkELTuQ0goAuohmZCcP4dmlUgDERpJDa', 'admin.kwarda13@example.com', 'Admin Kwarda Tiga Belas', 'Admin Kwarda Tiga Belas', '2025-11-13 05:04:04', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(77, 'adminkwarda141762985045', '$2y$10$2qP4hoTkyoxtRb/C0vAEuOXMVr44hRspDdH3EXdnS.D1krhxmBNoO', 'admin.kwarda14@example.com', 'Admin Kwarda Empat Belas', 'Admin Kwarda Empat Belas', '2025-11-13 05:04:05', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(78, 'adminkwarda151762985046', '$2y$10$LYE99A2aO5debhojqk2qvONJD9uMCpl974LVQAdiv6ie/u/cyemkO', 'admin.kwarda15@example.com', 'Admin Kwarda Lima Belas', 'Admin Kwarda Lima Belas', '2025-11-13 05:04:06', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(79, 'adminkwarda161762985047', '$2y$10$1ZqWjsveyEqFSZKGWO7.b.66ygTW66ovMELfia0jmJdpiAVIon7GG', 'admin.kwarda16@example.com', 'Admin Kwarda Enam Belas', 'Admin Kwarda Enam Belas', '2025-11-13 05:04:07', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(80, 'adminkwarda171762985047', '$2y$10$/FSZOdwniclAeNO/SYhl9e6pdMqRwB99c7Fbd7tu3wl2ACzivK4qe', 'admin.kwarda17@example.com', 'Admin Kwarda Tujuh Belas', 'Admin Kwarda Tujuh Belas', '2025-11-13 05:04:08', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(81, 'adminkwarda181762985048', '$2y$10$lqTLA8S64GH70Tu4IQaWyuzS6y05cwAfC4e2BSST1V2dG/veHedsK', 'admin.kwarda18@example.com', 'Admin Kwarda Delapan Belas', 'Admin Kwarda Delapan Belas', '2025-11-13 05:04:08', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(82, 'adminkwarda191762985049', '$2y$10$Wb20z.tsa5/bCGkI4/792.NlOmTk9ZwqmRsjS3QMHKiNFNV0rkX.O', 'admin.kwarda19@example.com', 'Admin Kwarda Sembilan Belas', 'Admin Kwarda Sembilan Belas', '2025-11-13 05:04:09', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(83, 'adminkwarda201762985050', '$2y$10$HTVUVwsxO/uP.cVhTqmolO46iP4Sc0sz7KHP1kWep8q4Mb1YJbJpK', 'admin.kwarda20@example.com', 'Admin Kwarda Dua Puluh', 'Admin Kwarda Dua Puluh', '2025-11-13 05:04:10', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(84, 'adminkwarda211762985051', '$2y$10$i2fbzWvtfhkj4u1reLK5y.qN3eJpoaFCEikg6gqmriqPKcIglOdzq', 'admin.kwarda21@example.com', 'Admin Kwarda Dua Puluh Satu', 'Admin Kwarda Dua Puluh Satu', '2025-11-13 05:04:11', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(85, 'adminkwarda221762985051', '$2y$10$fd6BJN3ebaVHDc71i.CG/OBwQ73P.jCSXjCgJyeRinElZCxc.Y0Fa', 'admin.kwarda22@example.com', 'Admin Kwarda Dua Puluh Dua', 'Admin Kwarda Dua Puluh Dua', '2025-11-13 05:04:11', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(86, 'adminkwarda231762985052', '$2y$10$qBH0eXE.Ok6dHAgfDjoRp.ifOiF4nHo4eU7jrARj/oa3hemIymzku', 'admin.kwarda23@example.com', 'Admin Kwarda Dua Puluh Tiga', 'Admin Kwarda Dua Puluh Tiga', '2025-11-13 05:04:12', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(87, 'adminkwarda241762985053', '$2y$10$XxPLu7tyDsInKINGc4Ku2OkUgsf4L1XkHZbbYer1hoomXmltaXwP2', 'admin.kwarda24@example.com', 'Admin Kwarda Dua Puluh Empat', 'Admin Kwarda Dua Puluh Empat', '2025-11-13 05:04:13', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(88, 'adminkwarda251762985054', '$2y$10$L5vQZ7BFdCe/qlDDJe6OLexZD/S2Ttr//X5pwggzE61WaV6uYiGV6', 'admin.kwarda25@example.com', 'Admin Kwarda Dua Puluh Lima', 'Admin Kwarda Dua Puluh Lima', '2025-11-13 05:04:14', 0, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(89, 'adminkwarda261762985054', '$2y$10$bgQv9Ybd0lO.hw/xhG90vO18pI2jbecvpE87UFf0j03hDVedomcJm', 'admin.kwarda26@example.com', 'Admin Kwarda Dua Puluh Enam', 'Admin Kwarda Dua Puluh Enam', '2025-11-13 05:04:15', 1, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(90, 'adminkwarda271762985055', '$2y$10$/yza8nPxgmlr/PKXNbEgX.7TSd3qdlOysqu7kgXVliQCCpipB.MwW', 'admin.kwarda27@example.com', 'Admin Kwarda Dua Puluh Tujuh', 'Admin Kwarda Dua Puluh Tujuh', '2025-11-13 05:04:15', 2, 'admin_kwarda', 1, 0, NULL, NULL, NULL),
(91, 'adminkwarda281762985056', '$2y$10$24hNVzEO70qa2lsMczA0TO5PHq7sWAY0mkDOwYU771kI6BTDrf2Ce', 'admin.kwarda28@example.com', 'Admin Kwarda Dua Puluh Delapan', 'Admin Kwarda Dua Puluh Delapan', '2025-11-13 05:04:16', 0, 'admin_kwarda', 1, 0, NULL, NULL, '2025-11-13 10:54:11'),
(92, 'adminkwarda291762985057', '$2y$10$NuNxxPy7tMJtmJp3VTwAV.O6oVNGRztIxJa8RvJ0BhV.0Eakv2d0O', 'admin.kwarda29@example.com', 'Admin Kwarda Dua Puluh Sembilan', 'Admin Kwarda Dua Puluh Sembilan', '2025-11-13 05:04:17', 1, 'admin_kwarda', 1, 0, NULL, NULL, '2025-12-04 17:04:11'),
(93, 'adminkwarda301762985058', '$2y$10$cDfukC/6FJdaYAtPdWmd4OnNeJXGNqkvr6X8kLqUUXYS/t1ldILdu', 'admin.kwarda30@example.com', 'Admin Kwarda Tiga Puluh', 'Admin Kwarda Tiga Puluh', '2025-11-13 05:04:18', 1, 'admin_kwarda', 2, 1, NULL, NULL, '2025-11-17 15:14:46'),
(94, 'pic11762985059', '$2y$10$Fzr0NuaHxrOXre4DTYZT/OLxBHQ5VLCpVPruGZ3lplE.ooDKGSeli', 'pic1@saka.id', 'PT Saka Satu', 'PT Saka Satu', '2025-11-13 05:04:19', 1, 'mitra', 0, 1, NULL, NULL, '2026-02-26 08:40:41'),
(95, 'pic21762985060', '$2y$10$GP/F7/hRs9FX2W59TS/iIe2y7IrXVe9r75SgI9nTA6zqwnA2iCpq.', 'pic2@saka.id', 'PT Saka Dua', 'PT Saka Dua', '2025-11-13 05:04:20', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(96, 'pic31762985061', '$2y$10$Oy12RoDxIS.N5OJlDKdFj.iyWjiypzWSCzTQFE4q6.zDW2zAR//DS', 'pic3@saka.id', 'PT Saka Tiga', 'PT Saka Tiga', '2025-11-13 05:04:21', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(97, 'pic41762985062', '$2y$10$8vYXptDAHGIHsFYrhFKXz.sVCoT5jvRXfoAyzubE.Rlq4976vL9lG', 'pic4@saka.id', 'PT Saka Empat', 'PT Saka Empat', '2025-11-13 05:04:22', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(98, 'pic51762985063', '$2y$10$dVDLqgrWpBD5WHNSNg45su11whJ4tBoviY79/7.Dd3BdMgSa6xKk6', 'pic5@saka.id', 'PT Saka Lima', 'PT Saka Lima', '2025-11-13 05:04:23', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(99, 'pic61762985065', '$2y$10$hC2lWE1waTXPPPCmYPUXV.wj8MRUV3025LrcjA1EZUaN2EDLyU0fi', 'pic6@saka.id', 'PT Saka Enam', 'PT Saka Enam', '2025-11-13 05:04:25', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(100, 'pic71762985066', '$2y$10$4BteKrMNI2.S0CVDNSscuuL5BK8nxbq8ZxLpbuCbWFVQRtO7QxkZC', 'pic7@saka.id', 'PT Saka Tujuh', 'PT Saka Tujuh', '2025-11-13 05:04:26', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(101, 'pic81762985067', '$2y$10$3.50ZHdaiZxR7Y8x2axgRum8bA4P9.gDkNacLMtR6idKWniPftDFK', 'pic8@saka.id', 'PT Saka Delapan', 'PT Saka Delapan', '2025-11-13 05:04:27', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(102, 'pic91762985069', '$2y$10$RM1MCG3n6MoD2Z6DJdRuu.xqDEIwjlY8eSu/BM/OmqQ.eWH.NZ2pq', 'pic9@saka.id', 'PT Saka Sembilan', 'PT Saka Sembilan', '2025-11-13 05:04:29', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(103, 'pic101762985070', '$2y$10$VejFu8PppA4DAvVzP.LNC.czXkga8Fyk5WLT5w16uar.d3JdI4xDC', 'pic10@saka.id', 'PT Saka Sepuluh', 'PT Saka Sepuluh', '2025-11-13 05:04:30', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(104, 'pic111762985071', '$2y$10$9J9vAqAe4iAeAYIiyoSd3ObiYwaTN11mNN7jNDtQ1Zkoik5VBNQDO', 'pic11@saka.id', 'PT Saka Sebelas', 'PT Saka Sebelas', '2025-11-13 05:04:31', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(105, 'pic121762985072', '$2y$10$T2K8FMwkbLILP81leky.LOuNIjfWia9/0QEQktSTKxVgJ8P51dtvK', 'pic12@saka.id', 'PT Saka Dua Belas', 'PT Saka Dua Belas', '2025-11-13 05:04:32', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(106, 'pic131762985074', '$2y$10$U54pneSAVNie/GcmxGV97.shnL2m4Zif4f25loFjxQ3tt.5Bmde4S', 'pic13@saka.id', 'PT Saka Tiga Belas', 'PT Saka Tiga Belas', '2025-11-13 05:04:34', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(107, 'pic141762985075', '$2y$10$oTLWKN/P0Bx3vg6m20rZ1etyaJoso02gDAo3ZbDpAhmYsuzjoPczu', 'pic14@saka.id', 'PT Saka Empat Belas', 'PT Saka Empat Belas', '2025-11-13 05:04:35', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(108, 'pic151762985076', '$2y$10$aOopWaW2QbonIth1D.KYX.bXTDyGyujAue7mxQAm3NNyFKphM.MeS', 'pic15@saka.id', 'PT Saka Lima Belas', 'PT Saka Lima Belas', '2025-11-13 05:04:36', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(109, 'pic161762985078', '$2y$10$ZmHqPky24HRu5cYVfRsLdeJPImxpswo2igH6bToone//WSOu3WPF6', 'pic16@saka.id', 'PT Saka Enam Belas', 'PT Saka Enam Belas', '2025-11-13 05:04:38', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(110, 'pic171762985079', '$2y$10$ltC/D.iRq465K4/sl.tFjeyf0y2xXzsfOqF7R1dPU3BIByebyv64W', 'pic17@saka.id', 'PT Saka Tujuh Belas', 'PT Saka Tujuh Belas', '2025-11-13 05:04:39', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(111, 'pic181762985080', '$2y$10$4t/dReG8aq7Pul66G2jYs.jaG3cqd51XAyYk0OsMHILr0f3/pRN1.', 'pic18@saka.id', 'PT Saka Delapan Belas', 'PT Saka Delapan Belas', '2025-11-13 05:04:40', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(112, 'pic191762985081', '$2y$10$XIUIxtUYCzaqpevCW5I2k.3MaATp4XLOe3UA6a3nta0xkMATcV6hm', 'pic19@saka.id', 'PT Saka Sembilan Belas', 'PT Saka Sembilan Belas', '2025-11-13 05:04:41', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(113, 'pic201762985083', '$2y$10$/6fLsQkxR0dc/v0hT/bjEeX8u1go3aEi/b2rNYm3fRiD6T7ku3UE2', 'pic20@saka.id', 'PT Saka Dua Puluh', 'PT Saka Dua Puluh', '2025-11-13 05:04:43', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(114, 'pic211762985084', '$2y$10$YkmxgS.N6RefmEXumk6sruI1ix6z.VjECpTfM6MZ4qCRN4fD6p1By', 'pic21@saka.id', 'PT Saka Dua Puluh Satu', 'PT Saka Dua Puluh Satu', '2025-11-13 05:04:45', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(115, 'pic221762985086', '$2y$10$/7V1UYIBCAsORQedoQe1H.z1LMHhcxVV8tlIRclm0S.uNYifzva2i', 'pic22@saka.id', 'PT Saka Dua Puluh Dua', 'PT Saka Dua Puluh Dua', '2025-11-13 05:04:46', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(116, 'pic231762985087', '$2y$10$kruGhj.iYSTQlAuFSKLIgemlNe.ulrjLMr94mSeeiJ7FLKvYSebMq', 'pic23@saka.id', 'PT Saka Dua Puluh Tiga', 'PT Saka Dua Puluh Tiga', '2025-11-13 05:04:47', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(117, 'pic241762985088', '$2y$10$MzjXpFV2rPbl6w9AYE23denZVtkcbh0n.EZvYytNSIML8mmnYvoCy', 'pic24@saka.id', 'PT Saka Dua Puluh Empat', 'PT Saka Dua Puluh Empat', '2025-11-13 05:04:48', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(118, 'pic251762985090', '$2y$10$Y5c6Nd6uwfStoM2Qsmzwgel5l1ufnFztnwbBkD8rZfi6h7K7MkwAW', 'pic25@saka.id', 'PT Saka Dua Puluh Lima', 'PT Saka Dua Puluh Lima', '2025-11-13 05:04:50', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(119, 'pic261762985091', '$2y$10$u6nRQu9dpi/HIAO7uWXoZ.25/kNb24eP6m1e2FxTUQkc2rYhR1Vem', 'pic26@saka.id', 'PT Saka Dua Puluh Enam', 'PT Saka Dua Puluh Enam', '2025-11-13 05:04:51', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(120, 'pic271762985092', '$2y$10$EQ7qOyT9aEtrtow9saJH0O8hvbLCawfeKd0d3oIP0ZETpWWiJ7WLS', 'pic27@saka.id', 'PT Saka Dua Puluh Tujuh', 'PT Saka Dua Puluh Tujuh', '2025-11-13 05:04:53', 2, 'mitra', 0, 0, NULL, NULL, NULL),
(121, 'pic281762985094', '$2y$10$bVazP0q69sIEebIJZzQkZ.NsDn0Mt7Pkv0KG6Hv/czwb5sX386/q2', 'pic28@saka.id', 'PT Saka Dua Puluh Delapan', 'PT Saka Dua Puluh Delapan', '2025-11-13 05:04:54', 1, 'mitra', 0, 0, NULL, NULL, NULL),
(122, 'pic291762985095', '$2y$10$uSAtD9J7jnJ0rhCjbi6QV.H4inJ9Vb6AvpU2a06wS3OQTkR7IQro.', 'pic29@saka.id', 'PT Saka Dua Puluh Sembilan', 'PT Saka Dua Puluh Sembilan', '2025-11-13 05:04:55', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(123, 'pic301762985097', '$2y$10$k9y6BOXx4NA.Qf6A92bDR.esadkbBYxKqA5WXi7GVmJ3U0IEylewS', 'pic30@saka.id', 'PT Saka Tiga Puluh', 'PT Saka Tiga Puluh', '2025-11-13 05:04:57', 2, 'mitra', 0, 0, NULL, NULL, NULL),
(128, 'bakulhanduk1763110694', '$2y$10$xmknmuy1b4TCx241LC1r3OQUJDbnSAYd9mr5fj3CooXpWgUqCRXZW', 'bakulhanduk@gmail.com', 'CV. Demo Mitra Produksi', 'CV. Demo Mitra Produksi', '2025-11-14 15:58:14', 0, 'mitra', 0, 0, NULL, NULL, NULL),
(129, 'anggotademo1768356076', '$2y$10$f3mj.983H5xJchf86BBKx.QUANYjonmIrPfwMtOcCExfm5.bfURDG', 'anggota.demo@example.com', 'Anggota Pramuka Demo', 'Anggota Pramuka Demo', '2026-01-14 09:01:16', 0, 'anggota', 2, 0, NULL, NULL, NULL),
(130, 'frnspn031768356097', '$2y$10$6uZdY8vSL90gFaGAdoH2Ou8EdWP6qiw7SJBAsoBg5OIA512yao8di', 'frnspn03@gmail.com', 'Anggota Pramuka Demo', 'Anggota Pramuka Demo', '2026-01-14 09:01:38', 1, 'anggota', 0, 1, NULL, NULL, '2026-01-15 15:24:34'),
(131, 'frnspn011768379213', '$2y$10$6uZdY8vSL90gFaGAdoH2Ou8EdWP6qiw7SJBAsoBg5OIA512yao8di', 'frnspn01@gmail.com', 'Anggota Pramuka Demo', 'Anggota Pramuka Demo', '2026-01-14 15:26:53', 1, 'anggota', 0, 1, NULL, NULL, '2026-01-14 22:53:12'),
(132, 'userumum1768729951', '$2y$10$7/BQCF5/uy8H1vQaNCcT0.Cz5FGRS61IpT.P7BE6wAHuhvPxpxLka', 'user.umum@example.com', 'Pengguna Umum Demo', 'Pengguna Umum Demo', '2026-01-18 16:52:32', 1, 'umum', 0, 1, NULL, NULL, '2026-01-19 07:43:10'),
(133, 'kolonipengusaha1768733253', '$2y$10$i3yaE3cwMz4XcnGT1pN0oetnWA/SAG6Oy.8W9trSWLOrL4QOZ8w2u', 'kolonipengusaha@gmail.com', 'Pengguna Umum Demo', 'Pengguna Umum Demo', '2026-01-18 17:47:33', 1, 'umum', 0, 1, NULL, NULL, NULL),
(134, 'yasinjagoriset1768733704', '$2y$10$DcOuZsFcCYMqiOLEYlFt2.ySQKr64l5CMGI504xFWbsmZRFZEPrkS', 'yasinjagoriset@gmail.com', 'Administrator Kwarda Demo', 'Administrator Kwarda Demo', '2026-01-18 17:55:04', 0, 'admin_kwarda', 2, 1, NULL, NULL, NULL),
(135, 'fasterworker041768811066', '$2y$10$YlLOK9Y0XVTr80VdmxumzOr8GJ1GAhRnhdTIFPadN2gMA69u6yHxG', 'fasterworker04@gmail.com', 'Pengguna Umum Demo', 'Pengguna Umum Demo', '2026-01-19 15:24:26', 0, 'umum', 0, 0, NULL, NULL, NULL),
(136, 'silbigaul1768832709', '$2y$10$BGDH5PRRS3MXIFPfYBtyIOYCDALEU94frVTjPE.Sf9xZkJGvnfJba', 'silbigaul@gmail.com', 'adi luis', 'adi luis', '2026-01-19 21:25:09', 0, 'umum', 0, 1, NULL, NULL, '2026-01-19 21:53:50'),
(137, 'komunitasanakmama1768835684', '$2y$10$OCjEc7AnFGI58vQxeXiwCO3SeSAWvxIkKPwAuaFpwei6aAs.6KmSq', 'komunitasanakmama@gmail.com', 'Pengguna Umum Demo', 'Pengguna Umum Demo', '2026-01-19 22:14:44', 0, 'umum', 0, 1, NULL, NULL, '2026-01-19 22:16:19'),
(138, 'coachrachman1768870995', '$2y$10$fQiIff5gxcN.Qjd0mb.lZO42dSvOZjejzC.mrsEbShmkA.cP.51OC', 'coachrachman@gmail.com', 'Kang Rachman', 'Kang Rachman', '2026-01-20 08:03:15', 1, 'umum', 0, 1, NULL, NULL, '2026-02-19 14:35:44'),
(139, 'aldikayam1769653711', '$2y$10$3su9jC3fEFrJgnWR8dS0Tehd7UgOQjzZVF7U6V7dvoRFWvZ0qxvQW', 'aldikayam@yahoo.co.id', 'Aldi', 'Aldi', '2026-01-29 09:28:31', 0, 'umum', 0, 1, NULL, NULL, '2026-01-29 09:30:34'),
(140, 'umum1769679448', '$2y$10$VjVKDlnZy6F.l/s2S6yRa.xKfKl6rYN3PSE34BSUUt6NrHCZZNlPe', 'umum@getnada.com', 'Pengguna Umum Demo', 'Pengguna Umum Demo', '2026-01-29 16:37:28', 0, 'umum', 0, 0, NULL, NULL, NULL),
(141, 'sukmacpm1769679551', '$2y$10$LEjeSGEOVT.rTzl7llTYT.8pzxihaRd0dHTVQ88ZBiF6iHo51bog2', 'sukmacpm@gmail.com', 'Pengguna Umum Demo', 'Pengguna Umum Demo', '2026-01-29 16:39:11', 0, 'umum', 0, 1, NULL, NULL, '2026-01-29 16:41:49'),
(142, 'aldoditputra1770705322', '$2y$10$DWyrcQpAEaGIpzcOaKVdj.NGw9afOwfX3qx38zQS/Q8TaJpmm5LKC', 'aldoditputra@contoh.com', 'Aldo', 'Aldo', '2026-02-10 13:35:22', 0, 'umum', 0, 0, NULL, NULL, '2026-02-10 13:36:02'),
(143, 'aldoditputra1770705442', '$2y$10$6uZIeh5yJf5UIkCZ.WW1Gu2mWq7ChRMUt/qeZIfWANctTFsjYCqDm', 'aldoditputra@gmail.com', 'Anggota Pramuka Demo', 'Anggota Pramuka Demo', '2026-02-10 13:37:22', 1, 'anggota', 2, 1, NULL, NULL, '2026-02-10 14:31:53'),
(144, 'bambangilyanto1771318186', '$2y$10$uUgazrDAJxtMrkH3M6GKJOa.mxa/pzxQ/FxGwQxlfZ/tuBWNDAaWq', 'bambangilyanto@gmail.com', 'BAMBANG', 'BAMBANG', '2026-02-17 15:49:46', 1, 'anggota', 2, 0, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Struktur dari tabel `user_meta`
--

CREATE TABLE `user_meta` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `meta_key` varchar(100) DEFAULT NULL,
  `meta_value` longtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `user_meta`
--

INSERT INTO `user_meta` (`id`, `user_id`, `meta_key`, `meta_value`) VALUES
(1, 2, 'tanggal_lahir', '1985-05-15'),
(2, 2, 'alamat_lengkap', 'Jl. Cokroaminioto IV No. 10'),
(3, 2, 'nik', '3273123456789012'),
(4, 2, 'email_verify_token', '{\"token\":\"331bdb626beeb24daf4948c51b511db902a19a3ee988ffd73660af572242b8bd\",\"expires_at\":1762976234}'),
(5, 2, 'refresh_tokens', '[{\"hash\":\"431e80bf5998fcc47d60b8f54d81a4d5c4ea55b1dcbb8c7f5bdfec62af089ddc\",\"expires_at\":1773278802},{\"hash\":\"a2920b62d8e9750b3f0b9c6dde56c653a4f06e95a2d2b54f2fa0967c91502174\",\"expires_at\":1773280192},{\"hash\":\"203a056a10ae28c9dfcf0cdd74d33f0d4e91c14be7fb7d4441c58b5179b88979\",\"expires_at\":1773280331}]'),
(6, 3, 'nip_pramuka', 'KWARD-2023-001'),
(7, 3, 'alamat_lengkap', 'Jl. Kwarda No. 1, Semarang'),
(8, 3, 'tanggal_lahir', '1980-07-22'),
(9, 3, 'tingkat_keanggotaan', 'KWARDA'),
(10, 3, 'nik', '3374012345678901'),
(11, 3, 'kwarda_id', '2'),
(12, 3, 'email_verify_token', '{\"token\":\"df7e60f19fb69746e1fd61af6f91bdd3f17e169dee4875cb3cc975227abf9931\",\"expires_at\":1762979321}'),
(13, 3, 'refresh_tokens', '[{\"hash\":\"14b8e2e4d5f87e88d335721215af474f53e4e766926d53348609c575f97b7935\",\"expires_at\":1764102523}]'),
(14, 4, 'nip_pramuka', '1300000001'),
(15, 4, 'tingkat_keanggotaan', 'KWARCAB'),
(16, 4, 'alamat_lengkap', 'Jl. Mawar No.00009'),
(17, 4, 'tanggal_lahir', '2000-11-30'),
(18, 4, 'nik', '3510199900000001'),
(19, 4, 'kwarda_id', '1'),
(20, 4, 'email_verify_token', '{\"token\":\"8048d6dbf77b61df2e76213fdd2d7c73e49cba337138e10c63a52e2d61dd948b\",\"expires_at\":1763195952}'),
(21, 4, 'refresh_tokens', '[]'),
(22, 5, 'nip_pramuka', '1000000002'),
(23, 5, 'tingkat_keanggotaan', 'KWARCAB'),
(24, 5, 'alamat_lengkap', 'Jl. Mawar No. 2'),
(25, 5, 'tanggal_lahir', '1999-02-02'),
(26, 5, 'nik', '3510199900000002'),
(27, 5, 'kwarda_id', '1'),
(28, 5, 'email_verify_token', '{\"token\":\"96b7f20251f1e8df9b8b988808ee854db20e3b3804932f277179b1ae239a38da\",\"expires_at\":1763071386}'),
(29, 5, 'refresh_tokens', '[{\"hash\":\"14d7aa86ec9e7f8608b3c2e8589ca778c572a8af0242cc2001cf34e43e0f3076\",\"expires_at\":1764194586}]'),
(30, 6, 'nip_pramuka', '1000000003'),
(31, 6, 'tingkat_keanggotaan', 'KWARCAB'),
(32, 6, 'alamat_lengkap', 'Jl. Mawar No. 3'),
(33, 6, 'tanggal_lahir', '1999-03-03'),
(34, 6, 'nik', '3510199900000003'),
(35, 6, 'kwarda_id', '1'),
(36, 6, 'email_verify_token', '{\"token\":\"93eb009e06202933229cbd9694c6aa4c75ba1a03ff5a4306fa3f7adc28c78622\",\"expires_at\":1763071387}'),
(37, 6, 'refresh_tokens', '[{\"hash\":\"7a953cfd6b1783d9010eb23ac33c0677115e955de0cd8714cc9d8a9c43b498df\",\"expires_at\":1764194587}]'),
(38, 7, 'nip_pramuka', '1000000004'),
(39, 7, 'tingkat_keanggotaan', 'KWARCAB'),
(40, 7, 'alamat_lengkap', 'Jl. Mawar No. 4'),
(41, 7, 'tanggal_lahir', '1999-04-04'),
(42, 7, 'nik', '3510199900000004'),
(43, 7, 'kwarda_id', '1'),
(44, 7, 'email_verify_token', '{\"token\":\"842b0f0343a03a32bf51090c7e670862d4fd0b733b4e3247936aba6437a9a2f9\",\"expires_at\":1763071388}'),
(45, 7, 'refresh_tokens', '[{\"hash\":\"0d758d791ef6e823aa03a2872dbffcf0528d71a6e56ef190f5ede09836fa6659\",\"expires_at\":1764194588}]'),
(46, 8, 'nip_pramuka', '1000000005'),
(47, 8, 'tingkat_keanggotaan', 'KWARCAB'),
(48, 8, 'alamat_lengkap', 'Jl. Mawar No. 5'),
(49, 8, 'tanggal_lahir', '1999-05-05'),
(50, 8, 'nik', '3510199900000005'),
(51, 8, 'kwarda_id', '1'),
(52, 8, 'email_verify_token', '{\"token\":\"dbbf9d1f75cfd42f26b9a8dc76789af6f7e3a859ffc0c496ac0de41ab62dbed3\",\"expires_at\":1763071389}'),
(53, 8, 'refresh_tokens', '[{\"hash\":\"fb494684e3db8d5460f9aad955f348c2e81db884c06cd90078262d434967e239\",\"expires_at\":1764194589}]'),
(54, 9, 'nip_pramuka', '1000000006'),
(55, 9, 'tingkat_keanggotaan', 'KWARCAB'),
(56, 9, 'alamat_lengkap', 'Jl. Mawar No. 6'),
(57, 9, 'tanggal_lahir', '1999-06-06'),
(58, 9, 'nik', '3510199900000006'),
(59, 9, 'kwarda_id', '1'),
(60, 9, 'email_verify_token', '{\"token\":\"4d130ad48de6a39912951a554532502e6ecba77ec9f0627d9d25b135da1fccd7\",\"expires_at\":1763071389}'),
(61, 9, 'refresh_tokens', '[{\"hash\":\"0c9f17673fc4a6a5c3dd66c15a266aacd2d4d093a761c939893a910fb88f8646\",\"expires_at\":1764194590}]'),
(62, 10, 'nip_pramuka', '1000000007'),
(63, 10, 'tingkat_keanggotaan', 'KWARCAB'),
(64, 10, 'alamat_lengkap', 'Jl. Mawar No. 7'),
(65, 10, 'tanggal_lahir', '1999-07-07'),
(66, 10, 'nik', '3510199900000007'),
(67, 10, 'kwarda_id', '1'),
(68, 10, 'email_verify_token', '{\"token\":\"689e6e346acf67fc1134571b8902db291501eb1b08b493534a638f9675cd8b1d\",\"expires_at\":1763071391}'),
(69, 10, 'refresh_tokens', '[{\"hash\":\"48c479bc277ed93c1d1eed0bf1533db8937662e7aab519ed74ac6171d1b62112\",\"expires_at\":1764194591}]'),
(70, 11, 'nip_pramuka', '1000000008'),
(71, 11, 'tingkat_keanggotaan', 'KWARCAB'),
(72, 11, 'alamat_lengkap', 'Jl. Mawar No. 8'),
(73, 11, 'tanggal_lahir', '1999-08-08'),
(74, 11, 'nik', '3510199900000008'),
(75, 11, 'kwarda_id', '1'),
(76, 11, 'email_verify_token', '{\"token\":\"8f070f95bce5f00acfeeccb7c638e0cb8057483bd1c436e2ade5de1d5e3a8864\",\"expires_at\":1763071392}'),
(77, 11, 'refresh_tokens', '[{\"hash\":\"b3fa51d603455b099279e2cc189ba49531adf61385a66346ecc0f4406b1a019a\",\"expires_at\":1764194592}]'),
(78, 12, 'nip_pramuka', '1000000009'),
(79, 12, 'tingkat_keanggotaan', 'KWARCAB'),
(80, 12, 'alamat_lengkap', 'Jl. Mawar No. 9'),
(81, 12, 'tanggal_lahir', '1999-09-09'),
(82, 12, 'nik', '3510199900000009'),
(83, 12, 'kwarda_id', '1'),
(84, 12, 'email_verify_token', '{\"token\":\"9b8be494524073b6a0237bf2536bc11e083848f1c9dbbff50c3167a453227ad2\",\"expires_at\":1763071393}'),
(85, 12, 'refresh_tokens', '[{\"hash\":\"d5645f260c0c48a5698a96a6ec872730d0feade3fb392214d828392f845c8d3b\",\"expires_at\":1764194593}]'),
(86, 13, 'nip_pramuka', '1000000010'),
(87, 13, 'tingkat_keanggotaan', 'KWARCAB'),
(88, 13, 'alamat_lengkap', 'Jl. Mawar No. 10'),
(89, 13, 'tanggal_lahir', '1999-10-10'),
(90, 13, 'nik', '3510199900000010'),
(91, 13, 'kwarda_id', '1'),
(92, 13, 'email_verify_token', '{\"token\":\"2a2c72523354d501bcc40e386ef59adf3df5952c9224f115910237fabb7bb894\",\"expires_at\":1763071394}'),
(93, 13, 'refresh_tokens', '[{\"hash\":\"a149daf1c09b8ceca4c246c0e518ff1b281d3252294d85d9219f7aa1e2fa8c58\",\"expires_at\":1764194594}]'),
(94, 14, 'nip_pramuka', '1000000011'),
(95, 14, 'tingkat_keanggotaan', 'KWARCAB'),
(96, 14, 'alamat_lengkap', 'Jl. Mawar No. 11'),
(97, 14, 'tanggal_lahir', '1999-11-11'),
(98, 14, 'nik', '3510199900000011'),
(99, 14, 'kwarda_id', '1'),
(100, 14, 'email_verify_token', '{\"token\":\"36129d48f80e8489ac565f83732a5bc0a40ea6415cfc4ebe96134ca57b33d01d\",\"expires_at\":1763071395}'),
(101, 14, 'refresh_tokens', '[{\"hash\":\"3b757a407b4ffdf46eedc03fa9e89752cbd4c72fe543731e52d745a1dadc870b\",\"expires_at\":1764194595}]'),
(102, 15, 'nip_pramuka', '1000000012'),
(103, 15, 'tingkat_keanggotaan', 'KWARCAB'),
(104, 15, 'alamat_lengkap', 'Jl. Mawar No. 12'),
(105, 15, 'tanggal_lahir', '1999-12-12'),
(106, 15, 'nik', '3510199900000012'),
(107, 15, 'kwarda_id', '1'),
(108, 15, 'email_verify_token', '{\"token\":\"5d3312c79fb3a64b1a3392177b6258258d73a07704029af1e9bdc226ca5963e8\",\"expires_at\":1763071396}'),
(109, 15, 'refresh_tokens', '[{\"hash\":\"7ed6490044483b26f4612a04b19d9a96d96d9698adf7b93276d9f9de8c93a43c\",\"expires_at\":1764194596}]'),
(110, 16, 'nip_pramuka', '1000000013'),
(111, 16, 'tingkat_keanggotaan', 'KWARCAB'),
(112, 16, 'alamat_lengkap', 'Jl. Mawar No. 13'),
(113, 16, 'tanggal_lahir', '2000-01-13'),
(114, 16, 'nik', '3510199900000013'),
(115, 16, 'kwarda_id', '1'),
(116, 16, 'email_verify_token', '{\"token\":\"24ae02ef3b326f74040ed69ef7dae681ae401f43c2fefb46353deb5c1b860f91\",\"expires_at\":1763071397}'),
(117, 16, 'refresh_tokens', '[{\"hash\":\"61c29e4463ad34801d550cf71347d5cfb688ad1c979c96a7c4ea6d4e85a2f32e\",\"expires_at\":1764194597}]'),
(118, 17, 'nip_pramuka', '1000000014'),
(119, 17, 'tingkat_keanggotaan', 'KWARCAB'),
(120, 17, 'alamat_lengkap', 'Jl. Mawar No. 14'),
(121, 17, 'tanggal_lahir', '2000-02-14'),
(122, 17, 'nik', '3510199900000014'),
(123, 17, 'kwarda_id', '1'),
(124, 17, 'email_verify_token', '{\"token\":\"855977086243bba7c35fd810317992954384ac61cc999d68c7717dec2edb5ebb\",\"expires_at\":1763071398}'),
(125, 17, 'refresh_tokens', '[{\"hash\":\"1908b87e96143c572f1301802fbe317dad42806702a4f7e526d05191ac9bf934\",\"expires_at\":1764194598}]'),
(126, 18, 'nip_pramuka', '1000000015'),
(127, 18, 'tingkat_keanggotaan', 'KWARCAB'),
(128, 18, 'alamat_lengkap', 'Jl. Mawar No. 15'),
(129, 18, 'tanggal_lahir', '2000-03-15'),
(130, 18, 'nik', '3510199900000015'),
(131, 18, 'kwarda_id', '1'),
(132, 18, 'email_verify_token', '{\"token\":\"45de658eaaaf3eafded36aae75388d1b7923129c219440fce7d4e772ffc71e98\",\"expires_at\":1763071399}'),
(133, 18, 'refresh_tokens', '[{\"hash\":\"ad67268ac722a2f2714da6afb1e0d43866b7cce3fbd732f157d05342f2ca4d66\",\"expires_at\":1764194599}]'),
(134, 19, 'nip_pramuka', '1000000016'),
(135, 19, 'tingkat_keanggotaan', 'KWARCAB'),
(136, 19, 'alamat_lengkap', 'Jl. Mawar No. 16'),
(137, 19, 'tanggal_lahir', '2000-04-16'),
(138, 19, 'nik', '3510199900000016'),
(139, 19, 'kwarda_id', '1'),
(140, 19, 'email_verify_token', '{\"token\":\"9b7824d4b334a4a883d77600238bfdda1abd2384fec3151d80847695362bccc9\",\"expires_at\":1763071400}'),
(141, 19, 'refresh_tokens', '[{\"hash\":\"dfbb4810da5604f3e3aaaa7fcfa91cf55ce714dd3b82a2b9cf7d609c90b82784\",\"expires_at\":1764194600}]'),
(142, 20, 'nip_pramuka', '1000000017'),
(143, 20, 'tingkat_keanggotaan', 'KWARCAB'),
(144, 20, 'alamat_lengkap', 'Jl. Mawar No. 17'),
(145, 20, 'tanggal_lahir', '2000-05-17'),
(146, 20, 'nik', '3510199900000017'),
(147, 20, 'kwarda_id', '1'),
(148, 20, 'email_verify_token', '{\"token\":\"f5bb2c622ede46b5db4ba8283ea877e088940d81f6248684578cc853dbe85057\",\"expires_at\":1763071401}'),
(149, 20, 'refresh_tokens', '[{\"hash\":\"e5dfa59de1c02b7cd0a4a45f016a921910ee8b0b7f91385a0f54d5f08677c019\",\"expires_at\":1764194601}]'),
(150, 21, 'nip_pramuka', '1000000018'),
(151, 21, 'tingkat_keanggotaan', 'KWARCAB'),
(152, 21, 'alamat_lengkap', 'Jl. Mawar No. 18'),
(153, 21, 'tanggal_lahir', '2000-06-18'),
(154, 21, 'nik', '3510199900000018'),
(155, 21, 'kwarda_id', '1'),
(156, 21, 'email_verify_token', '{\"token\":\"954054c0f6a70541d288cf569f63dc03ae3e661c87a7150567d0ffadf8388a21\",\"expires_at\":1763071402}'),
(157, 21, 'refresh_tokens', '[{\"hash\":\"9c917efd2b10ff7f698c857bfbc7e3cfe844b7cb120a21c35c5ab1d5fa563e7e\",\"expires_at\":1764194602}]'),
(158, 22, 'nip_pramuka', '1000000019'),
(159, 22, 'tingkat_keanggotaan', 'KWARCAB'),
(160, 22, 'alamat_lengkap', 'Jl. Mawar No. 19'),
(161, 22, 'tanggal_lahir', '2000-07-19'),
(162, 22, 'nik', '3510199900000019'),
(163, 22, 'kwarda_id', '1'),
(164, 22, 'email_verify_token', '{\"token\":\"0aaec1c6b845e6a0f41e37d7aa3a363684b74e898bdb69ec975077ae5c98c86c\",\"expires_at\":1763071403}'),
(165, 22, 'refresh_tokens', '[{\"hash\":\"8bcfd7ba851ed6daba4a901b03bd7465bc5d4cde9958050494b100b2a4f8a6ee\",\"expires_at\":1764194603}]'),
(166, 23, 'nip_pramuka', '1000000020'),
(167, 23, 'tingkat_keanggotaan', 'KWARCAB'),
(168, 23, 'alamat_lengkap', 'Jl. Mawar No. 20'),
(169, 23, 'tanggal_lahir', '2000-08-20'),
(170, 23, 'nik', '3510199900000020'),
(171, 23, 'kwarda_id', '1'),
(172, 23, 'email_verify_token', '{\"token\":\"9493255487e8ae29d510514e38b7542bce751a345313e1fc7726847fca5d39c7\",\"expires_at\":1763071404}'),
(173, 23, 'refresh_tokens', '[{\"hash\":\"8562afcde0da056e0acf6376634f4a90eaca49e07b24b4cc077a0c2c463d66ea\",\"expires_at\":1764194604}]'),
(174, 24, 'nip_pramuka', '1000000021'),
(175, 24, 'tingkat_keanggotaan', 'KWARCAB'),
(176, 24, 'alamat_lengkap', 'Jl. Mawar No. 21'),
(177, 24, 'tanggal_lahir', '2000-09-21'),
(178, 24, 'nik', '3510199900000021'),
(179, 24, 'kwarda_id', '1'),
(180, 24, 'email_verify_token', '{\"token\":\"3190f84a263e38cc15922a954bc0ab2758f7665038154185e37003d294995bf4\",\"expires_at\":1763071405}'),
(181, 24, 'refresh_tokens', '[{\"hash\":\"2db36348c66e89b024accda2c42378e2923e9036a0666eb9b940e2464ea3b5f7\",\"expires_at\":1764194605}]'),
(182, 25, 'nip_pramuka', '1000000022'),
(183, 25, 'tingkat_keanggotaan', 'KWARCAB'),
(184, 25, 'alamat_lengkap', 'Jl. Mawar No. 22'),
(185, 25, 'tanggal_lahir', '2000-10-22'),
(186, 25, 'nik', '3510199900000022'),
(187, 25, 'kwarda_id', '1'),
(188, 25, 'email_verify_token', '{\"token\":\"7a88978e5ff938347a34f21052ec60cfbbb56e80e5373dd6bfcbb6063f1a4f01\",\"expires_at\":1763071406}'),
(189, 25, 'refresh_tokens', '[{\"hash\":\"71be2316b1fe7844f0dc17774eb7415cf72a31d699819632dbdb0cfc28b6fcd5\",\"expires_at\":1764194606}]'),
(190, 26, 'nip_pramuka', '1000000023'),
(191, 26, 'tingkat_keanggotaan', 'KWARCAB'),
(192, 26, 'alamat_lengkap', 'Jl. Mawar No. 23'),
(193, 26, 'tanggal_lahir', '2000-11-23'),
(194, 26, 'nik', '3510199900000023'),
(195, 26, 'kwarda_id', '1'),
(196, 26, 'email_verify_token', '{\"token\":\"fe9edeb517571b2afaf975005f26426dbf2e5a00dd09800aecd312bcb8f58ddc\",\"expires_at\":1763071406}'),
(197, 26, 'refresh_tokens', '[{\"hash\":\"b408babd2ebf6db4e163f89f526d77d274d340c45163e2a95993e84c244cd957\",\"expires_at\":1764194607}]'),
(198, 27, 'nip_pramuka', '1000000024'),
(199, 27, 'tingkat_keanggotaan', 'KWARCAB'),
(200, 27, 'alamat_lengkap', 'Jl. Mawar No. 24'),
(201, 27, 'tanggal_lahir', '2000-12-24'),
(202, 27, 'nik', '3510199900000024'),
(203, 27, 'kwarda_id', '1'),
(204, 27, 'email_verify_token', '{\"token\":\"f9df09086b009698ed76ff6e6c28d3b0aeef97499ad7cef3c4571f4a4915450b\",\"expires_at\":1763071408}'),
(205, 27, 'refresh_tokens', '[{\"hash\":\"960647f6b4290e5af2b765f05135b5dec3ec39df9bb8321cc70eb5ec2a53d740\",\"expires_at\":1764194608}]'),
(206, 28, 'nip_pramuka', '1000000025'),
(207, 28, 'tingkat_keanggotaan', 'KWARCAB'),
(208, 28, 'alamat_lengkap', 'Jl. Mawar No. 25'),
(209, 28, 'tanggal_lahir', '2001-01-25'),
(210, 28, 'nik', '3510199900000025'),
(211, 28, 'kwarda_id', '1'),
(212, 28, 'email_verify_token', '{\"token\":\"139355c5b97b98de13c5b9c8aa2a5760c009117ad0a8f357c9c8e30685035bc3\",\"expires_at\":1763071409}'),
(213, 28, 'refresh_tokens', '[{\"hash\":\"8a8725b76a60625859fb68430d2d6864112b72aa19249f9fac28700867f8a4ea\",\"expires_at\":1764194609}]'),
(214, 29, 'nip_pramuka', '1000000026'),
(215, 29, 'tingkat_keanggotaan', 'KWARCAB'),
(216, 29, 'alamat_lengkap', 'Jl. Mawar No. 26'),
(217, 29, 'tanggal_lahir', '2001-02-26'),
(218, 29, 'nik', '3510199900000026'),
(219, 29, 'kwarda_id', '1'),
(220, 29, 'email_verify_token', '{\"token\":\"444737f6e4f31dd15f1f74255e02e5fe52e9c4c20d43f018644f2ec8b9a435d7\",\"expires_at\":1763071410}'),
(221, 29, 'refresh_tokens', '[{\"hash\":\"d72e6a2ad366282fe0dad155047615ad9c78c7d801a95f25fe01501bc2c25ae7\",\"expires_at\":1764194610}]'),
(222, 30, 'nip_pramuka', '1000000027'),
(223, 30, 'tingkat_keanggotaan', 'KWARCAB'),
(224, 30, 'alamat_lengkap', 'Jl. Mawar No. 27'),
(225, 30, 'tanggal_lahir', '2001-03-27'),
(226, 30, 'nik', '3510199900000027'),
(227, 30, 'kwarda_id', '1'),
(228, 30, 'email_verify_token', '{\"token\":\"b024ecdb22ce210782c318dea940b4079a6b51dd276f417bbd4537bc3b1a50ee\",\"expires_at\":1763071410}'),
(229, 30, 'refresh_tokens', '[{\"hash\":\"a2e417e72e2343681cea372ccbc70d59bdfe9f010e9c6c1169a9fe36d97c8abd\",\"expires_at\":1764194611}]'),
(230, 31, 'nip_pramuka', '1000000028'),
(231, 31, 'tingkat_keanggotaan', 'KWARCAB'),
(232, 31, 'alamat_lengkap', 'Jl. Mawar No. 28'),
(233, 31, 'tanggal_lahir', '2001-04-28'),
(234, 31, 'nik', '3510199900000028'),
(235, 31, 'kwarda_id', '1'),
(236, 31, 'email_verify_token', '{\"token\":\"9b2c253d6280d8f43c0641c6ae291861ba1a3b9cec98fa120c1e65bca20e792f\",\"expires_at\":1763071411}'),
(237, 31, 'refresh_tokens', '[{\"hash\":\"7b13b037ac9cf6033936e334f75eb843d0a4a24f41f9a1c4620779088aa6a04f\",\"expires_at\":1764194612}]'),
(238, 32, 'nip_pramuka', '1000000029'),
(239, 32, 'tingkat_keanggotaan', 'KWARCAB'),
(240, 32, 'alamat_lengkap', 'Jl. Mawar No. 29'),
(241, 32, 'tanggal_lahir', '2001-05-29'),
(242, 32, 'nik', '3510199900000029'),
(243, 32, 'kwarda_id', '1'),
(244, 32, 'email_verify_token', '{\"token\":\"66f1d07fedad63f8793ac683fde0f09ad92f0b3b32cd0d2c02a96febc0680bdb\",\"expires_at\":1763071412}'),
(245, 32, 'refresh_tokens', '[{\"hash\":\"bc64f59239aa4e6f8513cac4396d1bb8c8e39e4e84ed9cafe01abcdfb966f7e6\",\"expires_at\":1764194613}]'),
(246, 33, 'nip_pramuka', '1000000030'),
(247, 33, 'tingkat_keanggotaan', 'KWARCAB'),
(248, 33, 'alamat_lengkap', 'Jl. Mawar No. 30'),
(249, 33, 'tanggal_lahir', '2001-06-30'),
(250, 33, 'nik', '3510199900000030'),
(251, 33, 'kwarda_id', '1'),
(252, 33, 'email_verify_token', '{\"token\":\"a9f67fa56c9ebb09720dfcb88f21f2654750da634766d71391a67aed17b72cf3\",\"expires_at\":1763071413}'),
(253, 33, 'refresh_tokens', '[{\"hash\":\"da3f21a321e4ee2ad86860ff177c59bfb10dc8b7ce781f5477e399e2bf26a804\",\"expires_at\":1764194614}]'),
(254, 34, 'tanggal_lahir', '1988-05-10'),
(255, 34, 'alamat_lengkap', 'Jl. Melati No. 1'),
(256, 34, 'email_verify_token', '{\"token\":\"3e15d4c29ab9c6c03e77f1ccbcdb36154aabd34218fb93f54385c59f6d68b6fe\",\"expires_at\":1763071414}'),
(257, 34, 'refresh_tokens', '[{\"hash\":\"12bcfb3887ef10109d6e9b41a688685f9c5535177c50463b481e4c9d577c4598\",\"expires_at\":1764194614}]'),
(258, 35, 'tanggal_lahir', '1988-05-11'),
(259, 35, 'alamat_lengkap', 'Jl. Melati No. 2'),
(260, 35, 'email_verify_token', '{\"token\":\"7035af62d2f0e1c3f4ef304fa4a6e8b377d0e6a46efde3f041047eb83df774d6\",\"expires_at\":1763071415}'),
(261, 35, 'refresh_tokens', '[{\"hash\":\"54d1eceb2ebd03c7767aadc557c28fd2197ab1291e3ebe893827398d98dd1dff\",\"expires_at\":1764194615}]'),
(262, 36, 'tanggal_lahir', '1988-05-12'),
(263, 36, 'alamat_lengkap', 'Jl. Melati No. 3'),
(264, 36, 'email_verify_token', '{\"token\":\"39deea16d7ec1d4a04c16843968553ef203b00a9fc9b88178690abebc255433e\",\"expires_at\":1763071415}'),
(265, 36, 'refresh_tokens', '[{\"hash\":\"2c1122428cf87f5bf12c5038c48fb32cc26775006f33f214e7dfbd67164e3039\",\"expires_at\":1764194615}]'),
(266, 37, 'tanggal_lahir', '1988-05-13'),
(267, 37, 'alamat_lengkap', 'Jl. Melati No. 4'),
(268, 37, 'email_verify_token', '{\"token\":\"84b728d667db9dd02789cd2d3b5e6d3de2e9c42e0ef9e70b47e7264ee041dd44\",\"expires_at\":1763071416}'),
(269, 37, 'refresh_tokens', '[{\"hash\":\"1bf55f3b184e1f5ac6236613e9aa9704da9aab991805f2ae8651f05c2d4afcd9\",\"expires_at\":1764194616}]'),
(270, 38, 'tanggal_lahir', '1988-05-14'),
(271, 38, 'alamat_lengkap', 'Jl. Melati No. 5'),
(272, 38, 'email_verify_token', '{\"token\":\"f0c991ef05337c00573535e4b55991c1138d5fcaffa476d7c56e4df4fd97f0eb\",\"expires_at\":1763071416}'),
(273, 38, 'refresh_tokens', '[{\"hash\":\"ca4417a80661a3f46da2a510ce4f5509d97a6d8bea94ec552342e5634464c736\",\"expires_at\":1764194617}]'),
(274, 39, 'tanggal_lahir', '1988-05-15'),
(275, 39, 'alamat_lengkap', 'Jl. Melati No. 6'),
(276, 39, 'email_verify_token', '{\"token\":\"ffea837d9aea8728e458e29c3bb1dbeca53d4f93cce55182684ec4384ef75e57\",\"expires_at\":1763071417}'),
(277, 39, 'refresh_tokens', '[{\"hash\":\"7aeb2b1a7a0ef84e4da796f66ce8ec654fa47f833b8a6fa6631604fe79706c69\",\"expires_at\":1764194617}]'),
(278, 40, 'tanggal_lahir', '1988-05-16'),
(279, 40, 'alamat_lengkap', 'Jl. Melati No. 7'),
(280, 40, 'email_verify_token', '{\"token\":\"a9f8def80a77f9e1f9e92c59d77c383ad39b319cefaf6f9746b770ac5083d96b\",\"expires_at\":1763071418}'),
(281, 40, 'refresh_tokens', '[{\"hash\":\"bd1967d4140a5a4899b205cdcb3337c06f640bbc362ca1329759b430671830cf\",\"expires_at\":1764194618}]'),
(282, 41, 'tanggal_lahir', '1988-05-17'),
(283, 41, 'alamat_lengkap', 'Jl. Melati No. 8'),
(284, 41, 'email_verify_token', '{\"token\":\"4e207ed1aee460548a3227054f18d54429b9091e023f8a5b5e04d1688c688988\",\"expires_at\":1763071419}'),
(285, 41, 'refresh_tokens', '[{\"hash\":\"994d837aba652ec8ca3111019f3f2c9903cff5f0e56072dbb8ec8ebf41e0657e\",\"expires_at\":1764194619}]'),
(286, 42, 'tanggal_lahir', '1988-05-18'),
(287, 42, 'alamat_lengkap', 'Jl. Melati No. 9'),
(288, 42, 'email_verify_token', '{\"token\":\"56be47530a276fd2097f4c650c05b1f134a5cbc976d1c213b89b6c44730d8271\",\"expires_at\":1763071419}'),
(289, 42, 'refresh_tokens', '[{\"hash\":\"1230f8340eaab03abbdf2d394c6315fcf65f705461a2eacd05bab50fd0376e03\",\"expires_at\":1764194620}]'),
(290, 43, 'tanggal_lahir', '1988-05-19'),
(291, 43, 'alamat_lengkap', 'Jl. Melati No. 10'),
(292, 43, 'email_verify_token', '{\"token\":\"690136239fc3be17e0765ece9befc4a385cda61075efdee04ab37b75ce29b52b\",\"expires_at\":1763071420}'),
(293, 43, 'refresh_tokens', '[{\"hash\":\"6b3861ea9bc95dcb137c79d1e060e29009cbc90df09ee4d37a2a043024cfd5f8\",\"expires_at\":1764194620}]'),
(294, 44, 'tanggal_lahir', '1988-05-20'),
(295, 44, 'alamat_lengkap', 'Jl. Melati No. 11'),
(296, 44, 'email_verify_token', '{\"token\":\"be55baeac4c8187d430d6b8b01e0d40c85401f41126f2d6af9bc85524f9e3dff\",\"expires_at\":1763071421}'),
(297, 44, 'refresh_tokens', '[{\"hash\":\"6c856dfbe2460116942f0355f40b12223b9ebd03ff1679f26581a9d66c13f64c\",\"expires_at\":1764194621}]'),
(298, 45, 'tanggal_lahir', '1988-05-21'),
(299, 45, 'alamat_lengkap', 'Jl. Melati No. 12'),
(300, 45, 'email_verify_token', '{\"token\":\"494d5e60347ab44d6fdefa4cf4b2ab30193fc34167ea3a18878a02a91e0ba63e\",\"expires_at\":1763071422}'),
(301, 45, 'refresh_tokens', '[{\"hash\":\"dc3443ee11cfe76866304706a6e6fa829607063063e97b7791b93816521c8885\",\"expires_at\":1764194622}]'),
(302, 46, 'tanggal_lahir', '1988-05-22'),
(303, 46, 'alamat_lengkap', 'Jl. Melati No. 13'),
(304, 46, 'email_verify_token', '{\"token\":\"5da7cb2d855bd5b61ef52c4827b94736c9033406f28e51f9412b9b315e7d09b8\",\"expires_at\":1763071423}'),
(305, 46, 'refresh_tokens', '[{\"hash\":\"049d2573988bde71f3e38e5fbecc9fc343312250b8d159196df89130e19c3c41\",\"expires_at\":1764194623}]'),
(306, 47, 'tanggal_lahir', '1988-05-23'),
(307, 47, 'alamat_lengkap', 'Jl. Melati No. 14'),
(308, 47, 'email_verify_token', '{\"token\":\"69d7ac9e7edb765c7c38c898eb076d6931288f68c78ad4d05cfef76ada279e3a\",\"expires_at\":1763071423}'),
(309, 47, 'refresh_tokens', '[{\"hash\":\"ea7b50ab0237873515d840f7db888e1e2a901af958c56ebef5405c50b989a31c\",\"expires_at\":1764194624}]'),
(310, 48, 'tanggal_lahir', '1988-05-24'),
(311, 48, 'alamat_lengkap', 'Jl. Melati No. 15'),
(312, 48, 'email_verify_token', '{\"token\":\"b1dd5b59d038b0aeffef0e1b25de86d547d444b069290566dc81c540c572c7a5\",\"expires_at\":1763071424}'),
(313, 48, 'refresh_tokens', '[{\"hash\":\"2ea6c52149f6d35190dbbb0a195bc619c447b6bb94b9ff2e1fdc55a3dc5f63cd\",\"expires_at\":1764194624}]'),
(314, 49, 'tanggal_lahir', '1988-05-25'),
(315, 49, 'alamat_lengkap', 'Jl. Melati No. 16'),
(316, 49, 'email_verify_token', '{\"token\":\"ae02e90a0eba0475fc5dfb118aa91a46fd1bdb9c6f352189ae8f91fb8bf84b50\",\"expires_at\":1763071425}'),
(317, 49, 'refresh_tokens', '[{\"hash\":\"e1509d9e3be22888b8438e07ff2f4111c4217b0d2c24eecb6ca515c5de77f76e\",\"expires_at\":1764194625}]'),
(318, 50, 'tanggal_lahir', '1988-05-26'),
(319, 50, 'alamat_lengkap', 'Jl. Melati No. 17'),
(320, 50, 'email_verify_token', '{\"token\":\"fc52652ab35354fa61a399e4609b51d6937236b80c645625c89ea307d59b1534\",\"expires_at\":1763071425}'),
(321, 50, 'refresh_tokens', '[{\"hash\":\"d0a2c947cc9903b86e19e09146c6c388c79896b704ca7042d7c4db75b3536482\",\"expires_at\":1764194626}]'),
(322, 51, 'tanggal_lahir', '1988-05-27'),
(323, 51, 'alamat_lengkap', 'Jl. Melati No. 18'),
(324, 51, 'email_verify_token', '{\"token\":\"f8de5d512eb12dc3a769c9d0c3c5a7481c8255b5ec95f12a50acc93975cd042b\",\"expires_at\":1763071426}'),
(325, 51, 'refresh_tokens', '[{\"hash\":\"e6022b6eba55fd85cacb3c26ef9c263ed85a8442e84dc64492a9574ce51c08f8\",\"expires_at\":1764194626}]'),
(326, 52, 'tanggal_lahir', '1988-05-28'),
(327, 52, 'alamat_lengkap', 'Jl. Melati No. 19'),
(328, 52, 'email_verify_token', '{\"token\":\"af8fd28e5ab533ae8e22ea7018ce9ef086103281d6e17db81f9619625ed629f4\",\"expires_at\":1763071427}'),
(329, 52, 'refresh_tokens', '[{\"hash\":\"48534b1a68c49ceb8fce8d6f9d03ec67a1cd3df79a0a80a4b17f9881b187e376\",\"expires_at\":1764194627}]'),
(330, 53, 'tanggal_lahir', '1988-05-29'),
(331, 53, 'alamat_lengkap', 'Jl. Melati No. 20'),
(332, 53, 'email_verify_token', '{\"token\":\"242d199ec5d07bfaff161d47f85352a6bb56a7468c2d7a96e91ca194348a9c0b\",\"expires_at\":1763071427}'),
(333, 53, 'refresh_tokens', '[{\"hash\":\"6ca7f890944faef46432452675d8888e8fcaf4c7cca50d7fd8afe76cd25d577d\",\"expires_at\":1764194628}]'),
(334, 54, 'tanggal_lahir', '1988-05-30'),
(335, 54, 'alamat_lengkap', 'Jl. Melati No. 21'),
(336, 54, 'email_verify_token', '{\"token\":\"1f1e4dfef292e29aed9f79c03d68204aabd8690ca7c36ed9326357d94fc4cbfa\",\"expires_at\":1763071428}'),
(337, 54, 'refresh_tokens', '[{\"hash\":\"23083087f46b0e4a9ff47ef7df1cc0b68e3b371499ef1049ffa448d7ef850674\",\"expires_at\":1764194628}]'),
(338, 55, 'tanggal_lahir', '1988-05-31'),
(339, 55, 'alamat_lengkap', 'Jl. Melati No. 22'),
(340, 55, 'email_verify_token', '{\"token\":\"e8017963f289ba6240ff24e91ea0a2af7fee1ae12d17e2d13216cbf4fed57baa\",\"expires_at\":1763071429}'),
(341, 55, 'refresh_tokens', '[{\"hash\":\"18a28c2c4b4f0d4a43afb606a5559172c5e84fb1facbf545f192f393262d8b2d\",\"expires_at\":1764194629}]'),
(342, 56, 'tanggal_lahir', '1989-06-01'),
(343, 56, 'alamat_lengkap', 'Jl. Melati No. 23'),
(344, 56, 'email_verify_token', '{\"token\":\"265a6dadbbd7efd41f63323f263719f479fe953b8b89505696daaa49a998ac3c\",\"expires_at\":1763071429}'),
(345, 56, 'refresh_tokens', '[{\"hash\":\"917826d7202c11657406760ed3dacee0ecc8117368feed805f48d35acf194e86\",\"expires_at\":1764194629}]'),
(346, 57, 'tanggal_lahir', '1989-06-02'),
(347, 57, 'alamat_lengkap', 'Jl. Melati No. 24'),
(348, 57, 'email_verify_token', '{\"token\":\"1f3fc3a315467bc8d41b90b375d4baac91cb112555e4e3054a1825506d11cc04\",\"expires_at\":1763071430}'),
(349, 57, 'refresh_tokens', '[{\"hash\":\"663bed5375def054292efc6d83cf24242d948d513fb84a5de470941b61dc65b6\",\"expires_at\":1764194630}]'),
(350, 58, 'tanggal_lahir', '1989-06-03'),
(351, 58, 'alamat_lengkap', 'Jl. Melati No. 25'),
(352, 58, 'email_verify_token', '{\"token\":\"9542b86560e793f9278bac74db75123c9acbfb5ebfada131b501b12b8bb19719\",\"expires_at\":1763071431}'),
(353, 58, 'refresh_tokens', '[{\"hash\":\"29b2ca8677939d3a44f014b2f5b8645b44fb122b0b4e15638a15e6d14b76234b\",\"expires_at\":1764194631}]'),
(354, 59, 'tanggal_lahir', '1989-06-04'),
(355, 59, 'alamat_lengkap', 'Jl. Melati No. 26'),
(356, 59, 'email_verify_token', '{\"token\":\"ebaba5ca329b88f3c5b24d5e4623c6b070d79adbd5eaad562b2eea67e3b334e3\",\"expires_at\":1763071431}'),
(357, 59, 'refresh_tokens', '[{\"hash\":\"e261051ed6225728bdec9877f5d16e736cf1d1d03d912bdfe906527968c25fb1\",\"expires_at\":1764194632}]'),
(358, 60, 'tanggal_lahir', '1989-06-05'),
(359, 60, 'alamat_lengkap', 'Jl. Melati No. 27'),
(360, 60, 'email_verify_token', '{\"token\":\"de3710f30c0c6b36c27f7163b5027336efa504420144f6162aa9deb2e9819ab8\",\"expires_at\":1763071432}'),
(361, 60, 'refresh_tokens', '[{\"hash\":\"19cdee393c6313c4ec471182f8e581eef63be9164aeea62b26061a49a49010bf\",\"expires_at\":1764194632}]'),
(362, 61, 'tanggal_lahir', '1989-06-06'),
(363, 61, 'alamat_lengkap', 'Jl. Melati No. 28'),
(364, 61, 'email_verify_token', '{\"token\":\"91a3851696c38de07dcf9a195f33e77defe1ea122805e362f25ceae6da512911\",\"expires_at\":1763071432}'),
(365, 61, 'refresh_tokens', '[{\"hash\":\"7140f85738803e0e51fdcc7cb1b5d39435d5bdfbed4b9f77558a59e0f216722a\",\"expires_at\":1764194633}]'),
(366, 62, 'tanggal_lahir', '1989-06-07'),
(367, 62, 'alamat_lengkap', 'Jl. Melati No. 29'),
(368, 62, 'email_verify_token', '{\"token\":\"d195ff7fbcd1befc6e0e556e1033cb7a0d69a8695f29eb402ade0fb9619da008\",\"expires_at\":1763071433}'),
(369, 62, 'refresh_tokens', '[{\"hash\":\"73bcc4135a1b5d4e3d850ca184b9ff447e74b7914313bd2e535b99a5f949e338\",\"expires_at\":1764194633}]'),
(370, 63, 'tanggal_lahir', '1989-06-08'),
(371, 63, 'alamat_lengkap', 'Jl. Melati No. 30'),
(372, 63, 'email_verify_token', '{\"token\":\"0ada7e6785ee13e9971841efeb7ade5a4ffd1ce3791a1658c33682145f242267\",\"expires_at\":1763071434}'),
(373, 63, 'refresh_tokens', '[{\"hash\":\"ebd8d30914496f54e3b0370249be9855e29c160ae4c57db37fb7c14e06ecdc7d\",\"expires_at\":1764194634}]'),
(374, 64, 'nip_pramuka', '9900000001'),
(375, 64, 'alamat_lengkap', 'Jl. Kenanga No. 1'),
(376, 64, 'tanggal_lahir', '1990-04-01'),
(377, 64, 'tingkat_keanggotaan', 'KWARDA'),
(378, 64, 'kwarda_id', '1'),
(379, 64, 'email_verify_token', '{\"token\":\"eb9f3d8088c55058a085d50cc60943014cb1255c43539f80f130cbb696377319\",\"expires_at\":1763071435}'),
(380, 64, 'refresh_tokens', '[{\"hash\":\"a8a39484b21555035fad8e4bd4dd456045a645e49c2ccff406a2f54a3180e052\",\"expires_at\":1772524632},{\"hash\":\"ee22edf7bf258a5ad57d6aeb0f533ee4b32705478bf8785448cbca92a3036e2c\",\"expires_at\":1773110888}]'),
(381, 65, 'nip_pramuka', '9900000002'),
(382, 65, 'alamat_lengkap', 'Jl. Kenanga No. 2'),
(383, 65, 'tanggal_lahir', '1990-04-02'),
(384, 65, 'tingkat_keanggotaan', 'KWARDA'),
(385, 65, 'kwarda_id', '1'),
(386, 65, 'email_verify_token', '{\"token\":\"e54e7474d38ba94b821517306e9545db9ab55afc123295efda6806d06695747a\",\"expires_at\":1763071435}'),
(387, 65, 'refresh_tokens', '[{\"hash\":\"e3afbf6df7d23796e7655a8a32ebe819363475bbe70df9f30f370a8f6eefd073\",\"expires_at\":1764194636}]'),
(388, 66, 'nip_pramuka', '9900000003'),
(389, 66, 'alamat_lengkap', 'Jl. Kenanga No. 3'),
(390, 66, 'tanggal_lahir', '1990-04-03'),
(391, 66, 'tingkat_keanggotaan', 'KWARDA'),
(392, 66, 'kwarda_id', '1'),
(393, 66, 'email_verify_token', '{\"token\":\"0e4a60a528b052650dd6337b98f7df6de986443dd5a907ab913ae80310bb9e70\",\"expires_at\":1763071436}'),
(394, 66, 'refresh_tokens', '[{\"hash\":\"953309cf63210b3db084b15e2377a741c2b75c27bd2d94b3d438bf6f92137f74\",\"expires_at\":1764194636}]'),
(395, 67, 'nip_pramuka', '9900000004'),
(396, 67, 'alamat_lengkap', 'Jl. Kenanga No. 4'),
(397, 67, 'tanggal_lahir', '1990-04-04'),
(398, 67, 'tingkat_keanggotaan', 'KWARDA'),
(399, 67, 'kwarda_id', '1'),
(400, 67, 'email_verify_token', '{\"token\":\"15eadc07afcc35b8f71a28edefd7cf093594399e8b133b3fa225682289748a59\",\"expires_at\":1763071437}'),
(401, 67, 'refresh_tokens', '[{\"hash\":\"ba5be6cb12c1bce2ce7a100148583a22ecec0a876263ecd7c5730a7832e2fd34\",\"expires_at\":1764194637}]'),
(402, 68, 'nip_pramuka', '9900000005'),
(403, 68, 'alamat_lengkap', 'Jl. Kenanga No. 5'),
(404, 68, 'tanggal_lahir', '1990-04-05'),
(405, 68, 'tingkat_keanggotaan', 'KWARDA'),
(406, 68, 'kwarda_id', '1'),
(407, 68, 'email_verify_token', '{\"token\":\"38754fa2d781d1c0f142756c3733e9091796ce2140e056fe1af6498f4a337391\",\"expires_at\":1763071438}'),
(408, 68, 'refresh_tokens', '[{\"hash\":\"fb9f70c1bff6bb8f95ec81d7420b4e11fc0dc357563560ff8dd5d456f9ba9467\",\"expires_at\":1764194638}]'),
(409, 69, 'nip_pramuka', '9900000006'),
(410, 69, 'alamat_lengkap', 'Jl. Kenanga No. 6'),
(411, 69, 'tanggal_lahir', '1990-04-06'),
(412, 69, 'tingkat_keanggotaan', 'KWARDA'),
(413, 69, 'kwarda_id', '1'),
(414, 69, 'email_verify_token', '{\"token\":\"e764e4e0f870fe7f47cf23941a8191a906e829aa54334aab9f6dda99014b33f7\",\"expires_at\":1763071439}'),
(415, 69, 'refresh_tokens', '[{\"hash\":\"f9bfa51923eb90cdc221c7fa3a5cc53da875fa9ed0dea84e1bfba298e42f6904\",\"expires_at\":1764194639}]'),
(416, 70, 'nip_pramuka', '9900000007'),
(417, 70, 'alamat_lengkap', 'Jl. Kenanga No. 7'),
(418, 70, 'tanggal_lahir', '1990-04-07'),
(419, 70, 'tingkat_keanggotaan', 'KWARDA'),
(420, 70, 'kwarda_id', '1'),
(421, 70, 'email_verify_token', '{\"token\":\"dafb2bbf98ed9d0557cf3873b997a74bfe816269bcf3400ca908003e91158242\",\"expires_at\":1763071439}'),
(422, 70, 'refresh_tokens', '[{\"hash\":\"12d65c1a79634ace9fae452cccb0c8f45de0b4c469ac2ff19dd312cda4a425c2\",\"expires_at\":1764194640}]'),
(423, 71, 'nip_pramuka', '9900000008'),
(424, 71, 'alamat_lengkap', 'Jl. Kenanga No. 8'),
(425, 71, 'tanggal_lahir', '1990-04-08'),
(426, 71, 'tingkat_keanggotaan', 'KWARDA'),
(427, 71, 'kwarda_id', '1'),
(428, 71, 'email_verify_token', '{\"token\":\"a6815d7f1cd5e1aa8d8eb2a74ce96e4e82e852da268a85dcd03754bc7a87dc5c\",\"expires_at\":1763071440}'),
(429, 71, 'refresh_tokens', '[{\"hash\":\"cdecbb58beb5e3df1494ca45d9dbe5f766ac1112f2552a90f752536262a28580\",\"expires_at\":1764194641}]'),
(430, 72, 'nip_pramuka', '9900000009'),
(431, 72, 'alamat_lengkap', 'Jl. Kenanga No. 9'),
(432, 72, 'tanggal_lahir', '1990-04-09'),
(433, 72, 'tingkat_keanggotaan', 'KWARDA'),
(434, 72, 'kwarda_id', '1'),
(435, 72, 'email_verify_token', '{\"token\":\"2b14e0afa7a56904c8bd195d7b40debcafecfacc6899550715b0f54edee71957\",\"expires_at\":1763071441}'),
(436, 72, 'refresh_tokens', '[{\"hash\":\"b1a828af8114ae6c1c80d2c3174e64710087a9b10e4ae95c87d04e3c5d67ff89\",\"expires_at\":1764194642}]'),
(437, 73, 'nip_pramuka', '9900000010'),
(438, 73, 'alamat_lengkap', 'Jl. Kenanga No. 10'),
(439, 73, 'tanggal_lahir', '1990-04-10'),
(440, 73, 'tingkat_keanggotaan', 'KWARDA'),
(441, 73, 'kwarda_id', '1'),
(442, 73, 'email_verify_token', '{\"token\":\"48c51708bf03050a2a3e41e9d09ea998d2716d05566fafac2b59ec158827b4e4\",\"expires_at\":1763071442}'),
(443, 73, 'refresh_tokens', '[{\"hash\":\"79a7acf0a1d0becf5c1e5559752e28d24b90e3c179f32a28895df68ea078c6fd\",\"expires_at\":1764194643}]'),
(444, 74, 'nip_pramuka', '9900000011'),
(445, 74, 'alamat_lengkap', 'Jl. Kenanga No. 11'),
(446, 74, 'tanggal_lahir', '1990-04-11'),
(447, 74, 'tingkat_keanggotaan', 'KWARDA'),
(448, 74, 'kwarda_id', '1'),
(449, 74, 'email_verify_token', '{\"token\":\"ace9cf15ea3d6e4ff5520fa1cfef52ed01c197f4b922f8db9a184b2392593842\",\"expires_at\":1763071443}'),
(450, 74, 'refresh_tokens', '[{\"hash\":\"ee8dcc5a8b24494b1a4797502a6bd0d70c039ba86afc3d31c30b142815c713e6\",\"expires_at\":1764194643}]'),
(451, 75, 'nip_pramuka', '9900000012'),
(452, 75, 'alamat_lengkap', 'Jl. Kenanga No. 12'),
(453, 75, 'tanggal_lahir', '1990-04-12'),
(454, 75, 'tingkat_keanggotaan', 'KWARDA'),
(455, 75, 'kwarda_id', '1'),
(456, 75, 'email_verify_token', '{\"token\":\"7f20e8f43b6cf016218cff5080558c1721083fdd75ffed874cde4e7aa183b376\",\"expires_at\":1763071444}'),
(457, 75, 'refresh_tokens', '[{\"hash\":\"ae0c36b73ffbe6cd563eef5b72573d3864f0f032e23fe15ad0e3b6650cd60da5\",\"expires_at\":1764194644}]'),
(458, 76, 'nip_pramuka', '9900000013'),
(459, 76, 'alamat_lengkap', 'Jl. Kenanga No. 13'),
(460, 76, 'tanggal_lahir', '1990-04-13'),
(461, 76, 'tingkat_keanggotaan', 'KWARDA'),
(462, 76, 'kwarda_id', '1'),
(463, 76, 'email_verify_token', '{\"token\":\"58ec7abbb78e480fc648a7ee2465072bbc7f66ee4b0f057d13c93a6e5b0534d8\",\"expires_at\":1763071445}'),
(464, 76, 'refresh_tokens', '[{\"hash\":\"d6f6a618019d49320bd8433aa86ea34b2538b7510d1b0eed2282803cdbbbd4dd\",\"expires_at\":1764194645}]'),
(465, 77, 'nip_pramuka', '9900000014'),
(466, 77, 'alamat_lengkap', 'Jl. Kenanga No. 14'),
(467, 77, 'tanggal_lahir', '1990-04-14'),
(468, 77, 'tingkat_keanggotaan', 'KWARDA'),
(469, 77, 'kwarda_id', '1'),
(470, 77, 'email_verify_token', '{\"token\":\"dce7a7cff557e7a3b6e04849ee8d83521fd1500c161e5eb85c0e391a58aaac2f\",\"expires_at\":1763071446}'),
(471, 77, 'refresh_tokens', '[{\"hash\":\"f33649bd07105f133061d09fe2327da50299aede6cb42a25985c1cdf908fdbe4\",\"expires_at\":1764194646}]'),
(472, 78, 'nip_pramuka', '9900000015'),
(473, 78, 'alamat_lengkap', 'Jl. Kenanga No. 15'),
(474, 78, 'tanggal_lahir', '1990-04-15'),
(475, 78, 'tingkat_keanggotaan', 'KWARDA'),
(476, 78, 'kwarda_id', '1'),
(477, 78, 'email_verify_token', '{\"token\":\"dd4d4118d02498ea22f1cf544a45303272464302a15768a8060dc31a91423477\",\"expires_at\":1763071446}'),
(478, 78, 'refresh_tokens', '[{\"hash\":\"15a01e6418a0fa55e7f76f9f2b38536f58844f12c49718f0e0b28dbeb63ecb76\",\"expires_at\":1764194647}]'),
(479, 79, 'nip_pramuka', '9900000016'),
(480, 79, 'alamat_lengkap', 'Jl. Kenanga No. 16'),
(481, 79, 'tanggal_lahir', '1990-04-16'),
(482, 79, 'tingkat_keanggotaan', 'KWARDA'),
(483, 79, 'kwarda_id', '1'),
(484, 79, 'email_verify_token', '{\"token\":\"b4a95665a9624835b8f58c3e961f14148a2ba1f9735e96bce3be04af6ece40cb\",\"expires_at\":1763071447}'),
(485, 79, 'refresh_tokens', '[{\"hash\":\"d7486091ad1356e02e5bd4e6547fb5711b25376a9ad43e6e047c00600464cf1b\",\"expires_at\":1764194647}]'),
(486, 80, 'nip_pramuka', '9900000017'),
(487, 80, 'alamat_lengkap', 'Jl. Kenanga No. 17'),
(488, 80, 'tanggal_lahir', '1990-04-17'),
(489, 80, 'tingkat_keanggotaan', 'KWARDA'),
(490, 80, 'kwarda_id', '1'),
(491, 80, 'email_verify_token', '{\"token\":\"caa05bce921b5dafea2daaf34a804cd4a0994b994a37d6e7bc66dd3aeb32984d\",\"expires_at\":1763071448}'),
(492, 80, 'refresh_tokens', '[{\"hash\":\"e48fa758f418175082780ea97d4e533bed7275fde43a80d68b28d04fa683ea0a\",\"expires_at\":1764194648}]'),
(493, 81, 'nip_pramuka', '9900000018'),
(494, 81, 'alamat_lengkap', 'Jl. Kenanga No. 18'),
(495, 81, 'tanggal_lahir', '1990-04-18'),
(496, 81, 'tingkat_keanggotaan', 'KWARDA'),
(497, 81, 'kwarda_id', '1'),
(498, 81, 'email_verify_token', '{\"token\":\"389cab805a880d3f41362a8a00b2433d253334c1ca991f5a0fc6fa40b3a0fa18\",\"expires_at\":1763071449}'),
(499, 81, 'refresh_tokens', '[{\"hash\":\"6d773cf710ec956e7d8aeee28ab17bfc49e5f0faa3c23b13383ee92a65e143da\",\"expires_at\":1764194649}]'),
(500, 82, 'nip_pramuka', '9900000019'),
(501, 82, 'alamat_lengkap', 'Jl. Kenanga No. 19'),
(502, 82, 'tanggal_lahir', '1990-04-19'),
(503, 82, 'tingkat_keanggotaan', 'KWARDA'),
(504, 82, 'kwarda_id', '1'),
(505, 82, 'email_verify_token', '{\"token\":\"1dbcf26b1be9e0482f11c705841a5936bb87a2f72f4cf42195536542152844f6\",\"expires_at\":1763071449}'),
(506, 82, 'refresh_tokens', '[{\"hash\":\"ae0265572bf1c954dbc30a0ad9c75ac9ba2615121182fb385440e1b7c12e0af3\",\"expires_at\":1764194650}]'),
(507, 83, 'nip_pramuka', '9900000020'),
(508, 83, 'alamat_lengkap', 'Jl. Kenanga No. 20'),
(509, 83, 'tanggal_lahir', '1990-04-20'),
(510, 83, 'tingkat_keanggotaan', 'KWARDA'),
(511, 83, 'kwarda_id', '1'),
(512, 83, 'email_verify_token', '{\"token\":\"55665a1a29330f87c9a05664ebd2686f1de7bc2d247c2061a3988683fc392f99\",\"expires_at\":1763071450}'),
(513, 83, 'refresh_tokens', '[{\"hash\":\"68233972179b53cb3333d1bef03bcf8da5ca7e09790d4ed903bccc32f1b262ef\",\"expires_at\":1764194650}]'),
(514, 84, 'nip_pramuka', '9900000021'),
(515, 84, 'alamat_lengkap', 'Jl. Kenanga No. 21'),
(516, 84, 'tanggal_lahir', '1990-04-21'),
(517, 84, 'tingkat_keanggotaan', 'KWARDA'),
(518, 84, 'kwarda_id', '1'),
(519, 84, 'email_verify_token', '{\"token\":\"97d06ca91fad7cee79cd5107b06b6d81c9af4d1a5a6105c541768234adc748f5\",\"expires_at\":1763071451}'),
(520, 84, 'refresh_tokens', '[{\"hash\":\"20add6ae075ea3a83ec0b235b9e49e5b524e3228e94135b0c54ce08c7ba47f99\",\"expires_at\":1764194651}]'),
(521, 85, 'nip_pramuka', '9900000022'),
(522, 85, 'alamat_lengkap', 'Jl. Kenanga No. 22'),
(523, 85, 'tanggal_lahir', '1990-04-22'),
(524, 85, 'tingkat_keanggotaan', 'KWARDA'),
(525, 85, 'kwarda_id', '1'),
(526, 85, 'email_verify_token', '{\"token\":\"7469c8a4800c0236b30e05c35c1eafe83fa4c6d972f2b0829cf2a460f2bd5711\",\"expires_at\":1763071452}'),
(527, 85, 'refresh_tokens', '[{\"hash\":\"297993751dab0ad504a03b0c87433d790914436b49ae0d58ac65febe290f153d\",\"expires_at\":1764194652}]'),
(528, 86, 'nip_pramuka', '9900000023'),
(529, 86, 'alamat_lengkap', 'Jl. Kenanga No. 23'),
(530, 86, 'tanggal_lahir', '1990-04-23'),
(531, 86, 'tingkat_keanggotaan', 'KWARDA'),
(532, 86, 'kwarda_id', '1'),
(533, 86, 'email_verify_token', '{\"token\":\"fa07009f97c2bddbdae5ee121262c510df95c1616b084ebf4daf2d47e6f73109\",\"expires_at\":1763071452}'),
(534, 86, 'refresh_tokens', '[{\"hash\":\"8cd79f6d10e24ed74e89dc36780d7280e79c992ec6501aa6e296df3a0780622b\",\"expires_at\":1764194653}]'),
(535, 87, 'nip_pramuka', '9900000024'),
(536, 87, 'alamat_lengkap', 'Jl. Kenanga No. 24'),
(537, 87, 'tanggal_lahir', '1990-04-24'),
(538, 87, 'tingkat_keanggotaan', 'KWARDA'),
(539, 87, 'kwarda_id', '1'),
(540, 87, 'email_verify_token', '{\"token\":\"310144193d9f6531ffb10af2bb9155fb73a7924cf191465e18905b5ceca01d4d\",\"expires_at\":1763071453}'),
(541, 87, 'refresh_tokens', '[{\"hash\":\"9390741709408a6d1f5ae8d8a186b5f435dd1f956cc0a49eaa4e576c64df4d3c\",\"expires_at\":1764194654}]'),
(542, 88, 'nip_pramuka', '9900000025'),
(543, 88, 'alamat_lengkap', 'Jl. Kenanga No. 25'),
(544, 88, 'tanggal_lahir', '1990-04-25'),
(545, 88, 'tingkat_keanggotaan', 'KWARDA'),
(546, 88, 'kwarda_id', '1'),
(547, 88, 'email_verify_token', '{\"token\":\"a9724088a50f9609598bdd368cd8752f5d996b4efc7c5f03ee1854aad93184da\",\"expires_at\":1763071454}'),
(548, 88, 'refresh_tokens', '[{\"hash\":\"a5357813c6b93bf6bbfdcd985c88b6fe7bdf4bb55d846f44d08b258fc14f4e5e\",\"expires_at\":1764194654}]'),
(549, 89, 'nip_pramuka', '9900000026'),
(550, 89, 'alamat_lengkap', 'Jl. Kenanga No. 26'),
(551, 89, 'tanggal_lahir', '1990-04-26'),
(552, 89, 'tingkat_keanggotaan', 'KWARDA'),
(553, 89, 'kwarda_id', '1'),
(554, 89, 'email_verify_token', '{\"token\":\"21c35daaa66474c4ad1d99e956698c68eba46ce71999cbc6ec9f4a2634f10674\",\"expires_at\":1763071455}'),
(555, 89, 'refresh_tokens', '[{\"hash\":\"c0bcd4c750b244fd9a6b87cf044460b6ea27974bbe81f4280b96dfa5f64c78cb\",\"expires_at\":1764194655}]'),
(556, 90, 'nip_pramuka', '9900000027'),
(557, 90, 'alamat_lengkap', 'Jl. Kenanga No. 27'),
(558, 90, 'tanggal_lahir', '1990-04-27'),
(559, 90, 'tingkat_keanggotaan', 'KWARDA'),
(560, 90, 'kwarda_id', '1'),
(561, 90, 'email_verify_token', '{\"token\":\"afeec3cb07be6c66617aadbaebc541e4c6c52eda82dae69fec85651e6ed59e65\",\"expires_at\":1763071456}'),
(562, 90, 'refresh_tokens', '[{\"hash\":\"ff97fd94c2a97f6a3a67375ac0e56185ae48d552b3c1cd879ecac64d0fe95dcb\",\"expires_at\":1764194656}]'),
(563, 91, 'nip_pramuka', '9900000028'),
(564, 91, 'alamat_lengkap', 'Jl. Kenanga No. 28'),
(565, 91, 'tanggal_lahir', '1990-04-28'),
(566, 91, 'tingkat_keanggotaan', 'KWARDA'),
(567, 91, 'kwarda_id', '1'),
(568, 91, 'email_verify_token', '{\"token\":\"49a7dfd367c543b590311d77379588e331b729c1c6dfb7aa6fdc84ef5fd93697\",\"expires_at\":1763071457}'),
(569, 91, 'refresh_tokens', '[{\"hash\":\"bc5a670d96b9f2ef64c8526791a07e5bbd9b2aced2d5fb309cdf9ebeda84e253\",\"expires_at\":1764194657}]'),
(570, 92, 'nip_pramuka', '9900000029'),
(571, 92, 'alamat_lengkap', 'Jl. Kenanga No. 29'),
(572, 92, 'tanggal_lahir', '1990-04-29'),
(573, 92, 'tingkat_keanggotaan', 'KWARDA'),
(574, 92, 'kwarda_id', '1'),
(575, 92, 'email_verify_token', '{\"token\":\"8ea596f0bd52c3ce91698f2c30ea052806c8b0959819227aac641e26e0011037\",\"expires_at\":1763071458}'),
(576, 92, 'refresh_tokens', '[]'),
(577, 93, 'nip_pramuka', '9900000030'),
(578, 93, 'alamat_lengkap', 'Jl. Kenanga No. 30'),
(579, 93, 'tanggal_lahir', '1990-04-30'),
(580, 93, 'tingkat_keanggotaan', 'KWARDA'),
(581, 93, 'kwarda_id', '1'),
(582, 93, 'email_verify_token', '{\"token\":\"f71dea5ae76ab66f82d1d811bbd58b60833b2977dc52ef868835b0c820b9f832\",\"expires_at\":1763071458}'),
(583, 93, 'refresh_tokens', '[{\"hash\":\"cbd3db791d94319fceb9e368715eb881ef912cddfa867a0aaad8d19486698df3\",\"expires_at\":1764194658},{\"hash\":\"5dc3ba06f708030a738842ac97d6d756dab19a1d78c573670d157790c69b3bb4\",\"expires_at\":1764576885}]'),
(584, 94, 'nama_perusahaan', 'PT Saka Satu'),
(585, 94, 'alamat_perusahaan', 'Jl. Cendana 1'),
(586, 94, 'alamat_gudang', 'Jl. Cendana gudang 1'),
(587, 94, 'telepon_perusahaan', '0211234561'),
(588, 94, 'email_perusahaan', 'corp1@saka.id'),
(589, 94, 'nama_pic', 'Adi Satu'),
(590, 94, 'no_ktp', '3201010101010001'),
(591, 94, 'alamat_pic', 'Jl. Anggrek 1'),
(592, 94, 'telepon_pic', '0812000001'),
(593, 94, 'nib_url', 'null'),
(594, 94, 'npwp_url', 'null'),
(595, 94, 'email_verify_token', '{\"token\":\"a44e98fa2454c0cc6ac3a2874caaffce7c10ba6865611eab758d13016cd3e682\",\"expires_at\":1763071459}'),
(596, 94, 'refresh_tokens', '[]'),
(597, 95, 'nama_perusahaan', 'PT Saka Dua'),
(598, 95, 'alamat_perusahaan', 'Jl. Cendana 2'),
(599, 95, 'alamat_gudang', 'Jl. Cendana gudang 2'),
(600, 95, 'telepon_perusahaan', '0211234562'),
(601, 95, 'email_perusahaan', 'corp2@saka.id'),
(602, 95, 'nama_pic', 'Adi Dua'),
(603, 95, 'no_ktp', '3201010101010002'),
(604, 95, 'alamat_pic', 'Jl. Anggrek 2'),
(605, 95, 'telepon_pic', '0812000002'),
(606, 95, 'nib_url', 'null'),
(607, 95, 'npwp_url', 'null'),
(608, 95, 'email_verify_token', '{\"token\":\"f458feaa59dfd2e90a1ad3ea598d3cd13d3fa392ace9235e47acee120bb42ed9\",\"expires_at\":1763071460}'),
(609, 95, 'refresh_tokens', '[{\"hash\":\"eb03f7dc27b64e447f28d459a33db5ed127799665d20742b426a6ec8ccb37f2d\",\"expires_at\":1764194660}]'),
(610, 96, 'nama_perusahaan', 'PT Saka Tiga'),
(611, 96, 'alamat_perusahaan', 'Jl. Cendana 3'),
(612, 96, 'alamat_gudang', 'Jl. Cendana gudang 3'),
(613, 96, 'telepon_perusahaan', '0211234563'),
(614, 96, 'email_perusahaan', 'corp3@saka.id'),
(615, 96, 'nama_pic', 'Adi Tiga'),
(616, 96, 'no_ktp', '3201010101010003'),
(617, 96, 'alamat_pic', 'Jl. Anggrek 3'),
(618, 96, 'telepon_pic', '0812000003'),
(619, 96, 'nib_url', 'null'),
(620, 96, 'npwp_url', 'null'),
(621, 96, 'email_verify_token', '{\"token\":\"558b821f686b40bc66f600a1e590062d0b1bb6626ed450ba4453947f13a97a5b\",\"expires_at\":1763071461}'),
(622, 96, 'refresh_tokens', '[{\"hash\":\"4af513f4363014f9309d3eaf8caba144a0fb619848d990d05181c903c8fd8a6b\",\"expires_at\":1764194662}]'),
(623, 97, 'nama_perusahaan', 'PT Saka Empat'),
(624, 97, 'alamat_perusahaan', 'Jl. Cendana 4'),
(625, 97, 'alamat_gudang', 'Jl. Cendana gudang 4'),
(626, 97, 'telepon_perusahaan', '0211234564'),
(627, 97, 'email_perusahaan', 'corp4@saka.id'),
(628, 97, 'nama_pic', 'Adi Empat'),
(629, 97, 'no_ktp', '3201010101010004'),
(630, 97, 'alamat_pic', 'Jl. Anggrek 4'),
(631, 97, 'telepon_pic', '0812000004'),
(632, 97, 'nib_url', 'null'),
(633, 97, 'npwp_url', 'null'),
(634, 97, 'email_verify_token', '{\"token\":\"99da4ebb59920373239c2ba60acc62cf6b222e095ab4be297f47df56feca997c\",\"expires_at\":1763071463}'),
(635, 97, 'refresh_tokens', '[{\"hash\":\"2716a3112953d2bb1fc66adf0dba99dc0a301de4a48a3238c3d58fb7dd32fdf8\",\"expires_at\":1764194663}]'),
(636, 98, 'nama_perusahaan', 'PT Saka Lima'),
(637, 98, 'alamat_perusahaan', 'Jl. Cendana 5'),
(638, 98, 'alamat_gudang', 'Jl. Cendana gudang 5'),
(639, 98, 'telepon_perusahaan', '0211234565'),
(640, 98, 'email_perusahaan', 'corp5@saka.id'),
(641, 98, 'nama_pic', 'Adi Lima'),
(642, 98, 'no_ktp', '3201010101010005'),
(643, 98, 'alamat_pic', 'Jl. Anggrek 5'),
(644, 98, 'telepon_pic', '0812000005'),
(645, 98, 'nib_url', 'null'),
(646, 98, 'npwp_url', 'null'),
(647, 98, 'email_verify_token', '{\"token\":\"1a9f14f131516263737146fcacbd070efb04049fc7a54e5d4c91b28e848f22e2\",\"expires_at\":1763071464}'),
(648, 98, 'refresh_tokens', '[{\"hash\":\"74aa15141065574a52e1987bd9858d7d1dd169cc095994750728c26da923b238\",\"expires_at\":1764194664}]'),
(649, 99, 'nama_perusahaan', 'PT Saka Enam'),
(650, 99, 'alamat_perusahaan', 'Jl. Cendana 6'),
(651, 99, 'alamat_gudang', 'Jl. Cendana gudang 6'),
(652, 99, 'telepon_perusahaan', '0211234566'),
(653, 99, 'email_perusahaan', 'corp6@saka.id'),
(654, 99, 'nama_pic', 'Adi Enam'),
(655, 99, 'no_ktp', '3201010101010006'),
(656, 99, 'alamat_pic', 'Jl. Anggrek 6'),
(657, 99, 'telepon_pic', '0812000006'),
(658, 99, 'nib_url', 'null'),
(659, 99, 'npwp_url', 'null'),
(660, 99, 'email_verify_token', '{\"token\":\"c183dcc6f3daafb9093f6b0cb0a1d6dbd3909e7fea0cf89d640d2d02bfd879a0\",\"expires_at\":1763071465}'),
(661, 99, 'refresh_tokens', '[{\"hash\":\"0dd4e361c045bc980ae81d697a6e5bc72576297415b2d598d4e3cf3d8eb2c673\",\"expires_at\":1764194666}]'),
(662, 100, 'nama_perusahaan', 'PT Saka Tujuh'),
(663, 100, 'alamat_perusahaan', 'Jl. Cendana 7'),
(664, 100, 'alamat_gudang', 'Jl. Cendana gudang 7'),
(665, 100, 'telepon_perusahaan', '0211234567'),
(666, 100, 'email_perusahaan', 'corp7@saka.id'),
(667, 100, 'nama_pic', 'Adi Tujuh'),
(668, 100, 'no_ktp', '3201010101010007'),
(669, 100, 'alamat_pic', 'Jl. Anggrek 7'),
(670, 100, 'telepon_pic', '0812000007'),
(671, 100, 'nib_url', 'null'),
(672, 100, 'npwp_url', 'null'),
(673, 100, 'email_verify_token', '{\"token\":\"78534add299b06c44d843383e7e8774f78e3188b172db05aa9a9b96956bec807\",\"expires_at\":1763071467}'),
(674, 100, 'refresh_tokens', '[{\"hash\":\"433a03dc625d2ea247b87978f4b9bba0ab1e90f55b0f9faa2849d5ced498ee86\",\"expires_at\":1764194667}]'),
(675, 101, 'nama_perusahaan', 'PT Saka Delapan'),
(676, 101, 'alamat_perusahaan', 'Jl. Cendana 8'),
(677, 101, 'alamat_gudang', 'Jl. Cendana gudang 8'),
(678, 101, 'telepon_perusahaan', '0211234568'),
(679, 101, 'email_perusahaan', 'corp8@saka.id'),
(680, 101, 'nama_pic', 'Adi Delapan'),
(681, 101, 'no_ktp', '3201010101010008'),
(682, 101, 'alamat_pic', 'Jl. Anggrek 8'),
(683, 101, 'telepon_pic', '0812000008'),
(684, 101, 'nib_url', 'null'),
(685, 101, 'npwp_url', 'null'),
(686, 101, 'email_verify_token', '{\"token\":\"cb8705a91f049f05386b40db6e80d9907459c1284597407643d822fcf24f6020\",\"expires_at\":1763071468}'),
(687, 101, 'refresh_tokens', '[{\"hash\":\"3b1ebc09604230ddd17a499d3cb94bf55f44dfdb120114c453d2631047e5579f\",\"expires_at\":1764194668}]'),
(688, 102, 'nama_perusahaan', 'PT Saka Sembilan'),
(689, 102, 'alamat_perusahaan', 'Jl. Cendana 9'),
(690, 102, 'alamat_gudang', 'Jl. Cendana gudang 9'),
(691, 102, 'telepon_perusahaan', '0211234569'),
(692, 102, 'email_perusahaan', 'corp9@saka.id'),
(693, 102, 'nama_pic', 'Adi Sembilan'),
(694, 102, 'no_ktp', '3201010101010009'),
(695, 102, 'alamat_pic', 'Jl. Anggrek 9'),
(696, 102, 'telepon_pic', '0812000009'),
(697, 102, 'nib_url', 'null'),
(698, 102, 'npwp_url', 'null'),
(699, 102, 'email_verify_token', '{\"token\":\"fbfb7e74113fb15814393b7da6b7e851ca0d37d811e13e8ffc9b51ffa257155a\",\"expires_at\":1763071469}'),
(700, 102, 'refresh_tokens', '[{\"hash\":\"4655ce3a00de29e5b07a0c7257146b012ffbff1f3cd234819355ea20f75e77c6\",\"expires_at\":1764194670}]'),
(701, 103, 'nama_perusahaan', 'PT Saka Sepuluh'),
(702, 103, 'alamat_perusahaan', 'Jl. Cendana 10'),
(703, 103, 'alamat_gudang', 'Jl. Cendana gudang 10'),
(704, 103, 'telepon_perusahaan', '0211234570'),
(705, 103, 'email_perusahaan', 'corp10@saka.id'),
(706, 103, 'nama_pic', 'Adi Sepuluh'),
(707, 103, 'no_ktp', '3201010101010010'),
(708, 103, 'alamat_pic', 'Jl. Anggrek 10'),
(709, 103, 'telepon_pic', '0812000010'),
(710, 103, 'nib_url', 'null'),
(711, 103, 'npwp_url', 'null'),
(712, 103, 'email_verify_token', '{\"token\":\"9ce349f7610bbc560583f2e835cd15e77885ae2b4bf138a3769454f34c3c5536\",\"expires_at\":1763071470}'),
(713, 103, 'refresh_tokens', '[{\"hash\":\"eb9baceea91911385e0003afe8e7a1c1341ecc1ec8fb5aa0f3c697b6257290da\",\"expires_at\":1764194671}]'),
(714, 104, 'nama_perusahaan', 'PT Saka Sebelas'),
(715, 104, 'alamat_perusahaan', 'Jl. Cendana 11'),
(716, 104, 'alamat_gudang', 'Jl. Cendana gudang 11'),
(717, 104, 'telepon_perusahaan', '0211234571'),
(718, 104, 'email_perusahaan', 'corp11@saka.id'),
(719, 104, 'nama_pic', 'Adi Sebelas'),
(720, 104, 'no_ktp', '3201010101010011'),
(721, 104, 'alamat_pic', 'Jl. Anggrek 11'),
(722, 104, 'telepon_pic', '0812000011'),
(723, 104, 'nib_url', 'null'),
(724, 104, 'npwp_url', 'null'),
(725, 104, 'email_verify_token', '{\"token\":\"3640b93614a5e280f8edbe9943302f893ce0520e2c91a2560f054b047e529416\",\"expires_at\":1763071471}'),
(726, 104, 'refresh_tokens', '[{\"hash\":\"41c7e60a07da05f6754e373ec8c36655269e52cf1afb4e9be08b1d4a89cf0993\",\"expires_at\":1764194672}]'),
(727, 105, 'nama_perusahaan', 'PT Saka Dua Belas'),
(728, 105, 'alamat_perusahaan', 'Jl. Cendana 12'),
(729, 105, 'alamat_gudang', 'Jl. Cendana gudang 12'),
(730, 105, 'telepon_perusahaan', '0211234572'),
(731, 105, 'email_perusahaan', 'corp12@saka.id'),
(732, 105, 'nama_pic', 'Adi Dua Belas'),
(733, 105, 'no_ktp', '3201010101010012'),
(734, 105, 'alamat_pic', 'Jl. Anggrek 12'),
(735, 105, 'telepon_pic', '0812000012'),
(736, 105, 'nib_url', 'null'),
(737, 105, 'npwp_url', 'null');
INSERT INTO `user_meta` (`id`, `user_id`, `meta_key`, `meta_value`) VALUES
(738, 105, 'email_verify_token', '{\"token\":\"a197f63158e9989dfe97658b11e462e8615c8f86f8ff4656de1f35169d6c50dc\",\"expires_at\":1763071473}'),
(739, 105, 'refresh_tokens', '[{\"hash\":\"d5b18cfc175077916c8a0f01cc655ecd4a24aaa269ea27c342cea54d2a251989\",\"expires_at\":1764194673}]'),
(740, 106, 'nama_perusahaan', 'PT Saka Tiga Belas'),
(741, 106, 'alamat_perusahaan', 'Jl. Cendana 13'),
(742, 106, 'alamat_gudang', 'Jl. Cendana gudang 13'),
(743, 106, 'telepon_perusahaan', '0211234573'),
(744, 106, 'email_perusahaan', 'corp13@saka.id'),
(745, 106, 'nama_pic', 'Adi Tiga Belas'),
(746, 106, 'no_ktp', '3201010101010013'),
(747, 106, 'alamat_pic', 'Jl. Anggrek 13'),
(748, 106, 'telepon_pic', '0812000013'),
(749, 106, 'nib_url', 'null'),
(750, 106, 'npwp_url', 'null'),
(751, 106, 'email_verify_token', '{\"token\":\"31437ee8a70b720da0ff88631a164bf0d539b55275160fa96271bc4a6558a7d3\",\"expires_at\":1763071475}'),
(752, 106, 'refresh_tokens', '[{\"hash\":\"fe5f9d0d905eefff16912c085e01af57c35cb73b9c6b92b3c7422817aa6c45eb\",\"expires_at\":1764194675}]'),
(753, 107, 'nama_perusahaan', 'PT Saka Empat Belas'),
(754, 107, 'alamat_perusahaan', 'Jl. Cendana 14'),
(755, 107, 'alamat_gudang', 'Jl. Cendana gudang 14'),
(756, 107, 'telepon_perusahaan', '0211234574'),
(757, 107, 'email_perusahaan', 'corp14@saka.id'),
(758, 107, 'nama_pic', 'Adi Empat Belas'),
(759, 107, 'no_ktp', '3201010101010014'),
(760, 107, 'alamat_pic', 'Jl. Anggrek 14'),
(761, 107, 'telepon_pic', '0812000014'),
(762, 107, 'nib_url', 'null'),
(763, 107, 'npwp_url', 'null'),
(764, 107, 'email_verify_token', '{\"token\":\"5477d0a573aee5cd12ec7bfe80b8a0fbd23f12fcba34c701a2c08e4644b5d564\",\"expires_at\":1763071476}'),
(765, 107, 'refresh_tokens', '[{\"hash\":\"e222c0d54e282b664afcbe45b79668879f431d236feedf4ecfefd44b361aab3b\",\"expires_at\":1764194676}]'),
(766, 108, 'nama_perusahaan', 'PT Saka Lima Belas'),
(767, 108, 'alamat_perusahaan', 'Jl. Cendana 15'),
(768, 108, 'alamat_gudang', 'Jl. Cendana gudang 15'),
(769, 108, 'telepon_perusahaan', '0211234575'),
(770, 108, 'email_perusahaan', 'corp15@saka.id'),
(771, 108, 'nama_pic', 'Adi Lima Belas'),
(772, 108, 'no_ktp', '3201010101010015'),
(773, 108, 'alamat_pic', 'Jl. Anggrek 15'),
(774, 108, 'telepon_pic', '0812000015'),
(775, 108, 'nib_url', 'null'),
(776, 108, 'npwp_url', 'null'),
(777, 108, 'email_verify_token', '{\"token\":\"2abdf114a58a22de02d2d86103454b2f7bc1941b969c0eb0909913b9ccca3020\",\"expires_at\":1763071477}'),
(778, 108, 'refresh_tokens', '[{\"hash\":\"ef76b0139af8821242b6e3e2eacc5504198b2c1994fd092546512bb64229ba53\",\"expires_at\":1764194678}]'),
(779, 109, 'nama_perusahaan', 'PT Saka Enam Belas'),
(780, 109, 'alamat_perusahaan', 'Jl. Cendana 16'),
(781, 109, 'alamat_gudang', 'Jl. Cendana gudang 16'),
(782, 109, 'telepon_perusahaan', '0211234576'),
(783, 109, 'email_perusahaan', 'corp16@saka.id'),
(784, 109, 'nama_pic', 'Adi Enam Belas'),
(785, 109, 'no_ktp', '3201010101010016'),
(786, 109, 'alamat_pic', 'Jl. Anggrek 16'),
(787, 109, 'telepon_pic', '0812000016'),
(788, 109, 'nib_url', 'null'),
(789, 109, 'npwp_url', 'null'),
(790, 109, 'email_verify_token', '{\"token\":\"1e8492c438db21be4cd3acddb7bf09b851bdfb0211f1579e620bf8597dcce2cf\",\"expires_at\":1763071479}'),
(791, 109, 'refresh_tokens', '[{\"hash\":\"0f6c268263cfb6985f4372226948b0299b0f90d7d582a98fc27d248ca010331e\",\"expires_at\":1764194679}]'),
(792, 110, 'nama_perusahaan', 'PT Saka Tujuh Belas'),
(793, 110, 'alamat_perusahaan', 'Jl. Cendana 17'),
(794, 110, 'alamat_gudang', 'Jl. Cendana gudang 17'),
(795, 110, 'telepon_perusahaan', '0211234577'),
(796, 110, 'email_perusahaan', 'corp17@saka.id'),
(797, 110, 'nama_pic', 'Adi Tujuh Belas'),
(798, 110, 'no_ktp', '3201010101010017'),
(799, 110, 'alamat_pic', 'Jl. Anggrek 17'),
(800, 110, 'telepon_pic', '0812000017'),
(801, 110, 'nib_url', 'null'),
(802, 110, 'npwp_url', 'null'),
(803, 110, 'email_verify_token', '{\"token\":\"3b68b9cd852907c63bd41cf7e2c0bb8abe028450af88f9bcdd19ec68b396535a\",\"expires_at\":1763071480}'),
(804, 110, 'refresh_tokens', '[{\"hash\":\"6da13393c44b960b8f91bf6cc7089f165fee88159434d79965754a6751a7808a\",\"expires_at\":1764194680}]'),
(805, 111, 'nama_perusahaan', 'PT Saka Delapan Belas'),
(806, 111, 'alamat_perusahaan', 'Jl. Cendana 18'),
(807, 111, 'alamat_gudang', 'Jl. Cendana gudang 18'),
(808, 111, 'telepon_perusahaan', '0211234578'),
(809, 111, 'email_perusahaan', 'corp18@saka.id'),
(810, 111, 'nama_pic', 'Adi Delapan Belas'),
(811, 111, 'no_ktp', '3201010101010018'),
(812, 111, 'alamat_pic', 'Jl. Anggrek 18'),
(813, 111, 'telepon_pic', '0812000018'),
(814, 111, 'nib_url', 'null'),
(815, 111, 'npwp_url', 'null'),
(816, 111, 'email_verify_token', '{\"token\":\"52a09edc0d7b784d5053d0f118cb0797bbc29713d06778f3633139ac47e2d03e\",\"expires_at\":1763071481}'),
(817, 111, 'refresh_tokens', '[{\"hash\":\"51f65e3167f3b93ef48787b3b3e6a830addc804bfcc7e70aeedd29607a022c2b\",\"expires_at\":1764194681}]'),
(818, 112, 'nama_perusahaan', 'PT Saka Sembilan Belas'),
(819, 112, 'alamat_perusahaan', 'Jl. Cendana 19'),
(820, 112, 'alamat_gudang', 'Jl. Cendana gudang 19'),
(821, 112, 'telepon_perusahaan', '0211234579'),
(822, 112, 'email_perusahaan', 'corp19@saka.id'),
(823, 112, 'nama_pic', 'Adi Sembilan Belas'),
(824, 112, 'no_ktp', '3201010101010019'),
(825, 112, 'alamat_pic', 'Jl. Anggrek 19'),
(826, 112, 'telepon_pic', '0812000019'),
(827, 112, 'nib_url', 'null'),
(828, 112, 'npwp_url', 'null'),
(829, 112, 'email_verify_token', '{\"token\":\"cb219ed87f024be31629a361fe564d00693cfc3b6238f3c61b6637d2d556aebb\",\"expires_at\":1763071482}'),
(830, 112, 'refresh_tokens', '[{\"hash\":\"aa5b167dbeb77a53dddca310b378d050abf70dfaac4ac098ac899c6200c8aaca\",\"expires_at\":1764194683}]'),
(831, 113, 'nama_perusahaan', 'PT Saka Dua Puluh'),
(832, 113, 'alamat_perusahaan', 'Jl. Cendana 20'),
(833, 113, 'alamat_gudang', 'Jl. Cendana gudang 20'),
(834, 113, 'telepon_perusahaan', '0211234580'),
(835, 113, 'email_perusahaan', 'corp20@saka.id'),
(836, 113, 'nama_pic', 'Adi Dua Puluh'),
(837, 113, 'no_ktp', '3201010101010020'),
(838, 113, 'alamat_pic', 'Jl. Anggrek 20'),
(839, 113, 'telepon_pic', '0812000020'),
(840, 113, 'nib_url', 'null'),
(841, 113, 'npwp_url', 'null'),
(842, 113, 'email_verify_token', '{\"token\":\"7decbe49fc4094254449e8f2b9b8747567c73548d2506d2750da12b7f4281958\",\"expires_at\":1763071484}'),
(843, 113, 'refresh_tokens', '[{\"hash\":\"da1ce5e58afa946cad382de10b362747f76a07db228a0538f68e25f37b8822e4\",\"expires_at\":1764194684}]'),
(844, 114, 'nama_perusahaan', 'PT Saka Dua Puluh Satu'),
(845, 114, 'alamat_perusahaan', 'Jl. Cendana 21'),
(846, 114, 'alamat_gudang', 'Jl. Cendana gudang 21'),
(847, 114, 'telepon_perusahaan', '0211234581'),
(848, 114, 'email_perusahaan', 'corp21@saka.id'),
(849, 114, 'nama_pic', 'Adi Dua Puluh Satu'),
(850, 114, 'no_ktp', '3201010101010021'),
(851, 114, 'alamat_pic', 'Jl. Anggrek 21'),
(852, 114, 'telepon_pic', '0812000021'),
(853, 114, 'nib_url', 'null'),
(854, 114, 'npwp_url', 'null'),
(855, 114, 'email_verify_token', '{\"token\":\"738aa827c29acc6c74a42e58ad911f7b6a1efaa4eeebfa784b6185e2adcaf800\",\"expires_at\":1763071485}'),
(856, 114, 'refresh_tokens', '[{\"hash\":\"4a6bf7bc3d2c31e3b9ac93d373bcedeafeb709f8eae048489c966fc0e34883e8\",\"expires_at\":1764194685}]'),
(857, 115, 'nama_perusahaan', 'PT Saka Dua Puluh Dua'),
(858, 115, 'alamat_perusahaan', 'Jl. Cendana 22'),
(859, 115, 'alamat_gudang', 'Jl. Cendana gudang 22'),
(860, 115, 'telepon_perusahaan', '0211234582'),
(861, 115, 'email_perusahaan', 'corp22@saka.id'),
(862, 115, 'nama_pic', 'Adi Dua Puluh Dua'),
(863, 115, 'no_ktp', '3201010101010022'),
(864, 115, 'alamat_pic', 'Jl. Anggrek 22'),
(865, 115, 'telepon_pic', '0812000022'),
(866, 115, 'nib_url', 'null'),
(867, 115, 'npwp_url', 'null'),
(868, 115, 'email_verify_token', '{\"token\":\"935e5269e46911d8fc0994ce149e249a1c842238ab8e4f446d03fff6aa70e08d\",\"expires_at\":1763071486}'),
(869, 115, 'refresh_tokens', '[{\"hash\":\"118c5fa287867569772b13ce76ff402aad27eab56276c621f15fd5f7a74e5b93\",\"expires_at\":1764194687}]'),
(870, 116, 'nama_perusahaan', 'PT Saka Dua Puluh Tiga'),
(871, 116, 'alamat_perusahaan', 'Jl. Cendana 23'),
(872, 116, 'alamat_gudang', 'Jl. Cendana gudang 23'),
(873, 116, 'telepon_perusahaan', '0211234583'),
(874, 116, 'email_perusahaan', 'corp23@saka.id'),
(875, 116, 'nama_pic', 'Adi Dua Puluh Tiga'),
(876, 116, 'no_ktp', '3201010101010023'),
(877, 116, 'alamat_pic', 'Jl. Anggrek 23'),
(878, 116, 'telepon_pic', '0812000023'),
(879, 116, 'nib_url', 'null'),
(880, 116, 'npwp_url', 'null'),
(881, 116, 'email_verify_token', '{\"token\":\"8e4ea2415f174b15d908d62668f06d1b3202a0d3c351ee91240e563851312f2a\",\"expires_at\":1763071488}'),
(882, 116, 'refresh_tokens', '[{\"hash\":\"44c6abee544de53d48334e37efd82107ecdc030dd92244ad27049bb087b566b3\",\"expires_at\":1764194688}]'),
(883, 117, 'nama_perusahaan', 'PT Saka Dua Puluh Empat'),
(884, 117, 'alamat_perusahaan', 'Jl. Cendana 24'),
(885, 117, 'alamat_gudang', 'Jl. Cendana gudang 24'),
(886, 117, 'telepon_perusahaan', '0211234584'),
(887, 117, 'email_perusahaan', 'corp24@saka.id'),
(888, 117, 'nama_pic', 'Adi Dua Puluh Empat'),
(889, 117, 'no_ktp', '3201010101010024'),
(890, 117, 'alamat_pic', 'Jl. Anggrek 24'),
(891, 117, 'telepon_pic', '0812000024'),
(892, 117, 'nib_url', 'null'),
(893, 117, 'npwp_url', 'null'),
(894, 117, 'email_verify_token', '{\"token\":\"12a97d61d840d610757ed0e0fdbf7d80502f5d55f0dc1e69bf0b842b420432e8\",\"expires_at\":1763071490}'),
(895, 117, 'refresh_tokens', '[{\"hash\":\"eabcd63a9f30aa101f42647236949de8c37cd43780ed5e68a76ba7e4cce8bf46\",\"expires_at\":1764194690}]'),
(896, 118, 'nama_perusahaan', 'PT Saka Dua Puluh Lima'),
(897, 118, 'alamat_perusahaan', 'Jl. Cendana 25'),
(898, 118, 'alamat_gudang', 'Jl. Cendana gudang 25'),
(899, 118, 'telepon_perusahaan', '0211234585'),
(900, 118, 'email_perusahaan', 'corp25@saka.id'),
(901, 118, 'nama_pic', 'Adi Dua Puluh Lima'),
(902, 118, 'no_ktp', '3201010101010025'),
(903, 118, 'alamat_pic', 'Jl. Anggrek 25'),
(904, 118, 'telepon_pic', '0812000025'),
(905, 118, 'nib_url', 'null'),
(906, 118, 'npwp_url', 'null'),
(907, 118, 'email_verify_token', '{\"token\":\"e9cd090efa37b339873547cddc15671feff00032425c614ca58d60c5ba45b259\",\"expires_at\":1763071491}'),
(908, 118, 'refresh_tokens', '[{\"hash\":\"99b20b56d4ebc9a4b4ff82772c3e3daa936ddef89ebe5e25d80198e545c7f9cd\",\"expires_at\":1764194691}]'),
(909, 119, 'nama_perusahaan', 'PT Saka Dua Puluh Enam'),
(910, 119, 'alamat_perusahaan', 'Jl. Cendana 26'),
(911, 119, 'alamat_gudang', 'Jl. Cendana gudang 26'),
(912, 119, 'telepon_perusahaan', '0211234586'),
(913, 119, 'email_perusahaan', 'corp26@saka.id'),
(914, 119, 'nama_pic', 'Adi Dua Puluh Enam'),
(915, 119, 'no_ktp', '3201010101010026'),
(916, 119, 'alamat_pic', 'Jl. Anggrek 26'),
(917, 119, 'telepon_pic', '0812000026'),
(918, 119, 'nib_url', 'null'),
(919, 119, 'npwp_url', 'null'),
(920, 119, 'email_verify_token', '{\"token\":\"cb27714bcb0ce3b1e2dcbdb9292371013b24d9a65c94d877a398969713eace0c\",\"expires_at\":1763071492}'),
(921, 119, 'refresh_tokens', '[{\"hash\":\"087a2d1084b5971a0c0c584f55f5ca2187ab30930d1a699b31deb24c9173b7dc\",\"expires_at\":1764194692}]'),
(922, 120, 'nama_perusahaan', 'PT Saka Dua Puluh Tujuh'),
(923, 120, 'alamat_perusahaan', 'Jl. Cendana 27'),
(924, 120, 'alamat_gudang', 'Jl. Cendana gudang 27'),
(925, 120, 'telepon_perusahaan', '0211234587'),
(926, 120, 'email_perusahaan', 'corp27@saka.id'),
(927, 120, 'nama_pic', 'Adi Dua Puluh Tujuh'),
(928, 120, 'no_ktp', '3201010101010027'),
(929, 120, 'alamat_pic', 'Jl. Anggrek 27'),
(930, 120, 'telepon_pic', '0812000027'),
(931, 120, 'nib_url', 'null'),
(932, 120, 'npwp_url', 'null'),
(933, 120, 'email_verify_token', '{\"token\":\"a6a0baab661fdb2519a4878ae720377a29db8a1d2b70c7239c4eb711ba7fb529\",\"expires_at\":1763071493}'),
(934, 120, 'refresh_tokens', '[{\"hash\":\"21a2f64811738514def5c77618a174c8500027e48ef26092bdf9ce096e18b4cf\",\"expires_at\":1764194694}]'),
(935, 121, 'nama_perusahaan', 'PT Saka Dua Puluh Delapan'),
(936, 121, 'alamat_perusahaan', 'Jl. Cendana 28'),
(937, 121, 'alamat_gudang', 'Jl. Cendana gudang 28'),
(938, 121, 'telepon_perusahaan', '0211234588'),
(939, 121, 'email_perusahaan', 'corp28@saka.id'),
(940, 121, 'nama_pic', 'Adi Dua Puluh Delapan'),
(941, 121, 'no_ktp', '3201010101010028'),
(942, 121, 'alamat_pic', 'Jl. Anggrek 28'),
(943, 121, 'telepon_pic', '0812000028'),
(944, 121, 'nib_url', 'null'),
(945, 121, 'npwp_url', 'null'),
(946, 121, 'email_verify_token', '{\"token\":\"d7bec4cfc97f30d16095cf646973049570e7fd4299495c979f81f63c5fac8db7\",\"expires_at\":1763071495}'),
(947, 121, 'refresh_tokens', '[{\"hash\":\"d65b849b86e727385abda1f3e8142f071140fc3c123b64361853671d4ba8fd07\",\"expires_at\":1764194695}]'),
(948, 122, 'nama_perusahaan', 'PT Saka Dua Puluh Sembilan'),
(949, 122, 'alamat_perusahaan', 'Jl. Cendana 29'),
(950, 122, 'alamat_gudang', 'Jl. Cendana gudang 29'),
(951, 122, 'telepon_perusahaan', '0211234589'),
(952, 122, 'email_perusahaan', 'corp29@saka.id'),
(953, 122, 'nama_pic', 'Adi Dua Puluh Sembilan'),
(954, 122, 'no_ktp', '3201010101010029'),
(955, 122, 'alamat_pic', 'Jl. Anggrek 29'),
(956, 122, 'telepon_pic', '0812000029'),
(957, 122, 'nib_url', 'null'),
(958, 122, 'npwp_url', 'null'),
(959, 122, 'email_verify_token', '{\"token\":\"db48582d3fd9e2d51fffe2d23221adb71c78997703111cfbcb9afcc680c3e707\",\"expires_at\":1763071496}'),
(960, 122, 'refresh_tokens', '[{\"hash\":\"40bddc072c1da9a017748371aa3484e1c29cf7ca05a3e20aaa413ad577325c4e\",\"expires_at\":1764194696}]'),
(961, 123, 'nama_perusahaan', 'PT Saka Tiga Puluh'),
(962, 123, 'alamat_perusahaan', 'Jl. Cendana 30'),
(963, 123, 'alamat_gudang', 'Jl. Cendana gudang 30'),
(964, 123, 'telepon_perusahaan', '0211234590'),
(965, 123, 'email_perusahaan', 'corp30@saka.id'),
(966, 123, 'nama_pic', 'Adi Tiga Puluh'),
(967, 123, 'no_ktp', '3201010101010030'),
(968, 123, 'alamat_pic', 'Jl. Anggrek 30'),
(969, 123, 'telepon_pic', '0812000030'),
(970, 123, 'nib_url', 'null'),
(971, 123, 'npwp_url', 'null'),
(972, 123, 'email_verify_token', '{\"token\":\"4a816abd9f99b81b5950d0c66fc63c68c9b100a665d734142281352058ef99f9\",\"expires_at\":1763071497}'),
(973, 123, 'refresh_tokens', '[{\"hash\":\"49714376bd8ae183c2688a71bc88fe05f6c12c87e2894782a2e8603c2c21ed36\",\"expires_at\":1764194698}]'),
(1026, 128, 'nama_perusahaan', 'CV. Demo Mitra Produksi'),
(1027, 128, 'alamat_perusahaan', 'Jl. Industri No. 123, Bandung'),
(1028, 128, 'alamat_gudang', 'Gudang Demo, Jl. Gudang No. 45, Bandung'),
(1029, 128, 'telepon_perusahaan', '+6281234567890'),
(1030, 128, 'email_perusahaan', 'demo@mitraproduksi.com'),
(1031, 128, 'nama_pic', 'PIC Demo Perusahaan'),
(1032, 128, 'no_ktp', '3273012345678901'),
(1033, 128, 'alamat_pic', 'Rumah PIC Demo, Jl. PIC No. 78, Bandung'),
(1034, 128, 'telepon_pic', '+6282123456789'),
(1035, 128, 'nib_url', '/storage/2025/11/User_Story_-_Mitra_1763110695_431531ff21d4b5cf.pdf'),
(1036, 128, 'npwp_url', '/storage/2025/11/User_Story_-_Anggota_1763110695_a2d43b0bdfefb09e.pdf'),
(1037, 128, 'email_verify_token', '{\"token\":\"c23587d8f827af89471af278b07be3453a50afcf21d4a03405469cefe9393935\",\"expires_at\":1763197095}'),
(1038, 128, 'refresh_tokens', '[{\"hash\":\"8d3c35a1792dbfbad7372c40448b8b2f4787e6825f6eed145779735ad80892fa\",\"expires_at\":1764320296}]'),
(1039, 19, 'password_reset_token', '{\"token\":\"cf85519354feba85889332b8ad8636cc629ba042383bfa6ce5087e8a091cbc3a\",\"expires_at\":1768359574}'),
(1040, 129, 'nip_pramuka', 'ANG-2023-001'),
(1041, 129, 'tingkat_keanggotaan', 'GUDEP'),
(1042, 129, 'alamat_lengkap', 'Jl. Anggota No. 10, Surabaya'),
(1043, 129, 'tanggal_lahir', '2000-03-10'),
(1044, 129, 'nik', '3578012345678901'),
(1045, 129, 'kwarda_id', '2'),
(1046, 129, 'email_verify_token', '{\"token\":\"5f68b4e52997e0c7104da2f5ec0c2e72c1b83ec8481596830e0ae3a957574508\",\"expires_at\":1768442476}'),
(1047, 129, 'refresh_tokens', '[{\"hash\":\"68bbdab778588b2cc47d20354fefc0ed121989d05e0ed260c632a0506c25845e\",\"expires_at\":1769565676}]'),
(1048, 130, 'nip_pramuka', 'ANG-2023-001'),
(1049, 130, 'tingkat_keanggotaan', 'GUDEP'),
(1050, 130, 'alamat_lengkap', 'Jl. Anggota No. 10, Surabaya'),
(1051, 130, 'tanggal_lahir', '2000-03-10'),
(1052, 130, 'nik', '3578012345678901'),
(1053, 130, 'kwarda_id', '2'),
(1054, 130, 'email_verify_token', '{\"token\":\"5ce41ad10a417b0c70b71c9a6aca1a4019bd876ee3e5153f541418416f785788\",\"expires_at\":1768442498}'),
(1055, 130, 'refresh_tokens', '[{\"hash\":\"585581d249f548e834e879b08216f00e2a6c543d7370eba81ee0bb9e9992b598\",\"expires_at\":1769565698},{\"hash\":\"06eab35713dcb86aa5f207596c28d0e1b20faab0ef5214b8faeb85d56d093acb\",\"expires_at\":1769675074}]'),
(1056, 131, 'nip_pramuka', 'ANG-2023-001'),
(1057, 131, 'tingkat_keanggotaan', 'NON-PRAMUKA'),
(1058, 131, 'alamat_lengkap', 'Jl. Anggota No. 10, Surabaya'),
(1059, 131, 'tanggal_lahir', '2000-03-10'),
(1060, 131, 'nik', '3578012345678901'),
(1061, 131, 'kwarda_id', '0'),
(1062, 131, 'email_verify_token', '{\"token\":\"2e169c803b7220dee28bca420009bda5c49d11f7506b9451a4568cf6831a04fe\",\"expires_at\":1768465613}'),
(1063, 131, 'refresh_tokens', '[{\"hash\":\"de985d291b444fb7a1eebc0bc9b9ae9bb1c2332afb2255d268e458c5cffc7f82\",\"expires_at\":1769588813}]'),
(1064, 132, 'alamat_lengkap', 'Jl. Melati No. 5, Depok'),
(1065, 132, 'tanggal_lahir', '1995-08-17'),
(1066, 132, 'nik', '3175012345678902'),
(1067, 132, 'email_verify_token', '{\"token\":\"d8458992435795b6259c5eecfbf43bda4824d3782cec1c2258f87496a8840739\",\"expires_at\":1768816352}'),
(1068, 132, 'refresh_tokens', '[{\"hash\":\"11ab0772de7f50b4f38a552bfdc735f02c32ef9c9b4f1ceab892f85adca2de05\",\"expires_at\":1769939552},{\"hash\":\"a7b4acc25a39be2c02844f621c34d62480d8c8a3d4f0129ab63cacbeb666020a\",\"expires_at\":1769939566},{\"hash\":\"2ee169b86500650c9f8e429d5bdbc38eae43121f2572b38c4d7992b045acab54\",\"expires_at\":1769992990}]'),
(1069, 133, 'alamat_lengkap', 'Jl. Melati No. 5, Depok'),
(1070, 133, 'tanggal_lahir', '1995-08-17'),
(1071, 133, 'nik', '3175012345678902'),
(1072, 133, 'email_verify_token', '{\"token\":\"09a47af62a35e5bc033af6e2eed7ca059480ac89777999a742494c67f34b1ae0\",\"expires_at\":1768819696}'),
(1073, 133, 'refresh_tokens', '[{\"hash\":\"f1c54cc2225c712df2c04c4cfb31de49bf875714a4c355ebb67a540b41e14088\",\"expires_at\":1769942853}]'),
(1074, 134, 'nip_pramuka', 'KWARD-2023-001'),
(1075, 134, 'alamat_lengkap', 'Jl. Kwarda No. 1, Semarang'),
(1076, 134, 'tanggal_lahir', '1980-07-22'),
(1077, 134, 'tingkat_keanggotaan', 'KWARDA'),
(1078, 134, 'nik', '3374012345678901'),
(1079, 134, 'kwarda_id', '2'),
(1080, 134, 'email_verify_token', '{\"token\":\"66c069738b2bd267fb0b366c94465d9b419423e456d3ffd2a5941cbd075cb90b\",\"expires_at\":1768820173}'),
(1081, 134, 'refresh_tokens', '[{\"hash\":\"7700220207af79a3cf2f55ca689f1881a353edd4a441cc40030ed66e76948b65\",\"expires_at\":1769943304}]'),
(1082, 135, 'alamat_lengkap', 'Jl. Melati No. 5, Depok'),
(1083, 135, 'tanggal_lahir', '1995-08-17'),
(1084, 135, 'nik', '3175012345678902'),
(1085, 135, 'email_verify_token', '{\"token\":\"75a4814c6b0e1fbdedc41e12571485c2449364f63fc4c5f06e2be726acf44b69\",\"expires_at\":1768897524}'),
(1086, 135, 'refresh_tokens', '[{\"hash\":\"6e0612ab337d014da9cac63005610d7d40c5358794c0d26a6bb20a99554e4181\",\"expires_at\":1770020666}]'),
(1087, 136, 'alamat_lengkap', 'jl. kjk, 10'),
(1088, 136, 'tanggal_lahir', '1995-08-17'),
(1089, 136, 'nik', '3175012345678902'),
(1091, 136, 'refresh_tokens', '[{\"hash\":\"908556baa4380742b09cfef384a554c40543b44559216bc26efd4dd2193afba9\",\"expires_at\":1770042309}]'),
(1092, 137, 'alamat_lengkap', 'Jl. Melati No. 5, Depok'),
(1093, 137, 'tanggal_lahir', '1995-08-17'),
(1094, 137, 'nik', '3175012345678902'),
(1096, 137, 'refresh_tokens', '[{\"hash\":\"e926c512d06d031851d0a6cde5950f571ac05c8749f8aeaa0492713a5c353fe6\",\"expires_at\":1770045285}]'),
(1097, 138, 'alamat_lengkap', 'Jl. Melati No. 5, Depok'),
(1098, 138, 'tanggal_lahir', '1995-08-17'),
(1100, 138, 'refresh_tokens', '[]'),
(1101, 139, 'alamat_lengkap', 'Jl. Cendana'),
(1102, 139, 'tanggal_lahir', '1996-02-10'),
(1103, 139, 'nik', '3175012345678902'),
(1105, 139, 'refresh_tokens', '[{\"hash\":\"9a570e2b1950eb97572ffeb0d4410997db5b5dce461f2ffe018dbb33017ca4b1\",\"expires_at\":1770863322},{\"hash\":\"df039ed9300eb0ce6584c19959c3c535365d16f515918728254911301f3a772e\",\"expires_at\":1770863434}]'),
(1106, 140, 'alamat_lengkap', 'Jl. Melati No. 5, Depok'),
(1107, 140, 'tanggal_lahir', '1995-08-17'),
(1108, 140, 'nik', '3175012345678902'),
(1109, 140, 'email_verify_token', '{\"token\":\"34e2d7b1ae182adc0c673fb884837568cbdc3a11a0b98c1f07b16994f510b275\",\"expires_at\":1769765848}'),
(1110, 140, 'refresh_tokens', '[{\"hash\":\"74fd37007a2b438f733767b2ed8fcaa113b45b114bd8aa4a3b71f164a6b7f5bf\",\"expires_at\":1770889058}]'),
(1111, 141, 'alamat_lengkap', 'Jl. Melati No. 5, Depok'),
(1112, 141, 'tanggal_lahir', '1995-08-17'),
(1113, 141, 'nik', '3175012345678902'),
(1115, 141, 'refresh_tokens', '[{\"hash\":\"8cc6c15fa802ccc0db9b55a3107d3ac03c1aaebafcbe28b219d9287e2edb78e8\",\"expires_at\":1770889181},{\"hash\":\"55fba94505ea303a61e1f8f2535808932665972ca2b7974b5c8ee350ad6588d6\",\"expires_at\":1770889309}]'),
(1116, 142, 'alamat_lengkap', 'Jl Felesia Kota Bekasi'),
(1117, 142, 'tanggal_lahir', '1996-02-10'),
(1118, 142, 'nik', '3175012345678902'),
(1119, 142, 'email_verify_token', '{\"token\":\"578e677b764ec8ebe40074035765a5fe0df488507e34bdec5724a18407db02a8\",\"expires_at\":1770791747}'),
(1120, 142, 'refresh_tokens', '[{\"hash\":\"10b110795e6a0679321589ed8aeef712187d8495cd781fb4c90ae703dc144f88\",\"expires_at\":1771914927}]'),
(1121, 143, 'nip_pramuka', 'ANG-2023-001'),
(1122, 143, 'tingkat_keanggotaan', 'GUDEP'),
(1123, 143, 'alamat_lengkap', 'Jl. Anggota No. 10, Surabaya'),
(1124, 143, 'tanggal_lahir', '2000-03-10'),
(1125, 143, 'nik', '3578012345678901'),
(1126, 143, 'kwarda_id', '2'),
(1128, 143, 'refresh_tokens', '[{\"hash\":\"54ec81ff101bd8282cb824702a2212ba78e08eb9cf45b9916f6cc8631c9072c5\",\"expires_at\":1771915042}]'),
(1129, 4, 'password_reset_token', '{\"token\":\"d405d37f4e84fbe008c48e876fe5715f55f37418bf410b494e9011feab4dfe9a\",\"expires_at\":1770780900}'),
(1130, 144, 'nip_pramuka', 'ANG-2023-050'),
(1131, 144, 'tingkat_keanggotaan', 'KWARCAB'),
(1132, 144, 'alamat_lengkap', 'JL. NOER ALI BEKASI'),
(1133, 144, 'tanggal_lahir', '1990-03-10'),
(1134, 144, 'nik', '3578012345678000'),
(1135, 144, 'kwarda_id', '2'),
(1136, 144, 'email_verify_token', '{\"token\":\"2bec0178f6117ff8b3f93f98205c8d51c947493cb0b214a2821f6786bb90f283\",\"expires_at\":1771404586}'),
(1137, 144, 'refresh_tokens', '[{\"hash\":\"a04c490672671caeb14f56d9877d3091a5acc5d40b5cdf3e1ef89a13724e85a3\",\"expires_at\":1772527786}]');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `activity_log`
--
ALTER TABLE `activity_log`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `object_type` (`object_type`),
  ADD KEY `object_id` (`object_id`);

--
-- Indeks untuk tabel `bidding`
--
ALTER TABLE `bidding`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_bidding_kode` (`kode_bidding`),
  ADD KEY `idx_bidding_kga_id` (`kga_id`),
  ADD KEY `idx_bidding_kwarda_id` (`kwarda_id`),
  ADD KEY `idx_bidding_status` (`status`),
  ADD KEY `idx_bidding_order_id` (`order_id`) USING BTREE;

--
-- Indeks untuk tabel `bidding_offer`
--
ALTER TABLE `bidding_offer`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_bo_bidding_id` (`bidding_id`),
  ADD KEY `idx_bo_mitra_id` (`mitra_id`),
  ADD KEY `idx_bo_status` (`status`);

--
-- Indeks untuk tabel `kwarda`
--
ALTER TABLE `kwarda`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `kode_kwarda` (`kode_kwarda`),
  ADD KEY `status` (`status`);

--
-- Indeks untuk tabel `media`
--
ALTER TABLE `media`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_uploaded_by` (`uploaded_by`),
  ADD KEY `idx_mime_type` (`mime_type`);

--
-- Indeks untuk tabel `options`
--
ALTER TABLE `options`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `option_name` (`option_name`),
  ADD KEY `autoload` (`autoload`);

--
-- Indeks untuk tabel `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_transactions_code` (`code`),
  ADD KEY `idx_transactions_user_id` (`user_id`),
  ADD KEY `idx_transactions_kwarda_id` (`kwarda_id`),
  ADD KEY `idx_transactions_payment_status` (`payment_status`),
  ADD KEY `idx_transactions_status` (`status`),
  ADD KEY `idx_transactions_type` (`type`);

--
-- Indeks untuk tabel `order_item`
--
ALTER TABLE `order_item`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_ti_product_id` (`product_id`),
  ADD KEY `idx_ti_transaction_id` (`order_id`) USING BTREE;

--
-- Indeks untuk tabel `posts`
--
ALTER TABLE `posts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `post_slug` (`post_slug`),
  ADD KEY `post_type` (`post_type`),
  ADD KEY `post_status` (`post_status`),
  ADD KEY `post_author` (`post_author`);

--
-- Indeks untuk tabel `post_meta`
--
ALTER TABLE `post_meta`
  ADD PRIMARY KEY (`id`),
  ADD KEY `post_id` (`post_id`),
  ADD KEY `meta_key` (`meta_key`);

--
-- Indeks untuk tabel `product`
--
ALTER TABLE `product`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`),
  ADD KEY `type` (`type`),
  ADD KEY `status` (`status`),
  ADD KEY `created_by` (`created_by`);

--
-- Indeks untuk tabel `product_kwarda`
--
ALTER TABLE `product_kwarda`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `product_id` (`product_id`,`kwarda_id`),
  ADD KEY `kwarda_id` (`kwarda_id`),
  ADD KEY `product_id_2` (`product_id`),
  ADD KEY `last_modified_by` (`last_modified_by`);

--
-- Indeks untuk tabel `product_meta`
--
ALTER TABLE `product_meta`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `meta_key` (`meta_key`);

--
-- Indeks untuk tabel `product_mitra`
--
ALTER TABLE `product_mitra`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `product_id` (`product_id`,`mitra_id`),
  ADD KEY `mitra_id` (`mitra_id`),
  ADD KEY `product_id_2` (`product_id`);

--
-- Indeks untuk tabel `product_relationships`
--
ALTER TABLE `product_relationships`
  ADD PRIMARY KEY (`product_id`,`term_taxonomy_id`),
  ADD KEY `term_taxonomy_id` (`term_taxonomy_id`);

--
-- Indeks untuk tabel `project_mitra`
--
ALTER TABLE `project_mitra`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_pm_order_id` (`order_id`),
  ADD KEY `idx_pm_bidding_id` (`bidding_id`),
  ADD KEY `idx_pm_mitra_id` (`mitra_id`),
  ADD KEY `kwarda_id` (`kwarda_id`),
  ADD KEY `idx_pm_status` (`status`,`payment_status`) USING BTREE,
  ADD KEY `idx_pm_code` (`code`);

--
-- Indeks untuk tabel `project_mitra_detail`
--
ALTER TABLE `project_mitra_detail`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_pmd_project_mitra_id` (`project_mitra_id`),
  ADD KEY `idx_pmd_product_id` (`product_id`),
  ADD KEY `idx_pmd_order_id` (`order_id`),
  ADD KEY `idx_pmd_status` (`status`),
  ADD KEY `idx_pmd_kwarda_id` (`kwarda_id`);

--
-- Indeks untuk tabel `record`
--
ALTER TABLE `record`
  ADD PRIMARY KEY (`id`),
  ADD KEY `type` (`type`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `project_id` (`project_id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `kwarda_id` (`kwarda_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indeks untuk tabel `record_meta`
--
ALTER TABLE `record_meta`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_rcmt_record_id` (`record_id`),
  ADD KEY `idx_rcmt_meta_key` (`meta_key`);

--
-- Indeks untuk tabel `terms`
--
ALTER TABLE `terms`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indeks untuk tabel `term_meta`
--
ALTER TABLE `term_meta`
  ADD PRIMARY KEY (`id`),
  ADD KEY `term_id` (`term_id`),
  ADD KEY `meta_key` (`meta_key`);

--
-- Indeks untuk tabel `term_relationships`
--
ALTER TABLE `term_relationships`
  ADD PRIMARY KEY (`object_id`,`term_taxonomy_id`),
  ADD KEY `term_taxonomy_id` (`term_taxonomy_id`);

--
-- Indeks untuk tabel `term_taxonomy`
--
ALTER TABLE `term_taxonomy`
  ADD PRIMARY KEY (`id`),
  ADD KEY `term_id` (`term_id`),
  ADD KEY `taxonomy` (`taxonomy`),
  ADD KEY `parent` (`parent`);

--
-- Indeks untuk tabel `transactions`
--
ALTER TABLE `transactions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `code` (`code`),
  ADD KEY `idx_type` (`type`),
  ADD KEY `idx_user_id` (`user_id`),
  ADD KEY `idx_user_verif_id` (`user_verif_id`),
  ADD KEY `idx_status` (`status`),
  ADD KEY `idx_order_id` (`order_id`),
  ADD KEY `idx_project_id` (`project_id`),
  ADD KEY `idx_created_at` (`created_at`);

--
-- Indeks untuk tabel `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `user_login` (`user_login`),
  ADD UNIQUE KEY `user_email` (`user_email`),
  ADD KEY `role` (`role`),
  ADD KEY `user_status` (`user_status`),
  ADD KEY `kwarda_id` (`kwarda_id`),
  ADD KEY `approved_by` (`approved_by`);

--
-- Indeks untuk tabel `user_meta`
--
ALTER TABLE `user_meta`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `meta_key` (`meta_key`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `activity_log`
--
ALTER TABLE `activity_log`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT untuk tabel `bidding`
--
ALTER TABLE `bidding`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT untuk tabel `bidding_offer`
--
ALTER TABLE `bidding_offer`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT untuk tabel `kwarda`
--
ALTER TABLE `kwarda`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT untuk tabel `media`
--
ALTER TABLE `media`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT untuk tabel `options`
--
ALTER TABLE `options`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT untuk tabel `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT untuk tabel `order_item`
--
ALTER TABLE `order_item`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=37;

--
-- AUTO_INCREMENT untuk tabel `posts`
--
ALTER TABLE `posts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT untuk tabel `post_meta`
--
ALTER TABLE `post_meta`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT untuk tabel `product`
--
ALTER TABLE `product`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT untuk tabel `product_kwarda`
--
ALTER TABLE `product_kwarda`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT untuk tabel `product_meta`
--
ALTER TABLE `product_meta`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT untuk tabel `product_mitra`
--
ALTER TABLE `product_mitra`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT untuk tabel `project_mitra`
--
ALTER TABLE `project_mitra`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT untuk tabel `project_mitra_detail`
--
ALTER TABLE `project_mitra_detail`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT untuk tabel `record`
--
ALTER TABLE `record`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT untuk tabel `record_meta`
--
ALTER TABLE `record_meta`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT untuk tabel `terms`
--
ALTER TABLE `terms`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT untuk tabel `term_meta`
--
ALTER TABLE `term_meta`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT untuk tabel `term_taxonomy`
--
ALTER TABLE `term_taxonomy`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT untuk tabel `transactions`
--
ALTER TABLE `transactions`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=40;

--
-- AUTO_INCREMENT untuk tabel `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=145;

--
-- AUTO_INCREMENT untuk tabel `user_meta`
--
ALTER TABLE `user_meta`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1138;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `activity_log`
--
ALTER TABLE `activity_log`
  ADD CONSTRAINT `activity_log_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Ketidakleluasaan untuk tabel `bidding`
--
ALTER TABLE `bidding`
  ADD CONSTRAINT `fk_bidding_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`);

--
-- Ketidakleluasaan untuk tabel `bidding_offer`
--
ALTER TABLE `bidding_offer`
  ADD CONSTRAINT `fk_bo_bidding` FOREIGN KEY (`bidding_id`) REFERENCES `bidding` (`id`),
  ADD CONSTRAINT `fk_bo_mitra` FOREIGN KEY (`mitra_id`) REFERENCES `users` (`id`);

--
-- Ketidakleluasaan untuk tabel `media`
--
ALTER TABLE `media`
  ADD CONSTRAINT `fk_media_user` FOREIGN KEY (`uploaded_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Ketidakleluasaan untuk tabel `order_item`
--
ALTER TABLE `order_item`
  ADD CONSTRAINT `fk_ti_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  ADD CONSTRAINT `fk_ti_product` FOREIGN KEY (`product_id`) REFERENCES `product` (`id`);

--
-- Ketidakleluasaan untuk tabel `posts`
--
ALTER TABLE `posts`
  ADD CONSTRAINT `posts_ibfk_1` FOREIGN KEY (`post_author`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Ketidakleluasaan untuk tabel `post_meta`
--
ALTER TABLE `post_meta`
  ADD CONSTRAINT `post_meta_ibfk_1` FOREIGN KEY (`post_id`) REFERENCES `posts` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `product`
--
ALTER TABLE `product`
  ADD CONSTRAINT `product_ibfk_1` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Ketidakleluasaan untuk tabel `product_kwarda`
--
ALTER TABLE `product_kwarda`
  ADD CONSTRAINT `product_kwarda_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `product` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `product_kwarda_ibfk_2` FOREIGN KEY (`kwarda_id`) REFERENCES `kwarda` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `product_kwarda_ibfk_3` FOREIGN KEY (`last_modified_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Ketidakleluasaan untuk tabel `product_meta`
--
ALTER TABLE `product_meta`
  ADD CONSTRAINT `product_meta_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `product` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `product_mitra`
--
ALTER TABLE `product_mitra`
  ADD CONSTRAINT `product_mitra_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `product` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `product_mitra_ibfk_2` FOREIGN KEY (`mitra_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `product_relationships`
--
ALTER TABLE `product_relationships`
  ADD CONSTRAINT `product_relationships_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `product` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `product_relationships_ibfk_2` FOREIGN KEY (`term_taxonomy_id`) REFERENCES `term_taxonomy` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `project_mitra`
--
ALTER TABLE `project_mitra`
  ADD CONSTRAINT `fk_pm_bidding` FOREIGN KEY (`bidding_id`) REFERENCES `bidding` (`id`),
  ADD CONSTRAINT `fk_pm_kwarda` FOREIGN KEY (`kwarda_id`) REFERENCES `kwarda` (`id`),
  ADD CONSTRAINT `fk_pm_mitra` FOREIGN KEY (`mitra_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `fk_pm_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`);

--
-- Ketidakleluasaan untuk tabel `project_mitra_detail`
--
ALTER TABLE `project_mitra_detail`
  ADD CONSTRAINT `fk_pmd_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  ADD CONSTRAINT `fk_pmd_product` FOREIGN KEY (`product_id`) REFERENCES `product` (`id`),
  ADD CONSTRAINT `fk_pmd_project_mitra` FOREIGN KEY (`project_mitra_id`) REFERENCES `project_mitra` (`id`);

--
-- Ketidakleluasaan untuk tabel `record`
--
ALTER TABLE `record`
  ADD CONSTRAINT `fk_record_kwarda` FOREIGN KEY (`kwarda_id`) REFERENCES `kwarda` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_record_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_record_product` FOREIGN KEY (`product_id`) REFERENCES `product` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_record_project_mitra` FOREIGN KEY (`project_id`) REFERENCES `project_mitra` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_record_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Ketidakleluasaan untuk tabel `record_meta`
--
ALTER TABLE `record_meta`
  ADD CONSTRAINT `fk_record_meta_record` FOREIGN KEY (`record_id`) REFERENCES `record` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Ketidakleluasaan untuk tabel `term_meta`
--
ALTER TABLE `term_meta`
  ADD CONSTRAINT `term_meta_ibfk_1` FOREIGN KEY (`term_id`) REFERENCES `terms` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `term_relationships`
--
ALTER TABLE `term_relationships`
  ADD CONSTRAINT `term_relationships_ibfk_1` FOREIGN KEY (`term_taxonomy_id`) REFERENCES `term_taxonomy` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `term_taxonomy`
--
ALTER TABLE `term_taxonomy`
  ADD CONSTRAINT `term_taxonomy_ibfk_1` FOREIGN KEY (`term_id`) REFERENCES `terms` (`id`) ON DELETE CASCADE;

--
-- Ketidakleluasaan untuk tabel `transactions`
--
ALTER TABLE `transactions`
  ADD CONSTRAINT `fk_tg_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_tg_project` FOREIGN KEY (`project_id`) REFERENCES `project_mitra` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_tg_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_tg_user_verif` FOREIGN KEY (`user_verif_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Ketidakleluasaan untuk tabel `user_meta`
--
ALTER TABLE `user_meta`
  ADD CONSTRAINT `user_meta_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
