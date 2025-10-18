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
        // Obtener todos los artículos del blog
        $query = "SELECT * FROM blog WHERE activo = 1 ORDER BY fecha_publicacion DESC";
        $stmt = $db->prepare($query);
        $stmt->execute();
        $blog = $stmt->fetchAll();
        
        echo json_encode($blog);
        break;
        
    case 'POST':
        // Crear nuevo artículo
        $data = json_decode(file_get_contents("php://input"), true);
        
        $query = "INSERT INTO blog (titulo, resumen, contenido, imagen_url, autor) 
                  VALUES (:titulo, :resumen, :contenido, :imagen_url, :autor)";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':titulo', $data['titulo']);
        $stmt->bindParam(':resumen', $data['resumen']);
        $stmt->bindParam(':contenido', $data['contenido']);
        $stmt->bindParam(':imagen_url', $data['imagen_url']);
        $stmt->bindParam(':autor', $data['autor']);
        
        if($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Artículo creado exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al crear el artículo']);
        }
        break;
        
    case 'PUT':
        // Actualizar artículo
        $data = json_decode(file_get_contents("php://input"), true);
        $id = $data['id'];
        
        $query = "UPDATE blog SET 
                  titulo = :titulo, 
                  resumen = :resumen, 
                  contenido = :contenido, 
                  imagen_url = :imagen_url, 
                  autor = :autor 
                  WHERE id = :id";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id);
        $stmt->bindParam(':titulo', $data['titulo']);
        $stmt->bindParam(':resumen', $data['resumen']);
        $stmt->bindParam(':contenido', $data['contenido']);
        $stmt->bindParam(':imagen_url', $data['imagen_url']);
        $stmt->bindParam(':autor', $data['autor']);
        
        if($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Artículo actualizado exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al actualizar el artículo']);
        }
        break;
        
    case 'DELETE':
        // Eliminar artículo (soft delete)
        $id = $_GET['id'];
        
        $query = "UPDATE blog SET activo = 0 WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id);
        
        if($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Artículo eliminado exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al eliminar el artículo']);
        }
        break;
}
?>
