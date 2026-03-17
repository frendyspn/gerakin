# Deploy Shared Hosting: Frontend Baru + API

Dokumen ini menjelaskan cara deploy proyek agar frontend React baru menjadi root domain dan backend API tetap tersedia di `/api/v1/...`.

## Arsitektur produksi

- Root domain (`/`) disajikan oleh `index.php` di root proyek.
- `index.php` me-render file build React dari `frontend/dist/index.html`.
- Asset build React disajikan dari path `/frontend-assets/...`.
- Endpoint API tetap masuk ke `api/public/api.php` melalui rewrite `/api/v1/...`.

## Build frontend

Jalankan di lokal sebelum upload:

```bash
cd frontend
npm install
npm run build
```

Build production memakai `.env.production` dengan nilai:

```env
VITE_API_URL=/api
```

Artinya frontend production akan memanggil API pada domain yang sama, misalnya:

- `https://domainanda.com/api/v1/auth/login`

## File dan folder yang perlu di-upload

Upload isi proyek ini ke document root hosting, biasanya `public_html/`:

- `.htaccess`
- `index.php`
- `.env`
- `api/`
- `frontend/dist/`
- `storage/`
- file publik root seperti `fav.ico`, `logo.png`, `logo-white.png`

Jika composer tidak tersedia di hosting, pastikan folder berikut ikut ter-upload:

- `api/vendor/`

Yang tidak wajib untuk production runtime:

- `frontend/src/`
- `frontend/node_modules/`
- `dev-router.php`
- `web/home.php` jika frontend lama tidak lagi dipakai

## Path document root

Arahkan domain utama ke folder root proyek ini, yaitu folder yang berisi:

- `.htaccess`
- `index.php`
- `api/`
- `frontend/`

Contoh hasil akhirnya di shared hosting:

```text
public_html/
  .htaccess
  index.php
  .env
  api/
  frontend/
    dist/
      index.html
      frontend-assets/
  storage/
  fav.ico
```

## Perilaku URL setelah deploy

- Frontend baru: `/`
- Route SPA React seperti `/dashboard/product/mitra`: tetap masuk ke frontend baru
- API: `/api/v1/...`

## Checklist server

- PHP 7.4+ aktif
- mod_rewrite aktif
- folder `storage/` writable jika dipakai upload/log
- file `.env` berisi konfigurasi database, JWT, email, dan setting produksi lainnya