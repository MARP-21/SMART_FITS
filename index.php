<?php
require_once 'config/content-manager.php';

$contentManager = new ContentManager();

// Obtener datos dinámicos
$pageContent = $contentManager->getPageContent();
$siteSettings = $contentManager->getSiteSettings();
$planes = $contentManager->getPlans();
$gimnasios = $contentManager->getGyms();
$clases = $contentManager->getClasses();
$blogPosts = $contentManager->getBlogPosts(6);
$testimonios = $contentManager->getTestimonials(3);

// Configuración por defecto si no hay datos en BD
$defaultContent = [
    'hero' => [
        'titulo' => 'La actitud que te <span class="text-amber-400">transforma</span>',
        'subtitulo' => 'Equipos de alta tecnología, clases grupales y el mejor ambiente para que logres tus objetivos.',
        'imagen_url' => 'https://i.ibb.co/nsCm3xSn/79b9fd73-8e0d-42c9-b3fe-2707d3ec9c20.jpg'
    ],
    'planes' => [
        'subtitulo' => 'CONOCE NUESTROS PLANES',
        'titulo' => 'ELIGE EL TUYO'
    ],
    'gimnasios' => [
        'titulo' => 'Encuentra la sede <span class="text-amber-400">más cercana</span>'
    ],
    'experiencia' => [
        'titulo' => 'Vive la experiencia <span class="text-amber-400">FitClub</span>: El gimnasio para ti'
    ],
    'clases' => [
        'titulo' => 'Conoce nuestras <span class="text-amber-400">Clases Grupales EXCLUSIVAS</span>'
    ],
    'app' => [
        'subtitulo' => 'LLEVA TU ENTRENO AL SIGUIENTE NIVEL',
        'titulo' => 'FITCLUB APP',
        'descripcion' => 'Con nuestra app tienes acceso a rutinas personalizadas, seguimiento de tu progreso, clases on-demand y mucho más. ¡Todo en la palma de tu mano!'
    ],
    'blog' => [
        'subtitulo' => 'FITBLOG',
        'titulo' => 'CONSEJOS Y NOVEDADES'
    ]
];

$defaultSettings = [
    'site_name' => 'FITCLUB',
    'facebook' => '#',
    'instagram' => '#',
    'youtube' => '#',
    'tiktok' => '#',
    'linkedin' => '#'
];

// Combinar datos de BD con valores por defecto
$content = array_merge($defaultContent, $pageContent);
$settings = array_merge($defaultSettings, $siteSettings);
?>
<!DOCTYPE html>

<html lang="es">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate"/>
<meta http-equiv="Pragma" content="no-cache"/>
<meta http-equiv="Expires" content="0"/>
<title id="site-title"><?php echo htmlspecialchars($settings['site_name']); ?> - Tu Gimnasio Inteligente</title>
<script src="https://cdn.tailwindcss.com"></script>
<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700;900&amp;display=swap" rel="stylesheet"/>

<link href="style.css" rel="stylesheet"/></head>
<body class="bg-gray-900 text-white">
<!-- Contenedor Principal -->
<div id="app-container">
<!-- =================================================================
        SITIO PÚBLICO
        ================================================================== -->
<div id="public-site">
<!-- Header -->
<header class="bg-black/80 backdrop-blur-sm fixed w-full top-0 z-50">
<nav class="container mx-auto px-6 py-4 flex justify-between items-center">
<a class="text-2xl font-bold text-amber-400" href="#" id="header-logo-link">
<i class="fas fa-dumbbell"></i> <span id="header-site-name"><?php echo htmlspecialchars($settings['site_name']); ?></span>
</a>
<div class="hidden md:flex items-center space-x-6">
<a class="text-gray-300 hover:text-amber-400" href="#gimnasios">Gimnasios</a>
<a class="text-gray-300 hover:text-amber-400" href="#planes">Planes</a>
<a class="text-gray-300 hover:text-amber-400" href="#app">Nuestra App</a>
<a class="text-gray-300 hover:text-amber-400" href="#blog">Blog</a>
</div>
<div class="hidden md:flex items-center space-x-4">
<button class="text-gray-300 hover:text-amber-400 transition-colors" id="login-btn">
    <i class="fas fa-sign-in-alt mr-2"></i>Iniciar Sesión
</button>
<a class="inscribete-btn bg-amber-500 hover:bg-amber-600 text-black font-bold py-2 px-6 rounded-lg transition-colors" href="#inscribete">
                        Inscríbete
                    </a>
