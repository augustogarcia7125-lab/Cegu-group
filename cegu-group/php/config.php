<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);
$host = "localhost";
$db   = "cegu_db"; // El nombre de la base de datos
$user = "root";    // Tu usuario
$pass = "";        // Tu contraseña

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Error de conexión: " . $e->getMessage());
}
?>