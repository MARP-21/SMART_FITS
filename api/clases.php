<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

require_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        // Obtener todas las clases
        $query = "SELECT * FROM clases WHERE activo = 1 ORDER BY nombre";
        $stmt = $db->prepare($query);
        $stmt->execute();
        $clases = $stmt->fetchAll();
        
        echo json_encode($clases);
        break;
        
    case 'POST':
        // Crear nueva clase
        $data = json_decode(file_get_contents("php://input"), true);
        
        $query = "INSERT INTO clases (nombre, duracion, intensidad, descripcion, imagen_url) 
                  VALUES (:nombre, :duracion, :intensidad, :descripcion, :imagen_url)";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':nombre', $data['nombre']);
        $stmt->bindParam(':duracion', $data['duracion']);
        $stmt->bindParam(':intensidad', $data['intensidad']);
        $stmt->bindParam(':descripcion', $data['descripcion']);
        $stmt->bindParam(':imagen_url', $data['imagen_url']);
        
        if($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Clase creada exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al crear la clase']);
        }
        break;
        
    case 'PUT':
        // Actualizar clase
        $data = json_decode(file_get_contents("php://input"), true);
        $id = $data['id'];
        
        $query = "UPDATE clases SET 
                  nombre = :nombre, 
                  duracion = :duracion, 
                  intensidad = :intensidad, 
                  descripcion = :descripcion, 
                  imagen_url = :imagen_url 
                  WHERE id = :id";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id);
        $stmt->bindParam(':nombre', $data['nombre']);
        $stmt->bindParam(':duracion', $data['duracion']);
        $stmt->bindParam(':intensidad', $data['intensidad']);
        $stmt->bindParam(':descripcion', $data['descripcion']);
        $stmt->bindParam(':imagen_url', $data['imagen_url']);
        
        if($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Clase actualizada exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al actualizar la clase']);
        }
        break;
        
    case 'DELETE':
        // Eliminar clase (soft delete)
        $id = $_GET['id'];
        
        $query = "UPDATE clases SET activo = 0 WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id);
        
        if($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Clase eliminada exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al eliminar la clase']);
        }
        break;
}
?>
