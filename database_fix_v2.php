<?php
require_once 'api/connect.php';

echo "Bağlanılan Veritabanı: " . $dbname . "\n";

$sql_commands = [
    "ALTER TABLE settings ADD COLUMN IF NOT EXISTS googleMapsIframe TEXT DEFAULT NULL",
    "ALTER TABLE settings ADD COLUMN IF NOT EXISTS whatsappNumber VARCHAR(20) DEFAULT NULL"
];

foreach ($sql_commands as $sql) {
    try {
        $db->exec($sql);
        echo "KOMUT ÇALIŞTI: $sql\n";
    } catch (PDOException $e) {
        echo "HATA (Sütun muhtemelen zaten var veya başka bir sorun): " . $e->getMessage() . "\n";
    }
}

echo "İşlem tamamlandı. Lütfen sayfayı yenileyip tekrar deneyin.";
?>
