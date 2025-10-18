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
        // Obtener todos los planes
        $query = "SELECT p.*, 
                         GROUP_CONCAT(bp.beneficio SEPARATOR '|||') as beneficios,
                         GROUP_CONCAT(bp.incluido SEPARATOR '|||') as incluidos
                  FROM planes p 
                  LEFT JOIN beneficios_planes bp ON p.id = bp.plan_id 
                  WHERE p.activo = 1 
                  GROUP BY p.id 
                  ORDER BY p.destacado DESC, p.id";
        
        $stmt = $db->prepare($query);
        $stmt->execute();
        $planes = $stmt->fetchAll();
        
        // Procesar beneficios
        foreach($planes as &$plan) {
            if($plan['beneficios']) {
                $beneficios = explode('|||', $plan['beneficios']);
                $incluidos = explode('|||', $plan['incluidos']);
                $plan['beneficios_array'] = array_map(function($b, $i) {
                    return [
                        'beneficio' => $b,
                        'incluido' => (bool)$i
                    ];
                }, $beneficios, $incluidos);
            } else {
                $plan['beneficios_array'] = [];
            }
            unset($plan['beneficios'], $plan['incluidos']);
        }
        
        echo json_encode($planes);
        break;
        
    case 'POST':
        // Crear nuevo plan
        $data = json_decode(file_get_contents("php://input"), true);
        
        $query = "INSERT INTO planes (nombre, precio_promo, precio_completo, promocion, fidelidad, destacado) 
                  VALUES (:nombre, :precio_promo, :precio_completo, :promocion, :fidelidad, :destacado)";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':nombre', $data['nombre']);
        $stmt->bindParam(':precio_promo', $data['precio_promo']);
        $stmt->bindParam(':precio_completo', $data['precio_completo']);
        $stmt->bindParam(':promocion', $data['promocion']);
        $stmt->bindParam(':fidelidad', $data['fidelidad']);
        $stmt->bindParam(':destacado', $data['destacado']);
        
        if($stmt->execute()) {
            $plan_id = $db->lastInsertId();
            
            // Agregar beneficios
            if(isset($data['beneficios']) && is_array($data['beneficios'])) {
                foreach($data['beneficios'] as $beneficio) {
                    $query_beneficio = "INSERT INTO beneficios_planes (plan_id, beneficio, incluido) VALUES (:plan_id, :beneficio, :incluido)";
                    $stmt_beneficio = $db->prepare($query_beneficio);
                    $stmt_beneficio->bindParam(':plan_id', $plan_id);
                    $stmt_beneficio->bindParam(':beneficio', $beneficio['beneficio']);
                    $stmt_beneficio->bindParam(':incluido', $beneficio['incluido']);
                    $stmt_beneficio->execute();
                }
            }
            
            echo json_encode(['success' => true, 'message' => 'Plan creado exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al crear el plan']);
        }
        break;
        
    case 'PUT':
        // Actualizar plan
        $data = json_decode(file_get_contents("php://input"), true);
        $id = $data['id'];
        
        $query = "UPDATE planes SET 
                  nombre = :nombre, 
                  precio_promo = :precio_promo, 
                  precio_completo = :precio_completo, 
                  promocion = :promocion, 
                  fidelidad = :fidelidad, 
                  destacado = :destacado 
                  WHERE id = :id";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id);
        $stmt->bindParam(':nombre', $data['nombre']);
        $stmt->bindParam(':precio_promo', $data['precio_promo']);
        $stmt->bindParam(':precio_completo', $data['precio_completo']);
        $stmt->bindParam(':promocion', $data['promocion']);
        $stmt->bindParam(':fidelidad', $data['fidelidad']);
        $stmt->bindParam(':destacado', $data['destacado']);
        
        if($stmt->execute()) {
            // Actualizar beneficios
            $query_delete = "DELETE FROM beneficios_planes WHERE plan_id = :plan_id";
            $stmt_delete = $db->prepare($query_delete);
            $stmt_delete->bindParam(':plan_id', $id);
            $stmt_delete->execute();
            
            if(isset($data['beneficios']) && is_array($data['beneficios'])) {
                foreach($data['beneficios'] as $beneficio) {
                    $query_beneficio = "INSERT INTO beneficios_planes (plan_id, beneficio, incluido) VALUES (:plan_id, :beneficio, :incluido)";
                    $stmt_beneficio = $db->prepare($query_beneficio);
                    $stmt_beneficio->bindParam(':plan_id', $id);
                    $stmt_beneficio->bindParam(':beneficio', $beneficio['beneficio']);
                    $stmt_beneficio->bindParam(':incluido', $beneficio['incluido']);
                    $stmt_beneficio->execute();
                }
            }
            
            echo json_encode(['success' => true, 'message' => 'Plan actualizado exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al actualizar el plan']);
        }
        break;
        
    case 'DELETE':
        // Eliminar plan (soft delete)
        $id = $_GET['id'];
        
        $query = "UPDATE planes SET activo = 0 WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id);
        
        if($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Plan eliminado exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al eliminar el plan']);
        }
        break;
}
?>
