<?php
// Gestor de contenido dinámico para FitClub
require_once 'database.php';

class ContentManager {
    private $db;
    
    public function __construct() {
        $database = new Database();
        $this->db = $database->getConnection();
    }
    
    // Obtener contenido de la página
    public function getPageContent() {
        try {
            // Primero verificar si la tabla tiene la columna 'activo'
            $query = "SHOW COLUMNS FROM contenido_pagina LIKE 'activo'";
            $stmt = $this->db->prepare($query);
            $stmt->execute();
            $hasActivo = $stmt->fetch();
            
            if($hasActivo) {
                $query = "SELECT * FROM contenido_pagina WHERE activo = 1";
            } else {
                $query = "SELECT * FROM contenido_pagina";
            }
            
            $stmt = $this->db->prepare($query);
            $stmt->execute();
            $content = $stmt->fetchAll();
            
            $pageContent = [];
            foreach($content as $item) {
                $pageContent[$item['seccion']] = [
                    'titulo' => $item['titulo'] ?? '',
                    'subtitulo' => $item['subtitulo'] ?? '',
                    'descripcion' => $item['descripcion'] ?? '',
                    'imagen_url' => $item['imagen_url'] ?? ''
                ];
            }
            
            return $pageContent;
        } catch(Exception $e) {
            // Si hay error, retornar array vacío
            return [];
        }
    }
    
    // Obtener configuración del sitio
    public function getSiteSettings() {
        try {
            // Primero verificar si la tabla tiene la columna 'activo'
            $query = "SHOW COLUMNS FROM configuracion_sitio LIKE 'activo'";
            $stmt = $this->db->prepare($query);
            $stmt->execute();
            $hasActivo = $stmt->fetch();
            
            if($hasActivo) {
                $query = "SELECT * FROM configuracion_sitio WHERE activo = 1";
            } else {
                $query = "SELECT * FROM configuracion_sitio";
            }
            
            $stmt = $this->db->prepare($query);
            $stmt->execute();
            $settings = $stmt->fetchAll();
            
            $siteSettings = [];
            foreach($settings as $setting) {
                $siteSettings[$setting['clave']] = $setting['valor'];
            }
            
            return $siteSettings;
        } catch(Exception $e) {
            // Si hay error, retornar array vacío
            return [];
        }
    }
    
    // Obtener planes
    public function getPlans() {
        try {
            // Primero verificar si la tabla tiene la columna 'activo'
            $query = "SHOW COLUMNS FROM planes LIKE 'activo'";
            $stmt = $this->db->prepare($query);
            $stmt->execute();
            $hasActivo = $stmt->fetch();
            
            if($hasActivo) {
                $query = "SELECT p.*, 
                             GROUP_CONCAT(bp.beneficio SEPARATOR '|||') as beneficios,
                             GROUP_CONCAT(bp.incluido SEPARATOR '|||') as incluidos
                      FROM planes p 
                      LEFT JOIN beneficios_planes bp ON p.id = bp.plan_id 
                      WHERE p.activo = 1 
                      GROUP BY p.id 
                      ORDER BY p.destacado DESC, p.id";
            } else {
                $query = "SELECT p.*, 
                             GROUP_CONCAT(bp.beneficio SEPARATOR '|||') as beneficios,
                             GROUP_CONCAT(bp.incluido SEPARATOR '|||') as incluidos
                      FROM planes p 
                      LEFT JOIN beneficios_planes bp ON p.id = bp.plan_id 
                      GROUP BY p.id 
                      ORDER BY p.destacado DESC, p.id";
            }
            
            $stmt = $this->db->prepare($query);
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
            
            return $planes;
        } catch(Exception $e) {
            // Si hay error, retornar array vacío
            return [];
        }
    }
    
    // Obtener gimnasios
    public function getGyms() {
        $query = "SELECT g.*, 
                         GROUP_CONCAT(cg.caracteristica SEPARATOR '|||') as features
                  FROM gimnasios g 
                  LEFT JOIN caracteristicas_gimnasios cg ON g.id = cg.gimnasio_id 
                  WHERE g.activo = 1 
                  GROUP BY g.id 
                  ORDER BY g.nombre";
        
        $stmt = $this->db->prepare($query);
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
        
        return $gimnasios;
    }
    
    // Obtener clases
    public function getClasses() {
        $query = "SELECT * FROM clases WHERE activo = 1 ORDER BY nombre";
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll();
    }
    
    // Obtener artículos del blog
    public function getBlogPosts($limit = 6) {
        $query = "SELECT * FROM blog WHERE activo = 1 ORDER BY fecha_publicacion DESC LIMIT :limit";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(':limit', $limit, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt->fetchAll();
    }
    
    // Obtener testimonios
    public function getTestimonials($limit = 3) {
        $query = "SELECT * FROM testimonios WHERE activo = 1 ORDER BY fecha_creacion DESC LIMIT :limit";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(':limit', $limit, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt->fetchAll();
    }
    
    // Verificar autenticación de administrador
    public function verifyAdminAuth($password) {
        $query = "SELECT * FROM administradores WHERE activo = 1";
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        $admin = $stmt->fetch();
        
        if($admin && password_verify($password, $admin['password'])) {
            return true;
        }
        return false;
    }
    
    // Iniciar sesión de administrador
    public function startAdminSession($password) {
        if($this->verifyAdminAuth($password)) {
            session_start();
            $_SESSION['admin_logged'] = true;
            $_SESSION['admin_time'] = time();
            return true;
        }
        return false;
    }
    
    // Verificar si el admin está logueado
    public function isAdminLogged() {
        session_start();
        return isset($_SESSION['admin_logged']) && $_SESSION['admin_logged'] === true;
    }
    
    // Cerrar sesión de administrador
    public function logoutAdmin() {
        session_start();
        session_destroy();
    }
}
?>
