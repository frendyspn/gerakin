<?php

declare(strict_types=1);

$frontendEntry = __DIR__ . '/frontend/dist/index.html';

if (is_file($frontendEntry)) {
	readfile($frontendEntry);
	return;
}

http_response_code(503);
header('Content-Type: text/plain; charset=utf-8');
echo "Frontend build belum tersedia. Jalankan npm run build di folder frontend sebelum deploy.";
