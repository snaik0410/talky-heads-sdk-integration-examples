<?php
/**
 * Minimal PHP entry point that serves the avatar page
 * and proxies TTS / asset-token requests.
 *
 * Adapted from the Laravel examples in the Talky Heads SDK docs.
 */

$requestUri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// ---------- TTS proxy ----------
if ($requestUri === '/api/tts' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $backendUrl = getenv('BACKEND_URL') ?: 'https://your-backend.example.com';
    $apiKey     = getenv('TALKING_HEAD_API_KEY') ?: '';

    $body = file_get_contents('php://input');

    $ch = curl_init("{$backendUrl}/api/tts");
    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => $body,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER     => [
            'Content-Type: application/json',
            "X-API-Key: {$apiKey}",
        ],
    ]);
    $response   = curl_exec($ch);
    $statusCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $contentType = curl_getinfo($ch, CURLINFO_CONTENT_TYPE);
    curl_close($ch);

    http_response_code($statusCode);
    header("Content-Type: {$contentType}");
    echo $response;
    exit;
}

// ---------- Asset-token proxy ----------
if ($requestUri === '/api/asset-token' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $backendUrl = getenv('BACKEND_URL') ?: 'https://your-backend.example.com';
    $clientId   = getenv('ASSET_TOKEN_CLIENT_ID') ?: '';

    $payload = json_encode(['client_id' => $clientId]);

    $ch = curl_init("{$backendUrl}/api/asset-token");
    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => $payload,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER     => [
            'Content-Type: application/json',
        ],
    ]);
    $response   = curl_exec($ch);
    $statusCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    http_response_code($statusCode);
    header('Content-Type: application/json');
    echo $response;
    exit;
}

// ---------- Serve static assets built by Vite ----------
if (preg_match('#^/assets/#', $requestUri)) {
    $filePath = __DIR__ . $requestUri;
    if (is_file($filePath)) {
        $ext = pathinfo($filePath, PATHINFO_EXTENSION);
        $mimeTypes = [
            'js'  => 'application/javascript',
            'css' => 'text/css',
            'map' => 'application/json',
        ];
        header('Content-Type: ' . ($mimeTypes[$ext] ?? 'application/octet-stream'));
        readfile($filePath);
        exit;
    }
}

// ---------- HTML page (adapted from avatar.blade.php) ----------
$avatarEncryptionKey = getenv('AVATAR_ENCRYPTION_KEY') ?: '';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <title>Avatar — PHP</title>
    <script type="module" src="/assets/avatar-widget.js"></script>
</head>
<body>
    <h1>Support Assistant</h1>

    <div
      id="avatar-host"
      data-avatar-id="Barbara"
      data-encryption-key="<?= htmlspecialchars($avatarEncryptionKey) ?>"
      data-proxy-url="/api"
    ></div>
</body>
</html>
