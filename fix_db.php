<?php
require_once 'api/connect.php';

try {
    // googleMapsIframe sütununu kontrol et ve yoksa ekle
    $checkMap = $db->query("SHOW COLUMNS FROM settings LIKE 'googleMapsIframe'")->fetch();
    if (!$checkMap) {
        $db->exec("ALTER TABLE settings ADD COLUMN googleMapsIframe TEXT DEFAULT NULL");
        echo "googleMapsIframe eklendi.\n";
    }

    // whatsappNumber sütununu kontrol et ve yoksa ekle
    $checkWA = $db->query("SHOW COLUMNS FROM settings LIKE 'whatsappNumber'")->fetch();
    if (!$checkWA) {
        $db->exec("ALTER TABLE settings ADD COLUMN whatsappNumber VARCHAR(20) DEFAULT NULL");
        echo "whatsappNumber eklendi.\n";
    }

    echo "Veritabanı güncelleme başarılı!";
} catch (PDOException $e) {
    echo "HATA: " . $e->getMessage();
}
?>