</div>
<button class="md:hidden text-2xl" id="mobile-menu-button">
<i class="fas fa-bars"></i>
</button>
</nav>
<!-- Mobile Menu -->
<div class="hidden md:hidden px-6 pt-2 pb-4 space-y-2" id="mobile-menu">
<a class="block text-gray-300 hover:text-amber-400" href="#gimnasios">Gimnasios</a>
<a class="block text-gray-300 hover:text-amber-400" href="#planes">Planes</a>
<a class="block text-gray-300 hover:text-amber-400" href="#app">Nuestra App</a>
<a class="block text-gray-300 hover:text-amber-400" href="#blog">Blog</a>
<button class="block w-full text-left text-gray-300 hover:text-amber-400 transition-colors" id="mobile-login-btn">
    <i class="fas fa-sign-in-alt mr-2"></i>Iniciar Sesión
</button>
<a class="inscribete-btn block bg-amber-500 mt-2 text-center hover:bg-amber-600 text-black font-bold py-2 px-4 rounded-lg transition-colors" href="#inscribete">
                        Inscríbete
                    </a>
</div>
</header>
<main>
<!-- Hero Section -->
<section class="hero-bg h-screen flex items-center justify-center text-center" style="background-image: <?php echo htmlspecialchars($content['hero']['imagen_url']); ?>">
<div class="container mx-auto px-6">
<h1 class="text-5xl md:text-7xl font-black uppercase leading-tight mb-4" id="hero-title">
                            <?php echo $content['hero']['titulo']; ?>
</h1>
<p class="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto" id="hero-subtitle">
                            <?php echo htmlspecialchars($content['hero']['subtitulo']); ?>
                        </p>
<a class="bg-amber-500 hover:bg-amber-600 text-black font-bold text-lg py-4 px-10 rounded-lg transition-colors" href="#gimnasios">
                            Ver Gimnasios
                        </a>
</div>
</section>
<!-- Gimnasios Section -->
<section class="py-20 bg-black gimnasios-bg" id="gimnasios">
<div class="container mx-auto px-6 text-center">
<h3 class="section-title text-white mb-8" id="gimnasios-title"><?php echo $content['gimnasios']['titulo']; ?></h3>
<a class="inscribete-btn bg-white/90 hover:bg-white text-gray-800 font-bold py-4 px-8 rounded-full w-full max-w-lg flex items-center justify-between transition-colors shadow-lg text-xl mx-auto" href="#inscribete">
<span>Buscar sede</span>
<i class="fas fa-search"></i>
</a>
</div>
</section>
<!-- Planes Section -->
<section class="py-20 bg-gray-900" id="planes">
<div class="container mx-auto px-6 text-center">
<h2 class="section-subtitle" id="planes-subtitle"><?php echo htmlspecialchars($content['planes']['subtitulo']); ?></h2>
<h3 class="section-title text-white mb-12" id="planes-title"><?php echo htmlspecialchars($content['planes']['titulo']); ?></h3>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto" id="planes-container">
<?php if (!empty($planes)): ?>
    <?php foreach ($planes as $plan): ?>
    <div class="bg-gray-800 rounded-lg p-6 <?php echo $plan['destacado'] ? 'ring-2 ring-amber-500' : ''; ?>">
        <?php if ($plan['destacado']): ?>
        <div class="bg-amber-500 text-black text-center py-2 px-4 rounded-lg font-bold mb-4">MÁS POPULAR</div>
        <?php endif; ?>
        <h4 class="text-2xl font-bold text-white mb-2"><?php echo htmlspecialchars($plan['nombre']); ?></h4>
        <div class="mb-4">
            <span class="text-4xl font-bold text-amber-400">S/ <?php echo htmlspecialchars($plan['precio_promo']); ?></span>
            <span class="text-gray-400 line-through ml-2">S/ <?php echo htmlspecialchars($plan['precio_completo']); ?></span>
        </div>
        <p class="text-gray-300 text-sm mb-4"><?php echo htmlspecialchars($plan['promocion']); ?></p>
        <p class="text-gray-400 text-xs mb-6"><?php echo htmlspecialchars($plan['fidelidad']); ?></p>
        
        <ul class="text-left mb-6 space-y-2">
            <?php foreach ($plan['beneficios_array'] as $beneficio): ?>
            <li class="flex items-center text-sm">
                <i class="fas fa-check text-amber-400 mr-2"></i>
                <span class="<?php echo $beneficio['incluido'] ? 'text-white' : 'text-gray-500'; ?>">
                    <?php echo htmlspecialchars($beneficio['beneficio']); ?>
                </span>
            </li>
            <?php endforeach; ?>
        </ul>
        
        <a href="#inscribete" class="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 px-6 rounded-lg transition-colors block text-center">
            Elegir Plan
        </a>
    </div>
    <?php endforeach; ?>
<?php else: ?>
    <div class="col-span-full text-center text-gray-400">
        <p>No hay planes disponibles en este momento.</p>
    </div>
