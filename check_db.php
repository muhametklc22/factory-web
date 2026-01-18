<?php
require_once 'api/connect.php';

echo "<h2>Veritabanı Yapı Kontrolü</h2>";
try {
    $columns = $db->query("SHOW COLUMNS FROM settings")->fetchAll();
    echo "<table border='1'><tr><th>Sütun</th><th>Tip</th></tr>";
    $existing_columns = [];
    foreach ($columns as $col) {
        echo "<tr><td>{$col['Field']}</td><td>{$col['Type']}</td></tr>";
        $existing_columns[] = $col['Field'];
    }
    echo "</table>";

    $to_add = [
        'googleMapsIframe' => "ALTER TABLE settings ADD googleMapsIframe TEXT DEFAULT NULL",
        'whatsappNumber' => "ALTER TABLE settings ADD whatsappNumber VARCHAR(20) DEFAULT NULL"
    ];

    foreach ($to_add as $col_name => $sql) {
        if (!in_array($col_name, $existing_columns)) {
            $db->exec($sql);
            echo "<p style='color:green'>Eklendi: $col_name</p>";
        } else {
            echo "<p style='color:blue'>Zaten var: $col_name</p>";
        }
    }

} catch (PDOException $e) {
    echo "<p style='color:red'>HATA: " . $e->getMessage() . "</p>";
}
echo "<p><a href='admin/settings.php'>Ayarlara Dön</a></p>";
?>
