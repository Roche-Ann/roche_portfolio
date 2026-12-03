<?php
/**
 * Hobbies Photo Gallery API
 * Public read access for viewers; Admin-authenticated Add & Delete controls
 */

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/audit.php';

header('Content-Type: application/json; charset=utf-8');

if (session_status() === PHP_SESSION_NONE) {
    ini_set('session.cookie_httponly', '1');
    ini_set('session.cookie_samesite', 'Strict');
    ini_set('session.use_only_cookies', '1');
    session_start();
}

const HOBBIES_FILE = __DIR__ . '/../data/hobbies.json';
const HOBBIES_IMG_DIR = __DIR__ . '/../data/hobbies_images';
const MAX_HOBBIES = 100;
const SESSION_TIMEOUT_SECONDS = 900;
const ALLOWED_CATEGORIES = ['Cooking', 'Traveling', 'Gym', 'Hiking'];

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

function get_hobbies_data(): array {
    if (!file_exists(HOBBIES_FILE)) {
        save_hobbies_data([]);
        return [];
    }
    $raw = @file_get_contents(HOBBIES_FILE);
    if (!$raw) return [];
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function save_hobbies_data(array $items): bool {
    $dir = dirname(HOBBIES_FILE);
    if (!is_dir($dir)) {
        @mkdir($dir, 0777, true);
    }
    $fp = @fopen(HOBBIES_FILE, 'c+');
    if (!$fp) return false;

    if (flock($fp, LOCK_EX)) {
        ftruncate($fp, 0);
        rewind($fp);
        fwrite($fp, json_encode($items, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
        fflush($fp);
        flock($fp, LOCK_UN);
        fclose($fp);
        @chmod(HOBBIES_FILE, 0666);
        return true;
    }
    fclose($fp);
    return false;
}

function save_hobby_image(string $data_url, string $item_id): ?string {
    if (!preg_match('/^data:image\/(jpeg|jpg|png|webp|gif);base64,(.+)$/is', $data_url, $matches)) {
        return null;
    }

    $ext = strtolower($matches[1]);
    if ($ext === 'jpeg') $ext = 'jpg';

    $decoded = base64_decode($matches[2], true);
    if ($decoded === false || strlen($decoded) === 0 || strlen($decoded) > 5 * 1024 * 1024) {
        return null;
    }

    if (!is_dir(HOBBIES_IMG_DIR)) {
        if (!@mkdir(HOBBIES_IMG_DIR, 0777, true)) {
            return $data_url;
        }
        @chmod(HOBBIES_IMG_DIR, 0777);
    }

    $filename = $item_id . '.' . $ext;
    $filepath = HOBBIES_IMG_DIR . '/' . $filename;
    if (@file_put_contents($filepath, $decoded) !== false) {
        @chmod($filepath, 0666);
        return './data/hobbies_images/' . $filename;
    }

    return $data_url;
}

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? $_POST['action'] ?? '';

if ($method === 'GET' && empty($action)) {
    $items = get_hobbies_data();
    echo json_encode([
        'ok' => true,
        'data' => $items,
        'count' => count($items),
        'is_admin' => is_admin_session()
    ]);
    exit;
}

if ($method === 'POST') {
    $raw = file_get_contents('php://input');
    $payload = json_decode($raw, true) ?? $_POST;
    $action = $payload['action'] ?? $action;

    if (!is_admin_session()) {
        http_response_code(403);
        echo json_encode(['ok' => false, 'message' => 'Unauthorized. Admin login required.']);
        exit;
    }

    if ($action === 'delete') {
        $item_id = trim((string)($payload['id'] ?? $_GET['id'] ?? ''));
        if ($item_id === '') {
            http_response_code(400);
            echo json_encode(['ok' => false, 'message' => 'Hobby ID is required.']);
            exit;
        }

        $items = get_hobbies_data();
        $deleted_item = null;
        $remaining = [];
        foreach ($items as $item) {
            if ((string)($item['id'] ?? '') === $item_id) {
                $deleted_item = $item;
            } else {
                $remaining[] = $item;
            }
        }

        if (!$deleted_item) {
            http_response_code(404);
            echo json_encode(['ok' => false, 'message' => 'Hobby post not found.']);
            exit;
        }

        if (!empty($deleted_item['image']) && str_starts_with($deleted_item['image'], './data/hobbies_images/')) {
            $local_file = __DIR__ . '/../' . ltrim($deleted_item['image'], './');
            if (file_exists($local_file)) {
                @unlink($local_file);
            }
        }

        save_hobbies_data($remaining);
        AuditTrail::log('HOBBY_DELETED', $_SESSION['username'] ?? 'roche_admin', "Deleted hobby post #{$item_id}", 'WARN');

        echo json_encode([
            'ok' => true,
            'message' => 'Hobby photo deleted.',
            'data' => $remaining
        ]);
        exit;
    }

    if ($action === 'add' || empty($action)) {
        $title = trim((string)($payload['title'] ?? ''));
        $category = trim((string)($payload['category'] ?? 'Cooking'));
        $description = trim((string)($payload['description'] ?? ''));
        $location = trim((string)($payload['location'] ?? ''));
        $date_str = trim((string)($payload['date'] ?? ''));
        $image_raw = trim((string)($payload['image'] ?? ''));

        if ($title === '' || mb_strlen($title) < 2) {
            http_response_code(400);
            echo json_encode(['ok' => false, 'message' => 'Please enter a title (e.g. Cooking Adobo Today).']);
            exit;
        }

        if (mb_strlen($title) > 120) {
            http_response_code(400);
            echo json_encode(['ok' => false, 'message' => 'Title must be 120 characters or less.']);
            exit;
        }

        if (!in_array($category, ALLOWED_CATEGORIES, true)) {
            $category = 'Cooking';
        }

        if (mb_strlen($description) > 360) {
            http_response_code(400);
            echo json_encode(['ok' => false, 'message' => 'Description must be 1–2 short sentences (max 360 characters).']);
            exit;
        }

        if (mb_strlen($location) > 200) {
            $location = mb_substr($location, 0, 200);
        }

        $item_id = 'hob_' . uniqid() . '_' . mt_rand(100, 999);
        $saved_image = save_hobby_image($image_raw, $item_id);
        if (!$saved_image) {
            http_response_code(400);
            echo json_encode(['ok' => false, 'message' => 'Please upload a valid JPG, PNG, or WEBP photo.']);
            exit;
        }

        $formatted_date = $date_str !== ''
            ? htmlspecialchars($date_str, ENT_QUOTES, 'UTF-8')
            : date('M j, Y') . ' • ' . date('g:i A');

        $new_entry = [
            'id' => $item_id,
            'title' => htmlspecialchars($title, ENT_QUOTES, 'UTF-8'),
            'category' => $category,
            'description' => $description !== '' ? htmlspecialchars($description, ENT_QUOTES, 'UTF-8') : '',
            'location' => $location !== '' ? htmlspecialchars($location, ENT_QUOTES, 'UTF-8') : '',
            'date' => $formatted_date,
            'image' => $saved_image,
            'created_at' => time()
        ];

        $items = get_hobbies_data();
        array_unshift($items, $new_entry);

        if (count($items) > MAX_HOBBIES) {
            $items = array_slice($items, 0, MAX_HOBBIES);
        }

        if (!save_hobbies_data($items)) {
            http_response_code(500);
            echo json_encode(['ok' => false, 'message' => 'Failed to save hobby entry.']);
            exit;
        }

        AuditTrail::log('HOBBY_ADDED', $_SESSION['username'] ?? 'roche_admin', "Added hobby post: {$title} ({$category})");

        echo json_encode([
            'ok' => true,
            'message' => 'Hobby photo added!',
            'entry' => $new_entry,
            'data' => $items
        ]);
        exit;
    }
}

http_response_code(405);
echo json_encode(['ok' => false, 'message' => 'Method not allowed.']);