<?php endif; ?>
</div>
</div>
</section>
<!-- Experiencia Section -->
<section class="py-20 bg-gray-900" id="experiencia">
<div class="container mx-auto px-6 text-center">
<h3 class="text-4xl text-white font-bold mb-12" id="experiencia-title"><?php echo $content['experiencia']['titulo']; ?></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
<!-- Card 1 -->
<div class="bg-gray-800 rounded-lg overflow-hidden inscribete-btn cursor-pointer transform hover:-translate-y-2 transition-transform duration-300">
<img alt="Equipos Modernos" class="w-full h-64 object-cover pointer-events-none" src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&amp;w=2575&amp;auto=format&amp;fit=crop&amp;ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
<p class="py-4 font-semibold text-lg pointer-events-none">Equipos modernos</p>
</div>
<!-- Card 2 -->
<div class="bg-gray-800 rounded-lg overflow-hidden inscribete-btn cursor-pointer transform hover:-translate-y-2 transition-transform duration-300">
<img alt="Clases Grupales" class="w-full h-64 object-cover pointer-events-none" src="https://images.unsplash.com/photo-1540496905036-5937c10647cc?q=80&amp;w=2670&amp;auto=format&amp;fit=crop&amp;ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
<p class="py-4 font-semibold text-lg pointer-events-none">Clases grupales</p>
</div>
<!-- Card 3 -->
<div class="bg-gray-800 rounded-lg overflow-hidden inscribete-btn cursor-pointer transform hover:-translate-y-2 transition-transform duration-300">
<img alt="Zona de Entrenamiento" class="w-full h-64 object-cover pointer-events-none" src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&amp;w=2670&amp;auto=format&amp;fit=crop&amp;ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
<p class="py-4 font-semibold text-lg pointer-events-none">Zona de entrenamiento</p>
</div>
</div>
<a class="inscribete-btn bg-amber-500 hover:bg-amber-600 text-black font-bold text-lg py-4 px-10 rounded-full transition-colors" href="#inscribete">
                            ¡Inscríbete ya!
                        </a>
</div>
</section>
<!-- Clases Grupales Section -->
<section class="py-20 bg-black" id="clases-grupales">
<div class="container mx-auto px-6 text-center">
<h3 class="section-title text-white mb-12" id="clases-title"><?php echo $content['clases']['titulo']; ?></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-6xl mx-auto">
<?php if (!empty($clases)): ?>
    <?php foreach (array_slice($clases, 0, 3) as $clase): ?>
    <div class="bg-gray-800 rounded-lg overflow-hidden flex flex-col">
        <div class="relative">
            <img alt="<?php echo htmlspecialchars($clase['nombre']); ?>" class="w-full h-48 object-cover" src="<?php echo htmlspecialchars($clase['imagen_url']); ?>"/>
            <div class="absolute bottom-0 left-0 bg-amber-500 text-black font-bold px-4 py-1"><?php echo strtoupper(htmlspecialchars($clase['nombre'])); ?></div>
        </div>
        <div class="p-6 flex flex-col flex-grow text-left">
            <div class="flex gap-6 text-sm mb-4">
                <div class="flex items-center gap-2"><i class="far fa-clock text-amber-400"></i><span>Duración<br/><strong><?php echo htmlspecialchars($clase['duracion']); ?></strong></span></div>
                <div class="flex items-center gap-2"><i class="fas fa-bolt text-amber-400"></i><span>Intensidad<br/><strong><?php echo htmlspecialchars($clase['intensidad']); ?></strong></span></div>
            </div>
            <p class="text-gray-300 text-sm mb-4 flex-grow">
                <?php echo htmlspecialchars($clase['descripcion']); ?>
            </p>
            <a class="font-semibold text-amber-400 hover:underline" href="#">Más detalles</a>
        </div>
    </div>
    <?php endforeach; ?>
<?php else: ?>
    <div class="col-span-full text-center text-gray-400">
        <p>No hay clases disponibles en este momento.</p>
    </div>
<?php endif; ?>
</div>
<a class="bg-amber-500 hover:bg-amber-600 text-black font-bold text-lg py-4 px-10 rounded-full transition-colors" href="#" id="see-all-classes-btn">
                            Ver todas las clases grupales
                        </a>
</div>
</section>
<!-- App Section -->
<section class="py-20 bg-gray-900" id="app">
<div class="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
<div class="text-center md:text-left">
<h2 class="section-subtitle" id="app-subtitle"><?php echo htmlspecialchars($content['app']['subtitulo']); ?></h2>
<h3 class="section-title text-white mb-6" id="app-title"><?php echo htmlspecialchars($content['app']['titulo']); ?></h3>
<p class="text-gray-300 mb-8" id="app-description">
                                <?php echo htmlspecialchars($content['app']['descripcion']); ?>
                            </p>
