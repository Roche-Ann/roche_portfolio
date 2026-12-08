<?php
/**
 * Contact Form Handler for Roche-Ann P. Mapait Portfolio (with Symfony Mailer)
 */

require_once __DIR__ . '/api/audit.php';

$autoloadPath = __DIR__ . '/vendor/autoload.php';
if (file_exists($autoloadPath)) {
    require_once $autoloadPath;
}

use Symfony\Component\Mailer\Mailer;
use Symfony\Component\Mailer\Transport;
use Symfony\Component\Mime\Address;
use Symfony\Component\Mime\Email;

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
if (empty($message) || mb_strlen($message) < 2) {
    $errors[] = 'Message content must be at least 2 characters.';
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

// Persist message with file lock (keeps Admin Portal Messages tab in sync)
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

/**
 * Load Symfony Mailer config from api/mail_config.php, .env, or environment variables.
 */
function loadMailConfig(): array {
    $config = [
        'dsn' => getenv('MAILER_DSN') ?: '',
        'from' => getenv('MAIL_FROM') ?: 'roche.mapait@gmail.com',
        'to' => getenv('MAIL_TO') ?: 'roche.mapait@gmail.com',
    ];

    $phpConfigPath = __DIR__ . '/api/mail_config.php';
    if (file_exists($phpConfigPath)) {
        $loaded = require $phpConfigPath;
        if (is_array($loaded)) {
            $config['dsn'] = trim((string)($loaded['dsn'] ?? $config['dsn']));
            $config['from'] = trim((string)($loaded['from'] ?? $config['from']));
            $config['to'] = trim((string)($loaded['to'] ?? $config['to']));
        }
    }

    $envPath = __DIR__ . '/.env';
    if (empty($config['dsn']) && file_exists($envPath)) {
        $lines = @file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        if (is_array($lines)) {
            foreach ($lines as $line) {
                $trimmed = trim($line);
                if ($trimmed === '' || str_starts_with($trimmed, '#') || !str_contains($trimmed, '=')) {
                    continue;
                }
                [$k, $v] = explode('=', $trimmed, 2);
                $k = trim($k);
                $v = trim($v, " \t\n\r\0\x0B\"'");
                if ($k === 'MAILER_DSN' && $v !== '') $config['dsn'] = $v;
                if ($k === 'MAIL_FROM' && $v !== '') $config['from'] = $v;
                if ($k === 'MAIL_TO' && $v !== '') $config['to'] = $v;
            }
        }
    }

    return $config;
}

// Attempt direct email delivery via Symfony Mailer
$mailSent = false;
$mailConfig = loadMailConfig();

if (!empty($mailConfig['dsn']) && class_exists(Mailer::class)) {
    try {
        $transport = Transport::fromDsn($mailConfig['dsn']);
        $mailer = new Mailer($transport);

        $mail = (new Email())
            ->from(new Address($mailConfig['from'], 'Portfolio Contact'))
            ->to($mailConfig['to'])
            ->subject('[Portfolio] ' . $subject)
            ->text(
                "New message from your portfolio:\n\n"
                . "From: {$name} ({$email})\n"
                . "Time: {$new_entry['timestamp']}\n\n"
                . "Message:\n{$message}\n"
            )
            ->html(
                '<div style="font-family:Inter,Arial,sans-serif;max-width:560px;padding:20px;border:1px solid #e5e7eb;border-radius:12px;">'
                . '<h2 style="margin:0 0 12px;color:#22201D;">New Portfolio Message</h2>'
                . '<p style="margin:0 0 6px;color:#55504B;"><strong>From:</strong> ' . htmlspecialchars($name, ENT_QUOTES, 'UTF-8') . ' (' . htmlspecialchars($email, ENT_QUOTES, 'UTF-8') . ')</p>'
                . '<p style="margin:0 0 16px;color:#857D74;font-size:13px;"><strong>Time:</strong> ' . $new_entry['timestamp'] . '</p>'
                . '<div style="padding:14px;background:#F2EFE9;border-radius:8px;color:#22201D;white-space:pre-wrap;">' . nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8')) . '</div>'
                . '</div>'
            );

        if ($email !== 'visitor@rocheannmapait.portfolio') {
            $mail->replyTo($email);
        }

        $mailer->send($mail);
        $mailSent = true;
    } catch (Throwable $e) {
        error_log('Symfony Mailer error: ' . $e->getMessage());
        AuditTrail::log('CONTACT_MAIL_ERROR', $name, 'Symfony Mailer delivery failed', 'WARNING');
    }
}

AuditTrail::log('CONTACT_SUBMIT', $name, "Subject: {$subject} ({$email}) | Mailer: " . ($mailSent ? 'SENT' : 'STORED_ONLY'), 'SUCCESS');

echo json_encode([
    'status' => 'success',
    'mail_sent' => $mailSent,
    'message' => 'Mabuhay! Thank you for reaching out, ' . htmlspecialchars($name, ENT_QUOTES, 'UTF-8') . '. Roche-Ann has received your message safely.',
    'data' => [
        'received_at' => $new_entry['timestamp'],
        'name' => $name,
        'email' => $email,
        'mail_sent' => $mailSent
    ]
]);
