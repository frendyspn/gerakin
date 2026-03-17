# Audit .env Production untuk Shared Hosting

## Temuan audit saat ini

- `APP_ENV=local` sebaiknya diubah ke `production`
- `APP_DEBUG=true` tidak aman untuk production karena error internal bisa bocor ke respons API
- `JWT_SECRET=change-me` wajib diganti dengan secret acak yang kuat
- kredensial mail dan database di `.env` termasuk data sensitif dan tidak boleh dibagikan atau disimpan di tempat publik
- frontend production hanya butuh `VITE_API_URL=/api` di `frontend/.env.production`

## Variabel wajib backend

```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://domainanda.com/api/public/api.php

DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=nama_database_hosting
DB_USERNAME=user_database_hosting
DB_PASSWORD=password_database_hosting

JWT_SECRET=ganti-dengan-random-string-panjang-minimal-32-karakter
JWT_TTL=1209600
JWT_REFRESH_TTL=1209600
```

## Variabel wajib email jika fitur email dipakai

```env
MAIL_DRIVER=smtp
MAIL_HOST=mail.domainanda.com
MAIL_PORT=465
MAIL_USERNAME=no-reply@domainanda.com
MAIL_PASSWORD=ganti-password-email
MAIL_ENCRYPTION=ssl
MAIL_VERIFY_TEMPLATE=mail/templates/verify_email.php

MAIN_EMAIL=no-reply@domainanda.com
MAIN_EMAIL_FALLBACK=no-reply@domainanda.com
MAIL_FROM_NAME=Gerakin
MAIL_FROM_ADDRESS=no-reply@domainanda.com
MAIL_DEBUG=false
```

Jika shared hosting memakai mail bawaan tanpa SMTP, `MAIL_DRIVER` bisa diuji dengan nilai `mail`, tetapi SMTP biasanya lebih stabil dan lebih mudah dilacak error-nya.

## Variabel opsional

- `MAIL_FROM_NAME`
- `MAIL_FROM_ADDRESS`
- `MAIL_DEBUG` dan nilainya harus `false` di production
- `MAIN_EMAIL` direkomendasikan agar konsisten untuk sender, walau kode masih punya fallback

## Variabel frontend production

File: `frontend/.env.production`

```env
VITE_API_URL=/api
```

## Rekomendasi keamanan

- jangan pernah upload `.env` yang berisi kredensial contoh atau default
- rotasi segera password email/database dan `JWT_SECRET` jika pernah tersalin ke chat, repo, atau backup yang tidak aman
- pastikan `.htaccess` memblokir akses langsung ke `.env`
- simpan backup `.env` di luar `public_html` bila panel hosting memungkinkan