<div class="flex justify-center md:justify-start space-x-4">
<a class="bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition-colors" href="#">
<img alt="App Store" class="h-10" src="https://placehold.co/140x48/000000/FFFFFF?text=App+Store"/>
</a>
<a class="bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition-colors" href="#">
<img alt="Google Play" class="h-10" src="https://placehold.co/140x48/000000/FFFFFF?text=Google+Play"/>
</a>
</div>
</div>
<div>
<div class="flex items-center justify-center gap-2 md:gap-4">
<img alt="App Screenshot" class="mx-auto rounded-2xl shadow-lg max-h-[450px] md:max-h-[500px] transform rotate-3" src="https://i.ibb.co/5mLSSCs/image.png"/>
</div>
</div>
</div>
<!-- Gemini Feature: Workout Generator -->
<div class="container mx-auto px-6 mt-20 text-center">
<h3 class="section-subtitle">PRUEBA NUESTRO ASISTENTE IA</h3>
<h4 class="section-title text-white mb-8">✨ Generador de Rutinas ✨</h4>
<div class="bg-gray-800 p-8 rounded-lg max-w-3xl mx-auto">
<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
<div>
<label class="block text-left text-lg mb-2" for="fitness-level">Tu Nivel:</label>
<select class="w-full bg-gray-700 p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500" id="fitness-level">
<option value="Principiante">Principiante</option>
<option value="Intermedio">Intermedio</option>
<option value="Avanzado">Avanzado</option>
</select>
</div>
<div>
<label class="block text-left text-lg mb-2" for="fitness-goal">Tu Objetivo:</label>
<select class="w-full bg-gray-700 p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500" id="fitness-goal">
<option value="Perder peso">Perder peso</option>
<option value="Ganar músculo">Ganar músculo</option>
<option value="Tren superior">Tren superior</option>
<option value="Tren inferior">Tren inferior</option>
<option value="Cuerpo completo">Cuerpo completo</option>
</select>
</div>
</div>
<button class="bg-amber-500 hover:bg-amber-600 text-black font-bold text-lg py-3 px-10 rounded-lg transition-colors w-full md:w-auto" id="generate-workout-btn">
                                Crear mi Rutina
                            </button>
</div>
</div>
</section>
<!-- Blog Section -->
<section class="py-20 bg-black" id="blog">
<div class="container mx-auto px-6 text-center">
<h2 class="section-subtitle" id="blog-subtitle"><?php echo htmlspecialchars($content['blog']['subtitulo']); ?></h2>
<h3 class="section-title text-white mb-12" id="blog-title"><?php echo htmlspecialchars($content['blog']['titulo']); ?></h3>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="blog-container">
<?php if (!empty($blogPosts)): ?>
    <?php foreach ($blogPosts as $post): ?>
    <article class="bg-gray-800 rounded-lg overflow-hidden">
        <img alt="<?php echo htmlspecialchars($post['titulo']); ?>" class="w-full h-48 object-cover" src="<?php echo htmlspecialchars($post['imagen_url']); ?>"/>
        <div class="p-6">
            <h4 class="text-xl font-bold text-white mb-2"><?php echo htmlspecialchars($post['titulo']); ?></h4>
            <p class="text-gray-300 text-sm mb-4"><?php echo htmlspecialchars($post['resumen']); ?></p>
            <div class="flex justify-between items-center text-sm text-gray-400">
                <span>Por <?php echo htmlspecialchars($post['autor']); ?></span>
                <span><?php echo date('d/m/Y', strtotime($post['fecha_publicacion'])); ?></span>
            </div>
            <a href="#" class="text-amber-400 hover:text-amber-500 font-semibold mt-4 block">Leer más</a>
        </div>
    </article>
    <?php endforeach; ?>
<?php else: ?>
    <div class="col-span-full text-center text-gray-400">
        <p>No hay artículos disponibles en este momento.</p>
    </div>
