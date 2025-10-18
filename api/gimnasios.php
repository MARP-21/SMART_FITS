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
        // Obtener todos los gimnasios
        $query = "SELECT g.*, 
                         GROUP_CONCAT(cg.caracteristica SEPARATOR '|||') as features
                  FROM gimnasios g 
                  LEFT JOIN caracteristicas_gimnasios cg ON g.id = cg.gimnasio_id 
                  WHERE g.activo = 1 
                  GROUP BY g.id 
                  ORDER BY g.nombre";
        
        $stmt = $db->prepare($query);
        $stmt->execute();
        $gimnasios = $stmt->fetchAll();
        
        // Procesar características
        foreach($gimnasios as &$gimnasio) {
            if($gimnasio['features']) {
                $gimnasio['features_array'] = explode('|||', $gimnasio['features']);
            } else {
                $gimnasio['features_array'] = [];
            }
            unset($gimnasio['features']);
        }
        
        echo json_encode($gimnasios);
        break;
        
    case 'POST':
        // Crear nuevo gimnasio
        $data = json_decode(file_get_contents("php://input"), true);
        
        $query = "INSERT INTO gimnasios (nombre, direccion, horario, imagen_url) 
                  VALUES (:nombre, :direccion, :horario, :imagen_url)";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':nombre', $data['nombre']);
        $stmt->bindParam(':direccion', $data['direccion']);
        $stmt->bindParam(':horario', $data['horario']);
        $stmt->bindParam(':imagen_url', $data['imagen_url']);
        
        if($stmt->execute()) {
            $gimnasio_id = $db->lastInsertId();
            
            // Agregar características
            if(isset($data['features']) && is_array($data['features'])) {
                foreach($data['features'] as $feature) {
                    $query_feature = "INSERT INTO caracteristicas_gimnasios (gimnasio_id, caracteristica) VALUES (:gimnasio_id, :caracteristica)";
                    $stmt_feature = $db->prepare($query_feature);
                    $stmt_feature->bindParam(':gimnasio_id', $gimnasio_id);
                    $stmt_feature->bindParam(':caracteristica', $feature);
                    $stmt_feature->execute();
                }
            }
            
            echo json_encode(['success' => true, 'message' => 'Gimnasio creado exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al crear el gimnasio']);
        }
        break;
        
    case 'PUT':
        // Actualizar gimnasio
        $data = json_decode(file_get_contents("php://input"), true);
        $id = $data['id'];
        
        $query = "UPDATE gimnasios SET 
                  nombre = :nombre, 
                  direccion = :direccion, 
                  horario = :horario, 
                  imagen_url = :imagen_url 
                  WHERE id = :id";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id);
        $stmt->bindParam(':nombre', $data['nombre']);
        $stmt->bindParam(':direccion', $data['direccion']);
        $stmt->bindParam(':horario', $data['horario']);
        $stmt->bindParam(':imagen_url', $data['imagen_url']);
        
        if($stmt->execute()) {
            // Actualizar características
            $query_delete = "DELETE FROM caracteristicas_gimnasios WHERE gimnasio_id = :gimnasio_id";
            $stmt_delete = $db->prepare($query_delete);
            $stmt_delete->bindParam(':gimnasio_id', $id);
            $stmt_delete->execute();
            
            if(isset($data['features']) && is_array($data['features'])) {
                foreach($data['features'] as $feature) {
                    $query_feature = "INSERT INTO caracteristicas_gimnasios (gimnasio_id, caracteristica) VALUES (:gimnasio_id, :caracteristica)";
                    $stmt_feature = $db->prepare($query_feature);
                    $stmt_feature->bindParam(':gimnasio_id', $id);
                    $stmt_feature->bindParam(':caracteristica', $feature);
                    $stmt_feature->execute();
                }
            }
            
            echo json_encode(['success' => true, 'message' => 'Gimnasio actualizado exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al actualizar el gimnasio']);
        }
        break;
        
    case 'DELETE':
        // Eliminar gimnasio (soft delete)
        $id = $_GET['id'];
        
        $query = "UPDATE gimnasios SET activo = 0 WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id);
        
        if($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Gimnasio eliminado exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al eliminar el gimnasio']);
        }
        break;
}
?>
