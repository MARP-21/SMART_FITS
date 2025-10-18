<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

require_once '../config/content-manager.php';
require_once 'auth.php';

$authManager = new AuthManager();
$contentManager = new ContentManager();

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        // Obtener contenido de la página
        $content = $contentManager->getPageContent();
        $settings = $contentManager->getSiteSettings();
        
        echo json_encode([
            'content' => $content,
            'settings' => $settings
        ]);
        break;
        
    case 'POST':
        // Crear nuevo contenido
        $authManager->requireAuth();
        
        $data = json_decode(file_get_contents("php://input"), true);
        
        $database = new Database();
        $db = $database->getConnection();
        
        $query = "INSERT INTO contenido_pagina (seccion, titulo, subtitulo, descripcion, imagen_url) 
                  VALUES (:seccion, :titulo, :subtitulo, :descripcion, :imagen_url)";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':seccion', $data['seccion']);
        $stmt->bindParam(':titulo', $data['titulo']);
        $stmt->bindParam(':subtitulo', $data['subtitulo']);
        $stmt->bindParam(':descripcion', $data['descripcion']);
        $stmt->bindParam(':imagen_url', $data['imagen_url']);
        
        if($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Contenido creado exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al crear el contenido']);
        }
        break;
        
    case 'PUT':
        // Actualizar contenido
        $authManager->requireAuth();
        
        $data = json_decode(file_get_contents("php://input"), true);
        
        $database = new Database();
        $db = $database->getConnection();
        
        if (isset($data['content'])) {
            // Actualizar contenido de página
            foreach ($data['content'] as $seccion => $contenido) {
                $query = "UPDATE contenido_pagina SET 
                          titulo = :titulo, 
                          subtitulo = :subtitulo, 
                          descripcion = :descripcion, 
                          imagen_url = :imagen_url 
                          WHERE seccion = :seccion";
                
                $stmt = $db->prepare($query);
                $stmt->bindParam(':seccion', $seccion);
                $stmt->bindParam(':titulo', $contenido['titulo']);
                $stmt->bindParam(':subtitulo', $contenido['subtitulo']);
                $stmt->bindParam(':descripcion', $contenido['descripcion']);
                $stmt->bindParam(':imagen_url', $contenido['imagen_url']);
                $stmt->execute();
            }
        }
        
        if (isset($data['settings'])) {
            // Actualizar configuración del sitio
            foreach ($data['settings'] as $clave => $valor) {
                $query = "UPDATE configuracion_sitio SET valor = :valor WHERE clave = :clave";
                $stmt = $db->prepare($query);
                $stmt->bindParam(':clave', $clave);
                $stmt->bindParam(':valor', $valor);
                $stmt->execute();
            }
        }
        
        echo json_encode(['success' => true, 'message' => 'Contenido actualizado exitosamente']);
        break;
        
    case 'DELETE':
        // Eliminar contenido (soft delete)
        $authManager->requireAuth();
        
        $id = $_GET['id'];
        
        $database = new Database();
        $db = $database->getConnection();
        
        $query = "UPDATE contenido_pagina SET activo = 0 WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':id', $id);
        
        if($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Contenido eliminado exitosamente']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al eliminar el contenido']);
        }
        break;
}
?>
