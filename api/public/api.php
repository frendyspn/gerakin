<?php

declare(strict_types=1);

require __DIR__ . '/../core/helpers.php';

load_env(__DIR__ . '/../../.env');

// Include Composer autoloader for PHPMailer and other dependencies
require __DIR__ . '/../vendor/autoload.php';

spl_autoload_register(function ($class) {
    $prefix = 'App\\';
    $baseDir = dirname(__DIR__) . DIRECTORY_SEPARATOR;
    
    // Check if the class belongs to the App namespace
    if (strncmp($class, $prefix, strlen($prefix)) === 0) {
        $relativeClass = substr($class, strlen($prefix));
        
        // Original case file path
        $originalFile = $baseDir . str_replace('\\', DIRECTORY_SEPARATOR, $relativeClass) . '.php';
        
        // If the original case file doesn't exist, try with lowercase for directory names
        if (!is_file($originalFile)) {
            // Split the path to handle directory vs class name case sensitivity
            $parts = explode('\\', $relativeClass);
            $className = array_pop($parts); // Get the class name (last part)
            $directories = array_map('strtolower', $parts); // Convert directories to lowercase
            $lowercasePath = implode(DIRECTORY_SEPARATOR, $directories) . DIRECTORY_SEPARATOR . $className . '.php';
            $fileToLoad = $baseDir . $lowercasePath;
        } else {
            $fileToLoad = $originalFile;
        }
        
        if (is_file($fileToLoad)) {
            require $fileToLoad;
        }
    }
});

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Authorization, Content-Type');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

date_default_timezone_set('Asia/Jakarta');

use App\Core\App;

$app = new App();
$routes = require __DIR__ . '/../routes/v1.php';
$app->registerRoutes($routes);
$app->run();
