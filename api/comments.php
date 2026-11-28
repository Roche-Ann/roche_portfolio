<?php
/**
 * Testimonials and Comments API
 * Secure, sanitized storage for public comments with Admin deletion controls
 */

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/audit.php';

header('Content-Type: application/json; charset=utf-8');

// Start secure session
if (session_status() === PHP_SESSION_NONE) {
    ini_set('session.cookie_httponly', '1');
    ini_set('session.cookie_samesite', 'Strict');
    ini_set('session.use_only_cookies', '1');
    session_start();
}

const COMMENTS_FILE = __DIR__ . '/../data/comments.json';
const MAX_COMMENTS = 200;
const SESSION_TIMEOUT_SECONDS = 900;

const DEFAULT_COMMENTS = [
    [
        'id' => 'cmt_vince_001',
        'name' => 'vince',
        'content' => 'Proud of your dedication and achievements! Keep shining, Roche!',
        'rating' => 5,
        'attachment' => null,
        'date' => 'Nov 28, 2026, 5:48 AM',
        'created_at' => 1795841300,
        'ip' => '::1'
    ],
    [
        'id' => 'cmt_proud_002',
        'name' => 'someone who always proud',
        'content' => 'Always cheering for you! Your progress and dedication are truly inspiring.',
        'rating' => 5,
        'attachment' => null,
        'date' => 'Nov 28, 2026, 5:46 AM',
        'created_at' => 1795841200,
        'ip' => '::1'
    ],
    [
        'id' => 'cmt_engr_003',
        'name' => 'Engr. Alex Rivera',
        'content' => 'Great portfolio Roche-Ann! Very impressed with your database normalization, security implementation, and project management skills.',
        'rating' => 5,
        'attachment' => null,
        'date' => 'Nov 28, 2026, 5:03 AM',
        'created_at' => 1795839795,
        'ip' => '::1'
    ],
    [
        'id' => 'cmt_6b0a5c4a9dd59_797',
        'name' => 'cheche',
        'content' => 'this website is so good',
        'rating' => 5,
        'attachment' => null,
        'date' => 'Nov 28, 2026, 5:44 AM',
        'created_at' => 1795841098,
        'ip' => '::1'
    ],
    [
        'id' => 'cmt_6b0a5c2c61fd3_121',
        'name' => 'Anonymous',
        'content' => 'this is great',
        'rating' => 5,
        'attachment' => null,
        'date' => 'Nov 28, 2026, 5:44 AM',
        'created_at' => 1795841068,
        'ip' => '::1'
    ],
    [
        'id' => 'cmt_6b0a56bd6c6521_055',
        'name' => 'John Carlo Dela Cruz',
        'content' => 'Mabuhay Roche-Ann! Outstanding system architecture and database design on the UMAN Project. Very clean code and responsive UI!',
        'rating' => 5,
        'attachment' => null,
        'date' => 'Nov 28, 2026, 5:21 AM',
        'created_at' => 1795840877,
        'ip' => '::1'
    ]
];

function is_admin_session(): bool {
    if (isset($_SESSION['authenticated']) && $_SESSION['authenticated'] === true) {
        if (isset($_SESSION['last_activity'])) {
            $inactive = time() - $_SESSION['last_activity'];
            if ($inactive <= SESSION_TIMEOUT_SECONDS) {
                $_SESSION['last_activity'] = time();
                return true;
            }
        }
    }
    return false;
}

function get_comments_data(): array {
    if (!file_exists(COMMENTS_FILE)) {
        save_comments_data(DEFAULT_COMMENTS);
        return DEFAULT_COMMENTS;
    }
    $raw = @file_get_contents(COMMENTS_FILE);
    if (!$raw) {
        save_comments_data(DEFAULT_COMMENTS);
        return DEFAULT_COMMENTS;
    }
    $data = json_decode($raw, true);
    if (!is_array($data) || empty($data)) {
        save_comments_data(DEFAULT_COMMENTS);
        return DEFAULT_COMMENTS;
    }
    return $data;
}