<?php endif; ?>
</div>
</div>
</section>
</main>
<!-- Footer -->
<footer class="bg-black py-10">
<div class="container mx-auto px-6 text-gray-400">
<!-- Logo -->
<div class="text-center mb-6">
<a class="text-3xl font-bold text-amber-400" href="#" id="footer-logo-link">
<i class="fas fa-dumbbell"></i> <span id="footer-site-name"><?php echo htmlspecialchars($settings['site_name']); ?></span>
</a>
</div>
<div class="border-t border-gray-700 my-6"></div>
<!-- Social Media -->
<div class="text-center mb-6">
<h4 class="font-semibold mb-4 text-white">Síguenos</h4>
<div class="flex justify-center space-x-6 text-2xl" id="social-links-container">
<!-- Social links will be rendered here -->
</div>
</div>
<div class="border-t border-gray-700 my-6"></div>
<!-- Footer Links -->
<div class="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm text-center sm:text-left" id="footer-links-container">
<!-- Footer links will be rendered here -->
</div>
<!-- Libro de Reclamaciones & Admin Link -->
<div class="mt-8 pt-6 border-t border-gray-700 text-center flex flex-col sm:flex-row justify-between items-center text-xs">
<div class="mb-4 sm:mb-0">
<a href="#">
<img alt="Libro de Reclamaciones" class="h-12 mx-auto sm:mx-0" src="https://i.ibb.co/bF03S1B/libro-reclamaciones.png"/>
</a>
</div>
<div class="text-gray-500">
<p>© 2024 FitClub. Todos los derechos reservados.</p>
<a class="hover:text-amber-400 hidden" href="#" id="admin-link">Panel de Administrador</a>
</div>
</div>
</div>
</footer>
</div>
<!-- =================================================================
        VISTA DE INSCRIPCIÓN / BUSCADOR DE GIMNASIOS
        ================================================================== -->
<div class="hidden min-h-screen bg-black p-6 sm:p-10" id="gym-locator-view">
<div class="container mx-auto">
<button class="text-amber-400 hover:text-amber-500 mb-8" id="back-to-site-from-gym-locator">
<i class="fas fa-arrow-left mr-2"></i> Volver al inicio
                </button>
<div class="text-center mb-10">
<h3 class="text-4xl md:text-5xl font-bold text-white mb-6">Entonces, ¿dónde quieres entrenar?</h3>
<!-- Filtros -->
<div class="bg-gray-900 pt-6 rounded-lg mb-8 max-w-4xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-center">
<div class="relative w-full max-w-xl">
<input class="w-full bg-gray-800 p-4 pl-5 pr-12 rounded-full border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500 text-lg" id="gym-search" placeholder="Ingresa tu zona, ciudad o Código Postal" type="text"/>
<span class="absolute inset-y-0 right-0 flex items-center pr-5">
<i class="fas fa-search text-gray-400"></i>
</span>
</div>
<button class="bg-gray-800 border border-gray-700 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-full flex items-center gap-2" id="filter-btn">
<i class="fas fa-filter"></i>
<span>Filtrar</span>
</button>
</div>
<p class="text-gray-400" id="gyms-count"></p>
</div>
<!-- Lista de Gimnasios -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="gym-locator-list">
<!-- Gimnasios se renderizarán aquí -->
</div>
<p class="text-center text-gray-400 mt-8 text-lg hidden" id="no-gyms-found">No se encontraron gimnasios que coincidan con tu búsqueda.</p>
</div>
</div>
<!-- =================================================================
        VISTA DE CLASES GRUPALES
        ================================================================== -->
<div class="hidden min-h-screen bg-black p-6 sm:p-10" id="group-classes-view">
<div class="container mx-auto">
<button class="text-amber-400 hover:text-amber-500 mb-8" id="back-to-site-from-classes">
<i class="fas fa-arrow-left mr-2"></i> Volver al inicio
                </button>
<div class="text-center mb-12">
<h3 class="section-title text-white">Nuestras <span class="text-amber-400">Clases Grupales</span></h3>
</div>
<!-- Grid de Clases -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20 max-w-6xl mx-auto" id="all-classes-container">
<!-- Las tarjetas de clases se renderizarán aquí -->
</div>
<!-- Sección CTA "¿Te gustó?" -->
<div class="text-center py-12" id="cta-clases">
<h3 class="text-4xl text-white font-bold mb-8">¿Te gustó? ¡Ven a entrenar con nosotros!</h3>
<div class="inline-block cta-banner mb-8">
<div class="text-center">
<p class="text-lg text-gray-300">PLANES A PARTIR DE</p>
<p class="text-5xl font-bold text-amber-400">S/ 89,90<span class="text-2xl">/mes</span></p>
<p class="text-sm text-gray-400 mt-2">Encuentra tu manera de ser Fit con nosotros, busca la unidad más cercana ahora.</p>
</div>
</div>
<br/>
<a class="inscribete-btn bg-red-600 hover:bg-red-700 text-white font-bold text-lg py-4 px-12 rounded-full transition-colors" href="#inscribete">
                        ¡Quiero!
                    </a>
</div>
</div>
</div>
<!-- =================================================================
        PANEL DE ADMINISTRADOR
        ================================================================== -->
