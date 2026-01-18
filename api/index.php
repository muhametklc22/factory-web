<?php
// index.php - Veri Yönetimi API (Örnek Projeler İçin)
include 'connect.php';

header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];
$request = isset($_GET['req']) ? explode('/', trim($_GET['req'], '/')) : [];
$table = isset($request[0]) ? $request[0] : null;
$id = isset($request[1]) ? (int)$request[1] : null;

if (!$table) {
    echo json_encode(['error' => 'Tablo adı belirtilmedi.']);
    exit;
}

// Güvenli tablo listesi (Whitelist)
$allowedTables = ['products', 'messages', 'users', 'settings', 'menu', 'hero', 'stats', 'about_section', 'testimonials', 'cta'];
if (!in_array($table, $allowedTables)) {
    echo json_encode(['error' => 'Geçersiz tablo.']);
    exit;
}

switch ($method) {
    case 'GET':
        if ($id) {
            $stmt = $db->prepare("SELECT * FROM $table WHERE id = ?");
            $stmt->execute([$id]);
            echo json_encode($stmt->fetch());
        } else {
            $stmt = $db->query("SELECT * FROM $table");
            echo json_encode($stmt->fetchAll());
        }
        break;

    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);
        if (!$data) exit;

        $fields = array_keys($data);
        $placeholders = array_fill(0, count($fields), '?');
        
        $sql = "INSERT INTO $table (" . implode(',', $fields) . ") VALUES (" . implode(',', $placeholders) . ")";
        try {
            $stmt = $db->prepare($sql);
            $stmt->execute(array_values($data));
            echo json_encode(['success' => true, 'id' => $db->lastInsertId()]);
        } catch (Exception $e) {
            echo json_encode(['error' => $e->getMessage()]);
        }
        break;

    case 'PUT':
        if (!$id) {
            // Bulk update for settings/cta/about like single object tables
            $data = json_decode(file_get_contents('php://input'), true);
            if (!$id && in_array($table, ['settings', 'cta', 'about_section'])) {
                $id = 1; // Default ID for single record tables
            }
        }
        
        $data = json_decode(file_get_contents('php://input'), true);
        if (!$data || !$id) exit;

        $sets = [];
        $values = [];
        foreach ($data as $key => $val) {
            if ($key == 'id') continue;
            $sets[] = "$key = ?";
            $values[] = $val;
        }
        $values[] = $id;

        $sql = "UPDATE $table SET " . implode(',', $sets) . " WHERE id = ?";
        try {
            $stmt = $db->prepare($sql);
            $stmt->execute($values);
            echo json_encode(['success' => true]);
        } catch (Exception $e) {
            echo json_encode(['error' => $e->getMessage()]);
        }
        break;

    case 'DELETE':
        if (!$id) exit;
        $stmt = $db->prepare("DELETE FROM $table WHERE id = ?");
        $stmt->execute([$id]);
        echo json_encode(['success' => true]);
        break;
}
?>
