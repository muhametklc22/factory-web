<?php
require_once 'auth.php';

if (isset($_GET['id'])) {
    $id = $_GET['id'];
    try {
        $stmt = $db->prepare("DELETE FROM products WHERE id = ?");
        $stmt->execute([$id]);
        header("Location: projects.php?status=deleted");
    } catch (PDOException $e) {
        header("Location: projects.php?status=error");
    }
}
?>
