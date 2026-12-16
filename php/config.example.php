<?php
$host = "TU_HOST_MYSQL";
$db   = "TU_BASE_DE_DATOS";
$user = "TU_USUARIO";
$pass = "TU_CONTRASEÑA";

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Error de conexión: " . $e->getMessage());
}