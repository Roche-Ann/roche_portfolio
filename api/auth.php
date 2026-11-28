<?php
/**
 * Authentication and Session Management API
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

const SESSION_TIMEOUT_SECONDS = 900;
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MINUTES = 15;
const ATTEMPTS_FILE = __DIR__ . '/../data/login_attempts.json';

const DEFAULT_ADMIN_USER = 'roche_admin';
const DEFAULT_ADMIN_HASH = '$2y$12$JJceEXJI6Nsms.hnCFuPMuYkGFF/rC84kN3tyzrlrFr/WB/sADzz2';

function get_ip_address(): string {
    return $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
}

function get_login_attempts(string $identifier): array {
    if (!file_exists(ATTEMPTS_FILE)) {
        return ['count' => 0, 'last_attempt' => 0];
    }
    $raw = @file_get_contents(ATTEMPTS_FILE);
    $data = json_decode($raw, true);
    if (!is_array($data)) return ['count' => 0, 'last_attempt' => 0];
    return $data[$identifier] ?? ['count' => 0, 'last_attempt' => 0];
}

function record_login_attempt(string $identifier, bool $is_success): void {
    $dir = dirname(ATTEMPTS_FILE);
    if (!is_dir($dir)) mkdir($dir, 0755, true);

    $fp = fopen(ATTEMPTS_FILE, 'c+');
    if (!$fp) return;

    if (flock($fp, LOCK_EX)) {
        $content = '';
        while (!feof($fp)) $content .= fread($fp, 8192);
        $data = !empty($content) ? json_decode($content, true) : [];
        if (!is_array($data)) $data = [];

        if ($is_success) {
            unset($data[$identifier]);
        } else {
            $prev = $data[$identifier] ?? ['count' => 0, 'last_attempt' => 0];
            $data[$identifier] = [
                'count' => ($prev['count'] ?? 0) + 1,
                'last_attempt' => time()
            ];
        }

        ftruncate($fp, 0);
        rewind($fp);
        fwrite($fp, json_encode($data, JSON_PRETTY_PRINT));
        fflush($fp);
        flock($fp, LOCK_UN);
    }
    fclose($fp);
}

function is_locked_out(string $identifier): bool {
    $info = get_login_attempts($identifier);
    if ($info['count'] >= MAX_FAILED_ATTEMPTS) {
        $elapsed = time() - $info['last_attempt'];
        if ($elapsed < (LOCKOUT_MINUTES * 60)) {
            return true;
        }
        record_login_attempt($identifier, true);
    }
    return false;
}

function check_session_timeout(): bool {
    if (isset($_SESSION['authenticated']) && $_SESSION['authenticated'] === true) {
        if (isset($_SESSION['last_activity'])) {
            $inactive_time = time() - $_SESSION['last_activity'];
            if ($inactive_time > SESSION_TIMEOUT_SECONDS) {
                AuditTrail::log('SESSION_TIMEOUT', $_SESSION['username'] ?? 'admin', 'Auto logout after inactivity', 'NOTICE');
                session_unset();
                session_destroy();
                return false;
            }
        }
        $_SESSION['last_activity'] = time();
        return true;
    }
    return false;
}

$action = $_GET['action'] ?? $_POST['action'] ?? 'check_session';

if ($action === 'login') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        echo json_encode(['ok' => false, 'message' => 'Method not allowed. Use POST.']);
        exit;
    }

    $raw = file_get_contents('php://input');
    $payload = json_decode($raw, true) ?? $_POST;

    $username = trim($payload['username'] ?? '');
    $password = (string)($payload['password'] ?? '');

    if (empty($username) || empty($password)) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => 'Username and password required.']);
        exit;
    }

    $client_ip = get_ip_address();
    $rate_limit_key = "ip_{$client_ip}_{$username}";

    if (is_locked_out($rate_limit_key)) {
        http_response_code(429);
        AuditTrail::log('LOGIN_LOCKED', $username, "Locked out from IP: {$client_ip}", 'SECURITY_ALERT');
        echo json_encode([
            'ok' => false,
            'locked' => true,
            'message' => 'Too many failed attempts. Security lock in place for 15 minutes.'
        ]);
        exit;
    }

    $is_authenticated = false;

    // Check MySQL if available
    if (Database::is_mysql_available()) {
        $res = Database::safe_query(
            "SELECT id, username, password_hash FROM users WHERE username = :u LIMIT 1",
            [':u' => $username]
        );
        if ($res['ok'] && !empty($res['data'])) {
            $user_row = $res['data'][0];
            if (password_verify($password, $user_row['password_hash'])) {
                $is_authenticated = true;
            }
        }
    }

    // Default built-in admin check
    if (!$is_authenticated) {
        if ($username === DEFAULT_ADMIN_USER && password_verify($password, DEFAULT_ADMIN_HASH)) {
            $is_authenticated = true;
        }
    }

    if ($is_authenticated) {
        session_regenerate_id(true);
        $_SESSION['authenticated'] = true;
        $_SESSION['username'] = $username;
        $_SESSION['last_activity'] = time();

        record_login_attempt($rate_limit_key, true);
        AuditTrail::log('LOGIN_SUCCESS', $username, 'Admin logged in', 'SUCCESS');

        echo json_encode([
            'ok' => true,
            'message' => 'Mabuhay! Login successful.',
            'username' => $username,
            'timeout_seconds' => SESSION_TIMEOUT_SECONDS
        ]);
        exit;
    }

    record_login_attempt($rate_limit_key, false);
    $attempts = get_login_attempts($rate_limit_key);
    $remaining = max(0, MAX_FAILED_ATTEMPTS - $attempts['count']);

    AuditTrail::log('LOGIN_FAILURE', $username, "Failed attempt ({$attempts['count']}/5)", 'WARN');

    http_response_code(401);
    echo json_encode([
        'ok' => false,
        'message' => 'Invalid username or password.',
        'remaining_attempts' => $remaining
    ]);
    exit;
}

if ($action === 'logout') {
    $user = $_SESSION['username'] ?? 'admin';
    AuditTrail::log('LOGOUT', $user, 'User logged out', 'SUCCESS');
    session_unset();
    session_destroy();
    echo json_encode(['ok' => true, 'message' => 'Logged out.']);
    exit;
}

if ($action === 'check_session') {
    $is_valid = check_session_timeout();
    echo json_encode([
        'ok' => true,
        'authenticated' => $is_valid,
        'username' => $is_valid ? ($_SESSION['username'] ?? 'admin') : null,
        'remaining_seconds' => $is_valid ? max(0, SESSION_TIMEOUT_SECONDS - (time() - $_SESSION['last_activity'])) : 0
    ]);
    exit;
}
