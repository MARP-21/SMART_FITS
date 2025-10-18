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
        // Obtener todos los testimonios
        $query = "SELECT * FROM testimonios WHERE activo = 1 ORDER BY fecha_creacion DESC";
        $stmt = $db->prepare($query);
        $stmt->execute();
        $testimonios = $stmt->fetchAll();
        
        echo json_encode($testimonios);
        break;
        
    case 'POST':
        // Crear nuevo testimonio
        $data = json_decode(file_get_contents("php://input"), true);
        
        $query = "INSERT INTO testimonios (nombre, testimonio, imagen_url, calificacion) 
                  VALUES (:nombre, :testimonio, :imagen_url, :calificacion)";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':nombre', $data['nombre']);
        $stmt->bindParam(':testimonio', $data['testimonio']);
        $stmt->bindParam(':imagen_url', $data['imagen_url']);
        $stmt->bindParam(':calificacion', $data['calificacion']);
        
        if($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Testimonio creado exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al crear el testimonio']);
        }
        break;
        
    case 'PUT':
        // Actualizar testimonio
        $data = json_decode(file_get_contents("php://input"), true);
        $id = $data['id'];
        
        $query = "UPDATE testimonios SET 
                  nombre = :nombre, 
                  testimonio = :testimonio, 
                  imagen_url = :imagen_url, 
                  calificacion = :calificacion 
                  WHERE id = :id";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id);
        $stmt->bindParam(':nombre', $data['nombre']);
        $stmt->bindParam(':testimonio', $data['testimonio']);
        $stmt->bindParam(':imagen_url', $data['imagen_url']);
        $stmt->bindParam(':calificacion', $data['calificacion']);
        
        if($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Testimonio actualizado exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al actualizar el testimonio']);
        }
        break;
        
    case 'DELETE':
        // Eliminar testimonio (soft delete)
        $id = $_GET['id'];
        
        $query = "UPDATE testimonios SET activo = 0 WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id);
        
        if($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Testimonio eliminado exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al eliminar el testimonio']);
        }
        break;
}
?>
