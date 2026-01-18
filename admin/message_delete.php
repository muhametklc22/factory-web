<?php
require_once 'auth.php';

if (isset($_GET['id'])) {
    $id = $_GET['id'];
    try {
        $stmt = $db->prepare("DELETE FROM messages WHERE id = ?");
        $stmt->execute([$id]);
        header("Location: messages.php?status=deleted");
    } catch (PDOException $e) {
        header("Location: messages.php?status=error");
    }
}
?>
