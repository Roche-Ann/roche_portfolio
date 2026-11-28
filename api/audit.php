<?php
/**
 * Audit Trail Logging & Query API
 */

require_once __DIR__ . '/db.php';

header('Content-Type: application/json; charset=utf-8');

class AuditTrail {
    private static string $log_file = __DIR__ . '/../data/audit_log.json';

    public static function log(string $event, string $user, string $details = '', string $status = 'SUCCESS'): bool {
        $data_dir = dirname(self::$log_file);
        if (!is_dir($data_dir)) {
            mkdir($data_dir, 0755, true);
        }

        $entry = [
            'id' => uniqid('audit_', true),
            'timestamp' => date('Y-m-d H:i:s'),
            'event' => htmlspecialchars($event, ENT_QUOTES, 'UTF-8'),
            'user' => htmlspecialchars($user, ENT_QUOTES, 'UTF-8'),
            'ip' => $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1',
            'user_agent' => substr($_SERVER['HTTP_USER_AGENT'] ?? 'Unknown', 0, 160),
            'status' => $status,
            'details' => htmlspecialchars($details, ENT_QUOTES, 'UTF-8')
        ];

        $fp = fopen(self::$log_file, 'c+');
        if (!$fp) return false;

        try {
            if (flock($fp, LOCK_EX)) {
                $raw = '';
                while (!feof($fp)) {
                    $raw .= fread($fp, 8192);
                }
                $logs = [];
                if (!empty($raw)) {
                    $decoded = json_decode($raw, true);
                    if (is_array($decoded)) {
                        $logs = $decoded;
                    }
                }

                array_unshift($logs, $entry);
                if (count($logs) > 500) {
                    $logs = array_slice($logs, 0, 500);
                }

                ftruncate($fp, 0);
                rewind($fp);
                fwrite($fp, json_encode($logs, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
                fflush($fp);
                flock($fp, LOCK_UN);
                fclose($fp);
                return true;
            }
            fclose($fp);
            return false;
        } catch (Throwable $e) {
            if (is_resource($fp)) {
                flock($fp, LOCK_UN);
                fclose($fp);
            }
            error_log('Audit write error: ' . $e->getMessage());
            return false;
        }
    }

    public static function get_logs(int $limit = 50): array {
        if (!file_exists(self::$log_file)) {
            return [];
        }

        $fp = fopen(self::$log_file, 'r');
        if (!$fp) return [];

        try {
            if (flock($fp, LOCK_SH)) {
                $raw = '';
                while (!feof($fp)) {
                    $raw .= fread($fp, 8192);
                }
                flock($fp, LOCK_UN);
                fclose($fp);

                $decoded = json_decode($raw, true);
                return is_array($decoded) ? array_slice($decoded, 0, $limit) : [];
            }
            fclose($fp);
            return [];
        } catch (Throwable $e) {
            if (is_resource($fp)) {
                fclose($fp);
            }
            return [];
        }
    }
}

// Handle request if called directly
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === 'audit.php') {
    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

    if ($method === 'POST') {
        $raw_input = file_get_contents('php://input');
        $payload = json_decode($raw_input, true) ?? $_POST;

        $action = isset($payload['action']) ? trim($payload['action']) : 'GENERAL_EVENT';
        $user = isset($payload['user']) ? trim($payload['user']) : 'Visitor';
        $details = isset($payload['details']) ? trim($payload['details']) : '';
        $status = isset($payload['status']) ? trim($payload['status']) : 'SUCCESS';

        AuditTrail::log($action, $user, $details, $status);
        echo json_encode(['ok' => true, 'message' => 'Logged']);
        exit;
    }

    if ($method === 'GET') {
        $limit = isset($_GET['limit']) ? min(100, max(5, (int)$_GET['limit'])) : 30;
        $logs = AuditTrail::get_logs($limit);

        echo json_encode([
            'ok' => true,
            'count' => count($logs),
            'logs' => $logs
        ]);
        exit;
    }
}
