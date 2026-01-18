<?php
// Bu script veritabanına sütunları en temel PHP PDO yöntemiyle ekler.
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "modernainsaat_db";

try {
    $db = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $pass);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "Veritabanına bağlanıldı: $dbname\n";

    // En temel SQL komutlarıyla ekleme yapalım (IF NOT EXISTS kullanmadan, hata verirse dert etmeden)
    
    try {
        $db->exec("ALTER TABLE settings ADD googleMapsIframe TEXT NULL");
        echo "googleMapsIframe eklendi.\n";
    } catch (Exception $e) { echo "Harita sütunu zaten olabilir veya hata: " . $e->getMessage() . "\n"; }

    try {
        $db->exec("ALTER TABLE settings ADD whatsappNumber VARCHAR(20) NULL");
        echo "whatsappNumber eklendi.\n";
    } catch (Exception $e) { echo "WhatsApp sütunu zaten olabilir veya hata: " . $e->getMessage() . "\n"; }

    echo "İşlem bitti.";
} catch (PDOException $e) {
    die("Bağlantı Hatası: " . $e->getMessage());
}
?>
