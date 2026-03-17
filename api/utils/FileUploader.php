<?php

declare(strict_types=1);

namespace App\Utils;

use App\Core\Response;

class FileUploader
{
    private string $uploadDir;
    private string $publicPath;
    private int $maxFileSize; // in bytes
    private array $allowedTypes;

    public function __construct(string $uploadDir = '../storage', string $publicPath = '/storage', int $maxFileSize = 5242880, array $allowedTypes = [])
    {
        $this->uploadDir = rtrim($uploadDir, '/');
        $this->publicPath = '/' . trim($publicPath, '/');
        $this->maxFileSize = $maxFileSize;
        $this->allowedTypes = !empty($allowedTypes) 
            ? $allowedTypes 
            : ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
        
        // Ensure the base upload directory exists
        $storagePath = base_path($this->uploadDir);
        if (!is_dir($storagePath)) {
            mkdir($storagePath, 0755, true);
        }
    }

    public function upload(array $file, int $uploadedBy = null): array
    {
        $this->validateFile($file);
        
        $originalName = $file['name'];
        $tempPath = $file['tmp_name'];
        $fileSize = $file['size'];
        $mimeType = $file['type'];
        
        // Generate unique filename
        $extension = $this->getFileExtension($originalName);
        $fileName = $this->generateFileName($originalName);
        $year = date('Y');
        $month = date('m');
        
        // Create storage directory if it doesn't exist
        $storagePath = base_path($this->uploadDir);
        $yearPath = $storagePath . '/' . $year;
        $monthPath = $yearPath . '/' . $month;
        
        if (!is_dir($yearPath)) {
            mkdir($yearPath, 0755, true);
        }
        
        if (!is_dir($monthPath)) {
            mkdir($monthPath, 0755, true);
        }
        
        $filePath = $monthPath . '/' . $fileName . '.' . $extension;
        $relativePath = $this->publicPath . '/' . $year . '/' . $month . '/' . $fileName . '.' . $extension;
        
        if (!move_uploaded_file($tempPath, $filePath)) {
            Response::error('Gagal mengunggah file', 500);
        }
        
        return [
            'file_name' => $originalName,
            'file_path' => $relativePath,
            'mime_type' => $mimeType,
            'file_size' => $fileSize,
            'uploaded_by' => $uploadedBy
        ];
    }
    
    private function validateFile(array $file): void
    {
        if (!isset($file['error']) || is_array($file['error'])) {
            Response::error('Format file tidak valid', 422);
        }
        
        switch ($file['error']) {
            case UPLOAD_ERR_OK:
                break;
            case UPLOAD_ERR_INI_SIZE:
            case UPLOAD_ERR_FORM_SIZE:
                Response::error('File terlalu besar', 422);
                break;
            case UPLOAD_ERR_PARTIAL:
                Response::error('Upload file terputus', 422);
                break;
            case UPLOAD_ERR_NO_FILE:
                Response::error('Tidak ada file diunggah', 422);
                break;
            case UPLOAD_ERR_NO_TMP_DIR:
                Response::error('Folder sementara tidak ditemukan', 500);
                break;
            case UPLOAD_ERR_CANT_WRITE:
                Response::error('Gagal menulis file ke disk', 500);
                break;
            case UPLOAD_ERR_EXTENSION:
                Response::error('Upload file dihentikan oleh ekstensi', 500);
                break;
            default:
                Response::error('Terjadi kesalahan saat upload file', 500);
        }
        
        if ($file['size'] > $this->maxFileSize) {
            Response::error('Ukuran file melebihi batas maksimal (' . $this->formatBytes($this->maxFileSize) . ')', 422);
        }
        
        if (!in_array($file['type'], $this->allowedTypes)) {
            Response::error('Jenis file tidak diizinkan', 422);
        }
    }
    
    private function getFileExtension(string $fileName): string
    {
        $extension = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
        return $extension;
    }
    
    private function generateFileName(string $originalName): string
    {
        $name = pathinfo($originalName, PATHINFO_FILENAME);
        $name = preg_replace('/[^a-zA-Z0-9_-]/', '_', $name);
        $timestamp = time();
        $randomString = bin2hex(random_bytes(8));
        
        return $name . '_' . $timestamp . '_' . $randomString;
    }
    
    private function formatBytes(int $size, int $precision = 2): string
    {
        $units = ['B', 'KB', 'MB', 'GB'];
        
        for ($i = 0; $size > 1024 && $i < count($units) - 1; $i++) {
            $size /= 1024;
        }
        
        return round($size, $precision) . ' ' . $units[$i];
    }
}