<div class="hidden" id="admin-panel">
<!-- Login View -->
<div class="admin-panel bg-gray-900 flex items-center justify-center" id="admin-login-view">
<div class="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-sm">
<h2 class="text-2xl font-bold text-center text-amber-400 mb-6">Acceso de Administrador</h2>
<form id="admin-login-form">
<div class="mb-4">
<label class="block text-gray-300 mb-2" for="password">Contraseña</label>
<input class="w-full bg-gray-700 p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500" id="password" type="password"/>
</div>
<button class="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg transition-colors" type="submit">Ingresar</button>
<p class="text-red-500 text-center mt-4 hidden" id="login-error">Contraseña incorrecta.</p>
</form>
<button class="w-full mt-4 text-gray-400 hover:text-white" id="back-to-site-btn-login">Volver al Sitio</button>
</div>
</div>
<!-- Dashboard View -->
<div class="hidden admin-panel bg-gray-900" id="admin-dashboard-view">
<div class="flex h-screen">
<!-- Sidebar -->
<aside class="w-64 bg-gray-800 p-6 flex flex-col text-white">
<h1 class="text-2xl font-bold text-amber-400 mb-8 text-center"><i class="fas fa-tools mr-2"></i>Admin Panel</h1>
<nav>
<ul class="space-y-2">
<li><a class="admin-nav-link active" data-target="admin-dashboard-content" data-title="Dashboard" href="#"><i class="fas fa-chart-line fa-fw w-6"></i>Dashboard</a></li>
<li><a class="admin-nav-link" data-target="admin-content-content" data-title="Contenido de Página" href="#"><i class="fas fa-pencil-alt fa-fw w-6"></i>Contenido</a></li>
<li><a class="admin-nav-link" data-target="admin-planes-content" data-title="Gestionar Planes" href="#"><i class="fas fa-clipboard-list fa-fw w-6"></i>Planes</a></li>
<li><a class="admin-nav-link" data-target="admin-gimnasios-content" data-title="Gestionar Gimnasios" href="#"><i class="fas fa-map-marked-alt fa-fw w-6"></i>Gimnasios</a></li>
<li><a class="admin-nav-link" data-target="admin-clases-content" data-title="Gestionar Clases" href="#"><i class="fas fa-dumbbell fa-fw w-6"></i>Clases</a></li>
<li><a class="admin-nav-link" data-target="admin-blog-content" data-title="Gestionar Blog" href="#"><i class="fas fa-newspaper fa-fw w-6"></i>Blog</a></li>
<li><a class="admin-nav-link" data-target="admin-testimonios-content" data-title="Gestionar Testimonios" href="#"><i class="fas fa-star fa-fw w-6"></i>Testimonios</a></li>
<li><a class="admin-nav-link" data-target="admin-settings-content" data-title="Ajustes Generales" href="#"><i class="fas fa-cog fa-fw w-6"></i>Ajustes</a></li>
</ul>
</nav>
<div class="mt-auto space-y-4">
<button class="w-full flex items-center justify-center bg-gray-600 hover:bg-red-600 font-bold py-2 px-4 rounded-lg transition-colors" id="logout-btn"><i class="fas fa-sign-out-alt mr-2"></i>Salir</button>
</div>
</aside>
<!-- Main Content -->
<main class="flex-1 p-6 sm:p-10 overflow-y-auto">
<div class="flex justify-between items-center mb-10">
<h1 class="text-4xl font-bold text-white" id="admin-section-title">Dashboard</h1>
<div id="main-action-buttons"></div>
</div>
<!-- Dashboard Content -->
<div class="admin-content-section" id="admin-dashboard-content">
<!-- Contenido del dashboard se renderizará aquí -->
</div>
<!-- Page Content -->
<div class="admin-content-section hidden" id="admin-content-content">
<form id="admin-content-form">
<!-- Formulario de contenido de página se renderizará aquí -->
</form>
</div>
<!-- Planes Content -->
<div class="admin-content-section hidden" id="admin-planes-content">
<div class="overflow-x-auto relative" id="admin-planes-container"></div>
</div>
<!-- Gimnasios Content -->
<div class="admin-content-section hidden" id="admin-gimnasios-content">
<div class="grid grid-cols-1 xl:grid-cols-2 gap-6" id="admin-gimnasios-container"></div>
</div>
<!-- Clases Content -->
<div class="admin-content-section hidden" id="admin-clases-content">
<div class="grid grid-cols-1 xl:grid-cols-2 gap-6" id="admin-clases-container"></div>
</div>
<!-- Blog Content -->
<div class="admin-content-section hidden" id="admin-blog-content">
<div class="grid grid-cols-1 xl:grid-cols-2 gap-6" id="admin-blog-container"></div>
</div>
<!-- Testimonios Content -->
<div class="admin-content-section hidden" id="admin-testimonios-content">
<div class="grid grid-cols-1 xl:grid-cols-2 gap-6" id="admin-testimonios-container"></div>
</div>
<!-- Ajustes Content -->
<div class="admin-content-section hidden" id="admin-settings-content">
<form id="admin-settings-form">
<!-- Formulario de ajustes se renderizará aquí -->
</form>
</div>
</main>
</div>
</div>
</div>
</div>
<!-- Modal para mostrar la rutina generada -->
<div class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop hidden" id="workout-modal">
<div class="bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl modal-content overflow-y-auto">
<div class="p-6">
<div class="flex justify-between items-start mb-4">
<h3 class="text-2xl font-bold text-amber-400">✨ Tu Rutina Personalizada ✨</h3>
<button class="text-gray-400 hover:text-white text-2xl" id="close-modal-btn">×</button>
</div>
<div class="text-gray-300 whitespace-pre-wrap" id="workout-result">
<!-- El resultado de Gemini se insertará aquí -->
</div>
</div>
</div>
</div>
<!-- Modal de Filtros para Gimnasios -->
<div class="fixed inset-0 z-50 bg-black/60 opacity-0 pointer-events-none" id="filter-modal">
<div class="absolute top-0 right-0 h-full w-full max-w-sm bg-gray-800 text-white shadow-lg flex flex-col" id="filter-panel">
<div class="p-6 flex justify-between items-center border-b border-gray-700">
<h3 class="text-xl font-bold">Añadir filtros</h3>
<button class="text-2xl text-gray-400 hover:text-white" id="close-filter-btn">×</button>
</div>
<div class="p-6 overflow-y-auto flex-grow space-y-6" id="filter-options">
<!-- Las opciones de filtro se generarán aquí -->
</div>
<div class="p-6 bg-gray-900/50 flex gap-4">
<button class="w-full border border-gray-500 text-white font-bold py-3 rounded-lg hover:bg-gray-700" id="clear-filters-btn">Limpiar</button>
<button class="w-full bg-amber-500 text-black font-bold py-3 rounded-lg hover:bg-amber-600" id="apply-filters-btn">Filtrar</button>
</div>
</div>
</div>
<!-- Toast Notification -->
<div class="fixed bottom-5 right-5 bg-green-500 text-white py-2 px-4 rounded-lg shadow-md flex items-center gap-2 opacity-0 transform translate-y-10" id="toast-notification">
<i class="fas fa-check-circle"></i>
<span id="toast-message"></span>
</div>
<!-- Login Modal -->
<div class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop hidden" id="login-modal">
<div class="bg-gray-800 rounded-lg shadow-xl w-full max-w-md">
<div class="p-6">
<div class="flex justify-between items-center mb-6">
<h3 class="text-2xl font-bold text-amber-400">Iniciar Sesión</h3>
<button class="text-gray-400 hover:text-white text-2xl" id="close-login-modal">×</button>
</div>
<form id="user-login-form">
<div class="mb-4">
<label class="block text-gray-300 mb-2" for="user-email">Email</label>
<input class="w-full bg-gray-700 p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500" id="user-email" type="email" placeholder="tu@email.com" required/>
</div>
<div class="mb-6">
<label class="block text-gray-300 mb-2" for="user-password">Contraseña</label>
<input class="w-full bg-gray-700 p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500" id="user-password" type="password" placeholder="Tu contraseña" required/>
</div>
<button class="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg transition-colors" type="submit">Iniciar Sesión</button>
<p class="text-red-500 text-center mt-4 hidden" id="login-error-message">Credenciales incorrectas.</p>
</form>
<div class="mt-6 text-center space-y-2">
<p class="text-gray-400 text-sm">¿No tienes cuenta? <a href="#" class="text-amber-400 hover:text-amber-500" id="register-link">Regístrate aquí</a></p>
<p class="text-gray-400 text-sm"><a href="#" class="text-amber-400 hover:text-amber-500" id="forgot-password-link">¿Olvidaste tu contraseña?</a></p>
</div>
</div>
</div>
</div>

