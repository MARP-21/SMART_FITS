<?php
// Sistema de autenticación para el panel de administrador
require_once 'config/content-manager.php';

class AuthManager {
    private $contentManager;
    
    public function __construct() {
        $this->contentManager = new ContentManager();
    }
    
    // Procesar login de administrador
    public function processAdminLogin() {
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $password = $_POST['password'] ?? '';
            
            if ($this->contentManager->startAdminSession($password)) {
                return ['success' => true, 'message' => 'Login exitoso'];
            } else {
                return ['success' => false, 'message' => 'Contraseña incorrecta'];
            }
        }
        return ['success' => false, 'message' => 'Método no permitido'];
    }
    
    // Verificar si el admin está logueado
    public function isAdminLogged() {
        return $this->contentManager->isAdminLogged();
    }
    
    // Cerrar sesión
    public function logout() {
        $this->contentManager->logoutAdmin();
        return ['success' => true, 'message' => 'Sesión cerrada'];
    }
    
    // Middleware para proteger rutas de admin
    public function requireAuth() {
        if (!$this->isAdminLogged()) {
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'No autorizado']);
            exit;
        }
    }
}

// Manejar requests de autenticación
if (isset($_GET['action'])) {
    $authManager = new AuthManager();
    
    switch ($_GET['action']) {
        case 'login':
            $result = $authManager->processAdminLogin();
            echo json_encode($result);
            break;
            
        case 'logout':
            $result = $authManager->logout();
            echo json_encode($result);
            break;
            
        case 'check':
            $isLogged = $authManager->isAdminLogged();
            echo json_encode(['logged' => $isLogged]);
            break;
            
        default:
            echo json_encode(['success' => false, 'message' => 'Acción no válida']);
    }
}
?>
