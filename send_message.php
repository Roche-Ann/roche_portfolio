<?php
/**
 * Contact Form Handler for Roche-Ann P. Mapait Portfolio
 */

require_once __DIR__ . '/api/audit.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('X-XSS-Protection: 1; mode=block');

// Allow POST only
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'status' => 'error',
        'message' => 'Method not allowed. Please submit via POST.'
    ]);
    exit;
}

$client_ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
$rate_limit_file = __DIR__ . '/data/contact_rate_limits.json';
$current_time = time();
$ip_attempts = [];

// Rate limiting: max 10 submissions per IP per hour
if (file_exists($rate_limit_file)) {
    $raw_content = @file_get_contents($rate_limit_file);
    $ip_attempts = json_decode($raw_content, true) ?: [];
}

if (isset($ip_attempts[$client_ip])) {
    $ip_attempts[$client_ip] = array_filter(
        $ip_attempts[$client_ip],
        fn($t) => ($current_time - $t) < 3600
    );
} else {
    $ip_attempts[$client_ip] = [];
}

if (count($ip_attempts[$client_ip]) >= 10) {
    http_response_code(429);
    AuditTrail::log('CONTACT_RATE_LIMITED', $client_ip, 'Exceeded 10 submissions per hour', 'BLOCKED');
    echo json_encode([
        'status' => 'error',
        'message' => 'Too many messages sent. Please wait an hour or email directly to roche.mapait@gmail.com'
    ]);
    exit;
}

// Sanitize incoming fields
$name    = isset($_POST['name']) ? trim(strip_tags($_POST['name'])) : '';
$email   = isset($_POST['email']) ? trim(filter_var($_POST['email'], FILTER_SANITIZE_EMAIL)) : '';
$subject = isset($_POST['subject']) ? trim(strip_tags($_POST['subject'])) : 'New Inquiry from Portfolio';
$service = isset($_POST['service']) ? trim(strip_tags($_POST['service'])) : 'General Inquiry';
$message = isset($_POST['message']) ? trim(strip_tags($_POST['message'])) : '';

// Validate inputs
$errors = [];
if (empty($name) || mb_strlen($name) < 2 || mb_strlen($name) > 80) {
    $errors[] = 'Valid full name is required (2-80 characters).';
}
if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'A valid email address is required.';
}
if (empty($subject) || mb_strlen($subject) < 3) {
    $errors[] = 'Subject must be at least 3 characters.';
}
if (empty($message) || mb_strlen($message) < 10) {
    $errors[] = 'Message content must be at least 10 characters.';
}

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode([
        'status' => 'error',
        'message' => implode(' ', $errors),
        'errors' => $errors
    ]);
    exit;
}

// Save rate limit record
$ip_attempts[$client_ip][] = $current_time;
@file_put_contents($rate_limit_file, json_encode($ip_attempts));

// Persist message with file lock
$data_dir = __DIR__ . '/data';
if (!is_dir($data_dir)) {
    mkdir($data_dir, 0755, true);
}

$storage_file = $data_dir . '/messages.json';
$new_entry = [
    'id' => uniqid('msg_', true),
    'timestamp' => date('Y-m-d H:i:s'),
    'name' => htmlspecialchars($name, ENT_QUOTES, 'UTF-8'),
    'email' => htmlspecialchars($email, ENT_QUOTES, 'UTF-8'),
    'subject' => htmlspecialchars($subject, ENT_QUOTES, 'UTF-8'),
    'service' => htmlspecialchars($service, ENT_QUOTES, 'UTF-8'),
    'message' => htmlspecialchars($message, ENT_QUOTES, 'UTF-8'),
    'ip' => $client_ip
];

try {
    $fp = fopen($storage_file, 'c+');
    if ($fp && flock($fp, LOCK_EX)) {
        $raw = '';
        while (!feof($fp)) {
            $raw .= fread($fp, 8192);
        }
        $messages = [];
        if (!empty($raw)) {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                $messages = $decoded;
            }
        }

        array_unshift($messages, $new_entry);
        ftruncate($fp, 0);
        rewind($fp);
        fwrite($fp, json_encode($messages, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
        fflush($fp);
        flock($fp, LOCK_UN);
        fclose($fp);
    }
} catch (Throwable $e) {
    error_log('Message storage error: ' . $e->getMessage());
}

AuditTrail::log('CONTACT_SUBMIT', $name, "Subject: {$subject} ({$email})", 'SUCCESS');

echo json_encode([
    'status' => 'success',
    'message' => 'Mabuhay! Thank you for reaching out, ' . htmlspecialchars($name, ENT_QUOTES, 'UTF-8') . '. Roche-Ann has received your message safely.',
    'data' => [
        'received_at' => $new_entry['timestamp'],
        'name' => $name,
        'email' => $email
    ]
]);