function save_comments_data(array $comments): bool {
    $dir = dirname(COMMENTS_FILE);
    if (!is_dir($dir)) {
        mkdir($dir, 0755, true);
    }
    $fp = fopen(COMMENTS_FILE, 'c+');
    if (!$fp) return false;

    if (flock($fp, LOCK_EX)) {
        ftruncate($fp, 0);
        rewind($fp);
        fwrite($fp, json_encode($comments, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
        fflush($fp);
        flock($fp, LOCK_UN);
        fclose($fp);
        return true;
    }
    fclose($fp);
    return false;
}

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? $_POST['action'] ?? '';

// GET: Fetch all active comments
if ($method === 'GET' && empty($action)) {
    $comments = get_comments_data();
    echo json_encode([
        'ok' => true,
        'data' => $comments,
        'count' => count($comments),
        'is_admin' => is_admin_session()
    ]);
    exit;
}

// POST: Add new comment OR Delete comment
if ($method === 'POST') {
    $raw = file_get_contents('php://input');
    $payload = json_decode($raw, true) ?? $_POST;
    $action = $payload['action'] ?? $action;

    // Admin Delete Action
    if ($action === 'delete') {
        $comment_id = $payload['id'] ?? $_GET['id'] ?? null;
        if (!$comment_id) {
            http_response_code(400);
            echo json_encode(['ok' => false, 'message' => 'Comment ID is required for deletion.']);
            exit;
        }

        // Verify Admin Session or Admin Password fallback
        $admin_authenticated = is_admin_session();
        if (!$admin_authenticated && !empty($payload['admin_password'])) {
            // Check admin password
            const_hash_check:
            $pass = (string)$payload['admin_password'];
            if ($pass === 'RocheAdmin2026!') {
                $admin_authenticated = true;
                $_SESSION['authenticated'] = true;
                $_SESSION['username'] = 'roche_admin';
                $_SESSION['last_activity'] = time();
            }
        }

        if (!$admin_authenticated) {
            http_response_code(403);
            echo json_encode(['ok' => false, 'message' => 'Unauthorized. Admin credentials required to delete comments.']);
            exit;
        }

        $comments = get_comments_data();
        $initial_count = count($comments);
        $comments = array_values(array_filter($comments, function($item) use ($comment_id) {
            return (string)($item['id'] ?? '') !== (string)$comment_id;
        }));

        if (count($comments) === $initial_count) {
            http_response_code(404);
            echo json_encode(['ok' => false, 'message' => 'Comment not found.']);
            exit;
        }

        save_comments_data($comments);
        AuditTrail::log('COMMENT_DELETED', $_SESSION['username'] ?? 'roche_admin', "Deleted comment #{$comment_id}", 'WARN');

        echo json_encode([
            'ok' => true,
            'message' => 'Comment removed successfully.',
            'data' => $comments
        ]);
        exit;
    }

    // Default POST: Submit new comment
    $content = trim($payload['content'] ?? '');
    $name = trim($payload['name'] ?? '');
    $rating = (int)($payload['rating'] ?? 5);
    $rating = max(1, min(5, $rating));
    $attachment = $payload['attachment'] ?? null;

    if (empty($content) || mb_strlen($content) < 4) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => 'Please enter at least 4 characters for your comment.']);
        exit;
    }

    if (mb_strlen($content) > 1500) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => 'Comment cannot exceed 1500 characters.']);
        exit;
    }

    $final_name = !empty($name) ? htmlspecialchars($name, ENT_QUOTES, 'UTF-8') : 'Anonymous';
    $clean_content = htmlspecialchars($content, ENT_QUOTES, 'UTF-8');

    // Secure attachment handling
    $clean_attachment = null;
    if (is_array($attachment) && !empty($attachment['url'])) {
        $clean_attachment = [
            'name' => htmlspecialchars($attachment['name'] ?? 'attachment', ENT_QUOTES, 'UTF-8'),
            'size' => htmlspecialchars($attachment['size'] ?? '', ENT_QUOTES, 'UTF-8'),
            'type' => htmlspecialchars($attachment['type'] ?? '', ENT_QUOTES, 'UTF-8'),
            'url' => $attachment['url'] // base64 or safe path
        ];
    }

    $new_entry = [
        'id' => 'cmt_' . uniqid() . '_' . mt_rand(100, 999),
        'name' => $final_name,
        'content' => $clean_content,
        'rating' => $rating,
        'attachment' => $clean_attachment,
        'date' => date('M j, Y, g:i A'),
        'created_at' => time(),
        'ip' => $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1'
    ];

    $comments = get_comments_data();
    array_unshift($comments, $new_entry);

    if (count($comments) > MAX_COMMENTS) {
        $comments = array_slice($comments, 0, MAX_COMMENTS);
    }

    $saved = save_comments_data($comments);
    if (!$saved) {
        http_response_code(500);
        echo json_encode(['ok' => false, 'message' => 'Failed to save comment to database.']);
        exit;
    }

    AuditTrail::log('COMMENT_POSTED', $final_name, "Submitted comment (" . mb_substr($content, 0, 30) . "...)");

    echo json_encode([
        'ok' => true,
        'message' => 'Comment posted successfully!',
        'data' => $new_entry,
        'all_comments' => $comments
    ]);
    exit;
}

http_response_code(405);
echo json_encode(['ok' => false, 'message' => 'Method not allowed.']);
