-- Base de datos para FitClub Gym
-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS fitclub_gym CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE fitclub_gym;

-- Tabla de usuarios/administradores
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    telefono VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    rol ENUM('admin', 'user') DEFAULT 'user',
    activo BOOLEAN DEFAULT TRUE,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ultimo_acceso TIMESTAMP NULL
);

-- Tabla de planes de membresía
CREATE TABLE planes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio_promo DECIMAL(10,2) NOT NULL,
    precio_completo DECIMAL(10,2) NOT NULL,
    promocion TEXT,
    fidelidad TEXT,
    destacado BOOLEAN DEFAULT FALSE,
    activo BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabla de beneficios de planes
CREATE TABLE beneficios_planes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    plan_id INT NOT NULL,
    beneficio TEXT NOT NULL,
    incluido BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (plan_id) REFERENCES planes(id) ON DELETE CASCADE
);

-- Tabla de gimnasios/sedes
CREATE TABLE gimnasios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion TEXT NOT NULL,
    horario TEXT,
    imagen_url VARCHAR(500), 
    activo BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabla de características de gimnasios
CREATE TABLE caracteristicas_gimnasios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    gimnasio_id INT NOT NULL,
    caracteristica VARCHAR(100) NOT NULL,
    FOREIGN KEY (gimnasio_id) REFERENCES gimnasios(id) ON DELETE CASCADE
);

