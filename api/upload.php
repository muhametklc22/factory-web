<?php
// upload.php - Görsel Yükleme Servisi
include 'connect.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['image'])) {
    $uploadDir = '../uploads/';
    
    // Klasör yoksa oluştur
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $file = $_FILES['image'];
    $fileName = time() . '_' . basename($file['name']);
    $targetPath = $uploadDir . $fileName;
    $fileType = strtolower(pathinfo($targetPath, PATHINFO_EXTENSION));

    // Güvenlik kontrolleri
    $allowedTypes = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
    if (!in_array($fileType, $allowedTypes)) {
        echo json_encode(['error' => 'Sadece JPG, JPEG, PNG, GIF ve WEBP dosyaları yüklenebilir.']);
        exit;
    }

    if (move_uploaded_file($file['tmp_name'], $targetPath)) {
        // Proje klasörünü dinamik olarak algıla
        $scriptPath = $_SERVER['SCRIPT_NAME']; // örn: /klasör/api/upload.php
        $projectPath = str_replace('api/upload.php', '', $scriptPath); // örn: /klasör/
        
        $protocol = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? "https" : "http";
        $hostUrl = $protocol . "://" . $_SERVER['HTTP_HOST'] . $projectPath . "uploads/" . $fileName;
        
        echo json_encode([
            'success' => true,
            'url' => $hostUrl,
            'fileName' => $fileName
        ]);
    } else {
        echo json_encode(['error' => 'Dosya yükleme sırasında bir hata oluştu.']);
    }
} else {
    echo json_encode(['error' => 'Geçersiz istek.']);
}
?>
