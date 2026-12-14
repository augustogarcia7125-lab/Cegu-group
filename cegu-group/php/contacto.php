<?php
header('Content-Type: application/json');
require 'config.php';

$data = json_decode(file_get_contents('php://input'), true);

$nombre  = trim($data['nombre'] ?? '');
$email   = trim($data['email'] ?? '');
$mensaje = trim($data['mensaje'] ?? '');

if (empty($nombre) || empty($email) || empty($mensaje)) {
    echo json_encode(["status" => "error", "message" => "Faltan datos."]);
    exit;
}

try {
    $stmt = $pdo->prepare("INSERT INTO mensajes (nombre, email, mensaje) VALUES (?, ?, ?)");
    $stmt->execute([$nombre, $email, $mensaje]);
    
    echo json_encode(["status" => "success", "message" => "Mensaje enviado."]);
} catch (PDOException $e) {
    echo json_encode(["status" => "error", "message" => "Error al guardar."]);
}
?>