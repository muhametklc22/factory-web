<?php
require_once 'connect.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $name = $_POST['name'];
    $email = $_POST['email'];
    $subject = $_POST['subject'] ?? 'Yeni Mesaj';
    $message = $_POST['message'];

    try {
        $stmt = $db->prepare("INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)");
        $stmt->execute([$name, $email, $subject, $message]);
        
        header("Location: ../iletisim.php?status=success");
        exit;
    } catch (PDOException $e) {
        header("Location: ../iletisim.php?status=error");
        exit;
    }
}
?>