<!-- Register Modal -->
<div class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop hidden" id="register-modal">
<div class="bg-gray-800 rounded-lg shadow-xl w-full max-w-md">
<div class="p-6">
<div class="flex justify-between items-center mb-6">
<h3 class="text-2xl font-bold text-amber-400">Crear Cuenta</h3>
<button class="text-gray-400 hover:text-white text-2xl" id="close-register-modal">×</button>
</div>
<form id="user-register-form">
<div class="mb-4">
<label class="block text-gray-300 mb-2" for="register-name">Nombre Completo</label>
<input class="w-full bg-gray-700 p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500" id="register-name" type="text" placeholder="Tu nombre completo" required/>
</div>
<div class="mb-4">
<label class="block text-gray-300 mb-2" for="register-email">Email</label>
<input class="w-full bg-gray-700 p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500" id="register-email" type="email" placeholder="tu@email.com" required/>
</div>
<div class="mb-4">
<label class="block text-gray-300 mb-2" for="register-phone">Teléfono</label>
<input class="w-full bg-gray-700 p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500" id="register-phone" type="tel" placeholder="+51 999 999 999" required/>
</div>
<div class="mb-4">
<label class="block text-gray-300 mb-2" for="register-password">Contraseña</label>
<input class="w-full bg-gray-700 p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500" id="register-password" type="password" placeholder="Mínimo 6 caracteres" required/>
</div>
<div class="mb-6">
<label class="block text-gray-300 mb-2" for="register-confirm-password">Confirmar Contraseña</label>
<input class="w-full bg-gray-700 p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500" id="register-confirm-password" type="password" placeholder="Repite tu contraseña" required/>
</div>
<button class="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg transition-colors" type="submit">Crear Cuenta</button>
<p class="text-red-500 text-center mt-4 hidden" id="register-error-message">Error al crear la cuenta.</p>
<p class="text-green-500 text-center mt-4 hidden" id="register-success-message">¡Cuenta creada exitosamente!</p>
</form>
<div class="mt-6 text-center">
<p class="text-gray-400 text-sm">¿Ya tienes cuenta? <a href="#" class="text-amber-400 hover:text-amber-500" id="back-to-login-link">Inicia sesión aquí</a></p>
</div>
</div>
</div>
</div>

