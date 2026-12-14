<?php
header('Content-Type: application/json');
require 'config.php';

$data = json_decode(file_get_contents('php://input'), true);

$nombre = trim($data['nombre'] ?? '');
$email  = trim($data['email'] ?? '');
$pass   = trim($data['password'] ?? '');

if (empty($nombre) || empty($email) || empty($pass)) {
    echo json_encode(["status" => "error", "message" => "Faltan datos."]);
    exit;
}

$hashed_password = password_hash($pass, PASSWORD_DEFAULT);

try {
    $stmt = $pdo->prepare("INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)");
    $stmt->execute([$nombre, $email, $hashed_password]);
    
    echo json_encode(["status" => "success", "message" => "Usuario registrado con éxito."]);
} catch (PDOException $e) {
    if ($e->getCode() == 23000) {
        echo json_encode(["status" => "error", "message" => "Este correo ya está registrado."]);
    } else {
        echo json_encode(["status" => "error", "message" => "Error en el servidor."]);
    }
}
?>