-- Tabla de clases grupales
CREATE TABLE clases (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    duracion VARCHAR(50),
    intensidad VARCHAR(50),
    descripcion TEXT,
    imagen_url VARCHAR(500),
    activo BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabla de blog
CREATE TABLE blog (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    resumen TEXT,
    contenido TEXT,
    imagen_url VARCHAR(500),
    autor VARCHAR(100),
    fecha_publicacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT TRUE
);

-- Tabla de testimonios
CREATE TABLE testimonios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    testimonio TEXT NOT NULL,
    imagen_url VARCHAR(500),
    calificacion INT DEFAULT 5,
    activo BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de contenido de página
CREATE TABLE contenido_pagina (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seccion VARCHAR(50) NOT NULL,
    campo VARCHAR(50) NOT NULL,
    valor TEXT,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_section_field (seccion, campo)
);

-- Tabla de configuraciones generales
CREATE TABLE configuraciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    clave VARCHAR(100) UNIQUE NOT NULL,
    valor TEXT,
    descripcion TEXT,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insertar datos iniciales
INSERT INTO usuarios (nombre, email, password, rol) VALUES 
('Administrador', 'admin@fitclub.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

INSERT INTO planes (nombre, precio_promo, precio_completo, promocion, fidelidad, destacado) VALUES 
('Plan Black', 79.90, 119.90, 'mensual por 3 meses', '12 meses de fidelidad', TRUE),
('Plan Fit', 69.90, 89.90, 'mensual por 3 meses', '12 meses de fidelidad', FALSE),
('Plan Smart', 89.90, 99.90, 'mensual por 3 meses', 'Sin fidelidad', FALSE);

INSERT INTO beneficios_planes (plan_id, beneficio, incluido) VALUES 
(1, 'Entrena en todos los gimnasios de Perú y Latinoamérica (+1700)', TRUE),
(1, 'Acceso ilimitado a todas las áreas de peso libre', TRUE),
(1, 'Clases grupales con profesores', TRUE),
(1, 'Smart Fit App - Tu plan de entrenamiento personalizado', TRUE),
(1, 'Smart Fit Go - Entrena donde y cuando quieras', TRUE),
(1, 'Relájate en los sillones de masajes', TRUE),
(1, '5 invitados al mes en el gimnasio que quieras', TRUE),
(2, 'Entrena cuando quieras en tu gimnasio de elección', TRUE),
(2, 'Acceso ilimitado a todas las áreas de peso libre', TRUE),
(2, 'Clases grupales con profesores', TRUE),
(2, 'Smart Fit App - Tu plan de entrenamiento personalizado', TRUE),
(2, 'Smart Fit Go - Entrena donde y cuando quieras', TRUE),
(2, 'Sin acceso a sillones de masajes', FALSE),
(2, 'Sin invitados', FALSE);

INSERT INTO gimnasios (nombre, direccion, horario, imagen_url) VALUES 
('Miraflores', 'Av. Larco 123, Miraflores', 'L-V: 6am - 10pm / S-D: 8am - 6pm', 'https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub'),
('San Isidro', 'Av. Javier Prado 456, San Isidro', 'L-V: 5am - 11pm / S-D: 7am - 8pm', 'https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub'),
('La Molina', 'Av. Raúl Ferrero 789, La Molina', 'L-V: 6am - 10pm / S-D: 8am - 6pm', 'https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub');

INSERT INTO caracteristicas_gimnasios (gimnasio_id, caracteristica) VALUES 
(1, 'estacionamiento'),
(1, 'aire_acondicionado'),
(1, 'zumba'),
(1, 'abdominales'),
(2, 'black_zone'),
(2, 'estacionamiento'),
(2, 'radio_smart_fit'),
(2, 'aire_acondicionado'),
(2, 'nuevas_aperturas'),
(2, 'smart_hit'),
(2, 'strong');

INSERT INTO clases (nombre, duracion, intensidad, descripcion, imagen_url) VALUES 
('ZUMBA', '45/50 min', 'Alta', 'Diviértete en una clase que fusiona el baile con una rutina de ejercicios al compás de la música, mejorando tu forma física y tu coordinación.', 'https://images.unsplash.com/photo-1549472579-e133f59d8b23?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('SMART TABATA', '30 min', 'Alta', 'Clase de intervalos de alta intensidad, donde ejercicios vigorosos se combinan con breves descansos para maximizar resultados. Mejora tu resistencia, fuerza y salud.', 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),
('BIKE', '45/60 min', 'Alta', 'Entrenamiento de indoor cycling que presenta 3 maneras de intensificación; cuyo objetivo es la pérdida de grasa y el acondicionamiento cardiovascular.', 'https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');

INSERT INTO blog (titulo, resumen, imagen_url, autor) VALUES 
('5 Mitos sobre el Levantamiento de Pesas', 'Desmentimos las creencias más comunes para que entrenes sin miedo y con información correcta.', 'https://placehold.co/600x400/f59e0b/000000?text=Fitness', 'FitClub Team'),
('La Importancia de la Nutrición Deportiva', 'Descubre cómo una buena alimentación puede potenciar tus resultados en el gimnasio.', 'https://placehold.co/600x400/10b981/FFFFFF?text=Nutrición', 'FitClub Team'),
('Cardio vs. Pesas: ¿Cuál es mejor para ti?', 'Analizamos los beneficios de cada tipo de ejercicio para ayudarte a decidir.', 'https://placehold.co/600x400/3b82f6/FFFFFF?text=Entreno', 'FitClub Team');

INSERT INTO testimonios (nombre, testimonio, imagen_url) VALUES 
('Carlos Rodriguez', '¡Increíble transformación! Perdí 15kg en 6 meses gracias a los entrenadores y el excelente ambiente. ¡Totalmente recomendado!', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1887&auto=format&fit=crop'),
('Ana Gomez', 'Las clases de Zumba son mi parte favorita del día. Los instructores tienen una energía contagiante. ¡Amo este gimnasio!', 'https://images.unsplash.com/photo-1494790108377-be9c29b2942e?q=80&w=1887&auto=format&fit=crop');

INSERT INTO contenido_pagina (seccion, campo, valor) VALUES 
('hero', 'title', 'La actitud que te <span class="text-amber-400">transforma</span>'),
('hero', 'subtitle', 'Equipos de alta tecnología, clases grupales y el mejor ambiente para que logres tus objetivos.'),
('hero', 'backgroundImage', 'url(\'https://i.ibb.co/nsCm3xSn/79b9fd73-8e0d-42c9-b3fe-2707d3ec9c20.jpg\')'),
('planes', 'subtitle', 'CONOCE NUESTROS PLANES'),
('planes', 'title', 'ELIGE EL TUYO'),
('gimnasios', 'title', 'Encuentra la sede <span class="text-amber-400">más cercana</span>'),
('experiencia', 'title', 'Vive la experiencia <span class="text-amber-400">FitClub</span>: El gimnasio para ti'),
('clases', 'title', 'Conoce nuestras <span class="text-amber-400">Clases Grupales EXCLUSIVAS</span>'),
('app', 'subtitle', 'LLEVA TU ENTRENO AL SIGUIENTE NIVEL'),
('app', 'title', 'FITCLUB APP'),
('app', 'description', 'Con nuestra app tienes acceso a rutinas personalizadas, seguimiento de tu progreso, clases on-demand y mucho más. ¡Todo en la palma de tu mano!'),
('blog', 'subtitle', 'FITBLOG'),
('blog', 'title', 'CONSEJOS Y NOVEDADES');

INSERT INTO configuraciones (clave, valor, descripcion) VALUES 
('site_name', 'FITCLUB', 'Nombre del sitio web'),
('social_facebook', '#', 'Enlace de Facebook'),
('social_instagram', '#', 'Enlace de Instagram'),
('social_youtube', '#', 'Enlace de YouTube'),
('social_tiktok', '#', 'Enlace de TikTok'),
('social_linkedin', '#', 'Enlace de LinkedIn');