<!-- Forgot Password Modal -->
<div class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop hidden" id="forgot-password-modal">
<div class="bg-gray-800 rounded-lg shadow-xl w-full max-w-md">
<div class="p-6">
<div class="flex justify-between items-center mb-6">
<h3 class="text-2xl font-bold text-amber-400">Recuperar Contraseña</h3>
<button class="text-gray-400 hover:text-white text-2xl" id="close-forgot-modal">×</button>
</div>
<form id="forgot-password-form">
<div class="mb-6">
<label class="block text-gray-300 mb-2" for="forgot-email">Email</label>
<input class="w-full bg-gray-700 p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500" id="forgot-email" type="email" placeholder="tu@email.com" required/>
</label>
</div>
<button class="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg transition-colors" type="submit">Enviar Instrucciones</button>
<p class="text-red-500 text-center mt-4 hidden" id="forgot-error-message">Email no encontrado.</p>
<p class="text-green-500 text-center mt-4 hidden" id="forgot-success-message">¡Instrucciones enviadas a tu email!</p>
</form>
<div class="mt-6 text-center">
<p class="text-gray-400 text-sm"><a href="#" class="text-amber-400 hover:text-amber-500" id="back-to-login-from-forgot">Volver al login</a></p>
</div>
</div>
</div>
</div>

<!-- Confirmation Modal -->
<div class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop hidden" id="confirmation-modal">
<div class="bg-gray-800 rounded-lg shadow-xl w-full max-w-md">
<div class="p-6 text-center">
<i class="fas fa-exclamation-triangle text-4xl text-yellow-400 mb-4"></i>
<h3 class="text-xl font-bold text-white mb-2">¿Estás seguro?</h3>
<p class="text-gray-300 mb-6" id="confirmation-message">Esta acción no se puede deshacer.</p>
<div class="flex justify-center gap-4">
<button class="px-6 py-2 rounded-lg bg-gray-600 hover:bg-gray-500" id="cancel-delete-btn">Cancelar</button>
<button class="px-6 py-2 rounded-lg bg-red-600 hover:bg-red-700" id="confirm-delete-btn">Eliminar</button>
</div>
</div>
</div>
</div>
<!-- Admin Edit/Add Modal -->
<div class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop hidden" id="admin-edit-modal">
<div class="bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl modal-content">
<form id="admin-modal-form">
<div class="p-6 border-b border-gray-700">
<h3 class="text-2xl font-bold text-amber-400" id="admin-modal-title"></h3>
</div>
<div class="p-6 max-h-[60vh] overflow-y-auto" id="admin-modal-body">
<!-- Form fields will be injected here -->
</div>
<div class="p-6 bg-gray-700/50 flex justify-end gap-4">
<button class="px-6 py-2 rounded-lg bg-gray-600 hover:bg-gray-500" id="cancel-modal-btn" type="button">Cancelar</button>
<button class="px-6 py-2 rounded-lg bg-amber-500 text-black hover:bg-amber-600 font-bold" id="save-modal-btn" type="submit">Guardar Cambios</button>
</div>
</form>
</div>
</div>

<script src="js/api-manager.js"></script>
<script src="script.js?v=2.0"></script></body>
</html>
