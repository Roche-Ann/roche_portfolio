<?php
/**
 * Database Connection & Safe Query Handler
 */

header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('X-XSS-Protection: 1; mode=block');

class Database {
    private static ?PDO $instance = null;
    private static bool $mysql_available = false;

    public static function get_connection(): ?PDO {
        if (self::$instance !== null) {
            return self::$instance;
        }

        $host = '127.0.0.1';
        $dbname = 'roche_portfolio_db';
        $user = 'root';
        $pass = '';
        $charset = 'utf8mb4';

        $dsn = "mysql:host={$host};dbname={$dbname};charset={$charset}";
        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
            PDO::ATTR_TIMEOUT            => 3,
        ];

        try {
            self::$instance = new PDO($dsn, $user, $pass, $options);
            self::$mysql_available = true;
            return self::$instance;
        } catch (PDOException $e) {
            error_log('Database notice: ' . $e->getMessage());
            self::$mysql_available = false;
            return null;
        }
    }

    public static function is_mysql_available(): bool {
        if (self::$instance === null) {
            self::get_connection();
        }
        return self::$mysql_available;
    }

    public static function safe_query(string $sql, array $params = []): array {
        $pdo = self::get_connection();
        if (!$pdo) {
            return ['ok' => false, 'error' => 'Database offline'];
        }

        try {
            $stmt = $pdo->prepare($sql);
            $stmt->execute($params);
            $data = $stmt->fetchAll();
            return ['ok' => true, 'data' => $data];
        } catch (PDOException $e) {
            error_log('Query error: ' . $e->getMessage());
            return ['ok' => false, 'error' => 'Query execution failed'];
        }
    }
}
