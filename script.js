document.addEventListener('DOMContentLoaded', function() {

        // --- DATOS INICIALES ---
        const initialData = {
            pageContent: {
                hero: {
                    title: "La actitud que te <span class=\"text-amber-400\">transforma</span>",
                    subtitle: "Equipos de alta tecnología, clases grupales y el mejor ambiente para que logres tus objetivos.",
                    backgroundImage: "url('https://i.ibb.co/nsCm3xSn/79b9fd73-8e0d-42c9-b3fe-2707d3ec9c20.jpg')"
                },
                planes: {
                    subtitle: "CONOCE NUESTROS PLANES",
                    title: "ELIGE EL TUYO"
                },
                gimnasios: {
                    title: "Encuentra la sede <span class=\"text-amber-400\">más cercana</span>"
                },
                experiencia: {
                    title: "Vive la experiencia <span class=\"text-amber-400\">FitClub</span>: El gimnasio para ti"
                },
                clases: {
                    title: "Conoce nuestras <span class=\"text-amber-400\">Clases Grupales EXCLUSIVAS</span>"
                },
                app: {
                    subtitle: "LLEVA TU ENTRENO AL SIGUIENTE NIVEL",
                    title: "FITCLUB APP",
                    description: "Con nuestra app tienes acceso a rutinas personalizadas, seguimiento de tu progreso, clases on-demand y mucho más. ¡Todo en la palma de tu mano!"
                },
                blog: {
                    subtitle: "FITBLOG",
                    title: "CONSEJOS Y NOVEDADES"
                }
            },
            settings: {
                siteName: "FITCLUB",
                social: {
                    facebook: "#",
                    instagram: "#",
                    youtube: "#",
                    tiktok: "#",
                    linkedin: "#"
                },
                footerLinks: {
                    col1: [
                        { text: "¿Quiénes somos?", url: "#" },
                        { text: "Habla con nosotros", url: "#" },
                        { text: "FAQ", url: "#" }
                    ],
                    col2: [
                        { text: "Política de datos personales", url: "#" },
                        { text: "Formulario Derechos ARCO", url: "#" },
                        { text: "Sustentabilidad", url: "#" }
                    ],
                    col3: [
                        { text: "Conoce nuestros planes", url: "#" },
                        { text: "FitClub Coach", url: "#" },
                        { text: "Documentos", url: "#" }
                    ]
                }
            },
            planes: [
                {
                    nombre: "Plan Black",
                    precio: "79.90",
                    precioCompleto: "119.90",
                    promocion: "mensual por 3 meses",
                    fidelidad: "12 meses de fidelidad",
                    destacado: true,
                    beneficios: [
                        "Entrena en todos los gimnasios de Perú y Latinoamérica (+1700)",
                        "Acceso ilimitado a todas las áreas de peso libre",
                        "Clases grupales con profesores",
                        "Smart Fit App - Tu plan de entrenamiento personalizado",
                        "Smart Fit Go - Entrena donde y cuando quieras",
                        "Relájate en los sillones de masajes",
                        "5 invitados al mes en el gimnasio que quieras"
                    ]
                },
                {
                    nombre: "Plan Fit",
                    precio: "69.90",
                    precioCompleto: "89.90",
                    promocion: "mensual por 3 meses",
                    fidelidad: "12 meses de fidelidad",
                    destacado: false,
                    beneficios: [
                        "Entrena cuando quieras en tu gimnasio de elección",
                        "Acceso ilimitado a todas las áreas de peso libre",
                        "Clases grupales con profesores",
                        "Smart Fit App - Tu plan de entrenamiento personalizado",
                        "Smart Fit Go - Entrena donde y cuando quieras",
                        "Sin acceso a sillones de masajes",
                        "Sin invitados"
                    ]
                },
                 {
                    nombre: "Plan Smart",
                    precio: "89.90",
                    precioCompleto: "99.90",
                    promocion: "mensual por 3 meses",
                    fidelidad: "Sin fidelidad",
                    destacado: false,
                    beneficios: [
                        "Entrena cuando quieras en la sede que elijas",
                        "Acceso ilimitado a todas las áreas de peso libre",
                        "Clases grupales con profesores",
                        "Smart Fit App - Tu plan de entrenamiento personalizado",
                        "Smart Fit Go - Entrena donde y cuando quieras",
                        "Sin acceso a sillones de masajes",
                        "Sin invitados"
                    ]
                }
            ],
            gimnasios: [
                {
                    nombre: "Miraflores",
                    direccion: "Av. Larco 123, Miraflores",
                    horario: "L-V: 6am - 10pm / S-D: 8am - 6pm",
                    imagen: "https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub",
                    features: ["estacionamiento", "aire_acondicionado", "zumba", "abdominales"]
                },
                {
                    nombre: "San Isidro",
                    direccion: "Av. Javier Prado 456, San Isidro",
                    horario: "L-V: 5am - 11pm / S-D: 7am - 8pm",
                    imagen: "https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub",
                    features: ["black_zone", "estacionamiento", "radio_smart_fit", "aire_acondicionado", "nuevas_aperturas", "smart_hit", "strong"]
                },
                {
                    nombre: "La Molina",
                    direccion: "Av. Raúl Ferrero 789, La Molina",
                    horario: "L-V: 6am - 10pm / S-D: 8am - 6pm",
                    imagen: "https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub",
                    features: ["aire_acondicionado", "smart_fit_balance", "estiramiento", "smart_bike"]
                },
                {
                    nombre: "Mall Plaza Huancayo",
                    direccion: "Av. Ferrocarril 146, Huancayo - Junín",
                    horario: "L-V: 6am - 10pm / S-D: 8am - 6pm",
                    imagen: "https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub",
                    features: ["estacionamiento", "aire_acondicionado", "zumba", "strong"]
                },
                {
                    nombre: "Real Plaza Huancayo",
                    direccion: "Av. Ferrocarril Nro. S/N Sector 14 (Ferrocarril 1035) - Huancayo - Junín",
                    horario: "L-V: 6am - 10pm / S-D: 8am - 6pm",
                    imagen: "https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub",
                    features: ["radio_smart_fit", "preventa", "nuevas_aperturas", "abdominales"]
                },
                {
                    nombre: "Qhatu Plaza Santa Clara",
                    direccion: "Av. La Estrella N° 286 - Lima Ate, Lima - Lima",
                    horario: "L-V: 6am - 10pm / S-D: 8am - 6pm",
                    imagen: "https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub",
                    features: ["black_zone", "estacionamiento", "smart_hit"]
                },
                {
                    nombre: "Real Plaza Puruchuco",
                    direccion: "Av. Nicolás Ayllón 4770, Ate - Lima - Lima",
                    horario: "L-V: 6am - 10pm / S-D: 8am - 6pm",
                    imagen: "https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub",
                    features: ["aire_acondicionado", "smart_bike", "zumba"]
                },
                {
                    nombre: "Estacion Bayovar",
                    direccion: "Esquina Av. Próceres de la Independencia con Av. Héroes del Cenepa. Md K19, Lote 16 - Bayovar, Lima - Lima",
                    horario: "L-V: 6am - 10pm / S-D: 8am - 6pm",
                    imagen: "https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub",
                    features: ["preventa", "nuevas_aperturas", "estiramiento"]
                },
                {
                    nombre: "Parque La Molina",
                    direccion: "Av. la Universidad 22 - Lima - Lima",
                    horario: "L-V: 6am - 10pm / S-D: 8am - 6pm",
                    imagen: "https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub",
                    features: ["estacionamiento", "zumba", "smart_hit"]
                },
                {
                    nombre: "Park Office La Molina",
                    direccion: "Av. Javier Prado Este 6210, La Molina - La Molina, Lima - Lima",
                    horario: "L-V: 6am - 10pm / S-D: 8am - 6pm",
                    imagen: "https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub",
                    features: ["black_zone", "aire_acondicionado", "strong"]
                },
                {
                    nombre: "La Fontana",
                    direccion: "Av. La Molina 1120, Distrito de La Molina - Lima - Lima",
                    horario: "L-V: 6am - 10pm / S-D: 8am - 6pm",
                    imagen: "https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub",
                    features: ["radio_smart_fit", "abdominales", "smart_bike"]
                },
                {
                    nombre: "Corregidor",
                    direccion: "Av. Alameda del corregidor 1480 - 1480 - Lima - Lima",
                    horario: "L-V: 6am - 10pm / S-D: 8am - 6pm",
                    imagen: "https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub",
                    features: ["smart_fit_balance", "estiramiento"]
                },
                {
                    nombre: "Mall KM 40",
                    direccion: "Agrupamiento de Familias Januay Sector A, Mz. Y Lote N° 1-4, distrito de Lurín, provincia y departamento de Lima S/N - Lurín - Lima - Lima",
                    horario: "L-V: 6am - 10pm / S-D: 8am - 6pm",
                    imagen: "https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub",
                    features: ["estacionamiento", "preventa", "zumba"]
                },
                {
                    nombre: "Mall Aventura Santa Anita",
                    direccion: "Av. Carretera Central 111, GGM1 Mall Aventura Santa Anita, Lima, Santa Anita - Lima - Lima",
                    horario: "L-V: 6am - 10pm / S-D: 8am - 6pm",
                    imagen: "https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub",
                    features: ["black_zone", "aire_acondicionado", "smart_hit"]
                },
                {
                    nombre: "Estacion San Carlos",
                    direccion: "Av. Próceres de la Independencia, 2080 - 2088 - San Juan de Lurigancho, Lima - Lima",
                    horario: "L-V: 6am - 10pm / S-D: 8am - 6pm",
                    imagen: "https://placehold.co/600x400/1a1a1a/FFFFFF?text=FitClub",
                    features: ["nuevas_aperturas", "strong", "smart_bike"]
                }
            ],
            clases: [
                {
                    nombre: "ZUMBA",
                    imagen: "https://images.unsplash.com/photo-1549472579-e133f59d8b23?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    duracion: "45/50 min",
                    intensidad: "Alta",
                    descripcion: "Diviértete en una clase que fusiona el baile con una rutina de ejercicios al compás de la música, mejorando tu forma física y tu coordinación."
                },
                {
                    nombre: "SMART TABATA",
                    imagen: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    duracion: "30 min",
                    intensidad: "Alta",
                    descripcion: "Clase de intervalos de alta intensidad, donde ejercicios vigorosos se combinan con breves descansos para maximizar resultados. Mejora tu resistencia, fuerza y salud."
                },
                {
                    nombre: "BIKE",
                    imagen: "https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    duracion: "45/60 min",
                    intensidad: "Alta",
                    descripcion: "Entrenamiento de indoor cycling que presenta 3 maneras de intensificación; cuyo objetivo es la pérdida de grasa y el acondicionamiento cardiovascular."
                },
                {
                    nombre: "LATINATION",
                    imagen: "https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    duracion: "45/60 min",
                    intensidad: "Alta",
                    descripcion: "Disfruta de una clase que fusiona diversos estilos musicales en un programa de entrenamiento apto para todos, manteniendo la cadencia y el estilo."
                },
                {
                    nombre: "SMART CROSS",
                    imagen: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=2669&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    duracion: "30 min",
                    intensidad: "Media/Alta",
                    descripcion: "Entrenamiento funcional, dividido por estaciones, donde utilizamos distintos elementos con peso, focalizándonos en la técnica correcta de los movimientos."
                },
                {
                    nombre: "ABDOMINALES",
                    imagen: "https://images.unsplash.com/photo-1581009137052-c6b24675ee1b?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    duracion: "30 min",
                    intensidad: "Media/Alta",
                    descripcion: "Entrenamiento focalizado en la zona media del cuerpo, que tiene como objetivo prevenir lesiones, reducir dolores y mejorar nuestra postura a la hora de entrenar."
                }
            ],
            testimonios: [
                {
                    nombre: "Carlos Rodriguez",
                    testimonio: "¡Increíble transformación! Perdí 15kg en 6 meses gracias a los entrenadores y el excelente ambiente. ¡Totalmente recomendado!",
                    imagen: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1887&auto=format&fit=crop"
                },
                {
                    nombre: "Ana Gomez",
                    testimonio: "Las clases de Zumba son mi parte favorita del día. Los instructores tienen una energía contagiante. ¡Amo este gimnasio!",
                    imagen: "https://images.unsplash.com/photo-1494790108377-be9c29b2942e?q=80&w=1887&auto=format&fit=crop"
                }
            ],
            pagos: [
                { id: "PAY-001", cliente: "Juan Pérez", plan: "Plan Black", monto: 79.90, fecha: "2024-10-01", estado: "Pagado" },
                { id: "PAY-002", cliente: "Maria López", plan: "Plan Fit", monto: 69.90, fecha: "2024-10-02", estado: "Pagado" },
                { id: "PAY-003", cliente: "Pedro Ramirez", plan: "Plan Smart", monto: 89.90, fecha: "2024-10-03", estado: "Pendiente" }
            ],
            blog: [
                {
                    titulo: "5 Mitos sobre el Levantamiento de Pesas",
                    resumen: "Desmentimos las creencias más comunes para que entrenes sin miedo y con información correcta.",
                    imagen: "https://placehold.co/600x400/f59e0b/000000?text=Fitness"
                },
                {
                    titulo: "La Importancia de la Nutrición Deportiva",
                    resumen: "Descubre cómo una buena alimentación puede potenciar tus resultados en el gimnasio.",
                    imagen: "https://placehold.co/600x400/10b981/FFFFFF?text=Nutrición"
                },
                {
                    titulo: "Cardio vs. Pesas: ¿Cuál es mejor para ti?",
                    resumen: "Analizamos los beneficios de cada tipo de ejercicio para ayudarte a decidir.",
                    imagen: "https://placehold.co/600x400/3b82f6/FFFFFF?text=Entreno"
                }
            ]
        };

        const filterOptions = {
            "Áreas": [ { id: "black_zone", label: "Black Zone" } ],
            "Estructuras": [
                { id: "estacionamiento", label: "Estacionamiento" },
                { id: "radio_smart_fit", label: "Radio Smart Fit" },
                { id: "aire_acondicionado", label: "Aire Acondicionado" },
                { id: "preventa", label: "Preventa" },
                { id: "nuevas_aperturas", label: "Nuevas Aperturas" },
                { id: "smart_fit_balance", label: "Smart Fit Balance" }
            ],
            "Clases": [
                { id: "zumba", label: "Zumba" },
                { id: "abdominales", label: "Abdominales" },
                { id: "estiramiento", label: "Estiramiento" },
                { id: "smart_hit", label: "Smart HIT" },
                { id: "strong", label: "Strong" },
                { id: "smart_bike", label: "Smart Bike" }
            ]
        };

        // --- LÓGICA DE DATOS (LocalStorage) ---
        let appData = JSON.parse(localStorage.getItem('fitClubData')) || initialData;

        function saveData() {
            localStorage.setItem('fitClubData', JSON.stringify(appData));
        }

        // --- RENDERIZADO DEL SITIO PÚBLICO ---
        const blogContainer = document.getElementById('blog-container');

        async function renderPublicSite() {
            try {
                // Cargar datos desde la API
                const [planes, blog] = await Promise.all([
                    apiManager.getPlanes(),
                    apiManager.getBlog()
                ]);

                // Actualizar datos locales
                appData.planes = planes;
                appData.blog = blog;

                document.documentElement.style.setProperty('--hero-bg-image', appData.pageContent.hero.backgroundImage);

                // Update title and site names
                document.title = `${appData.settings.siteName} - Tu Gimnasio Inteligente`;
                document.getElementById('header-site-name').textContent = appData.settings.siteName;
                document.getElementById('footer-site-name').textContent = appData.settings.siteName;

                // Update Page Content
                document.getElementById('hero-title').innerHTML = appData.pageContent.hero.title;
                document.getElementById('hero-subtitle').textContent = appData.pageContent.hero.subtitle;
                document.getElementById('planes-subtitle').textContent = appData.pageContent.planes.subtitle;
                document.getElementById('planes-title').innerHTML = appData.pageContent.planes.title;
                document.getElementById('gimnasios-title').innerHTML = appData.pageContent.gimnasios.title;
                document.getElementById('experiencia-title').innerHTML = appData.pageContent.experiencia.title;
                document.getElementById('clases-title').innerHTML = appData.pageContent.clases.title;
                document.getElementById('app-subtitle').textContent = appData.pageContent.app.subtitle;
                document.getElementById('app-title').textContent = appData.pageContent.app.title;
                document.getElementById('app-description').textContent = appData.pageContent.app.description;
                document.getElementById('blog-subtitle').textContent = appData.pageContent.blog.subtitle;
                document.getElementById('blog-title').textContent = appData.pageContent.blog.title;

                // Render Social Links
                const socialContainer = document.getElementById('social-links-container');
                socialContainer.innerHTML = `
                    <a href="${appData.settings.social.facebook}" target="_blank" class="hover:text-white transition-colors"><i class="fab fa-facebook-f"></i></a>
                    <a href="${appData.settings.social.instagram}" target="_blank" class="hover:text-white transition-colors"><i class="fab fa-instagram"></i></a>
                    <a href="${appData.settings.social.youtube}" target="_blank" class="hover:text-white transition-colors"><i class="fab fa-youtube"></i></a>
                    <a href="${appData.settings.social.tiktok}" target="_blank" class="hover:text-white transition-colors"><i class="fab fa-tiktok"></i></a>
                    <a href="${appData.settings.social.linkedin}" target="_blank" class="hover:text-white transition-colors"><i class="fab fa-linkedin-in"></i></a>
                `;

                // Render Footer Links
                const footerLinksContainer = document.getElementById('footer-links-container');
                footerLinksContainer.innerHTML = `
                    <div class="sm:col-span-2">
                        <h4 class="font-bold text-white mb-4 uppercase">${appData.settings.siteName}</h4>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-4">
                            <ul class="space-y-3">
                                ${appData.settings.footerLinks.col1.map(link => `<li><a href="${link.url}" class="hover:text-white transition-colors">${link.text}</a></li>`).join('')}
                            </ul>
                            <ul class="space-y-3">
                                ${appData.settings.footerLinks.col2.map(link => `<li><a href="${link.url}" class="hover:text-white transition-colors">${link.text}</a></li>`).join('')}
                            </ul>
                        </div>
                    </div>
                    <div>
                        <h4 class="font-bold text-white mb-4 uppercase">Planes</h4>
                        <ul class="space-y-3">
                            ${appData.settings.footerLinks.col3.map(link => `<li><a href="${link.url}" class="hover:text-white transition-colors">${link.text}</a></li>`).join('')}
                        </ul>
                    </div>
                `;

                // Renderizar Planes
                const planesContainer = document.getElementById('planes-container');
                if(planesContainer) {
                    planesContainer.innerHTML = planes.map(plan => `
                        <div class="plan-card bg-gray-800 p-8 rounded-lg border-2 ${plan.destacado ? 'border-amber-500' : 'border-gray-700'} relative">
                            ${plan.destacado ? '<span class="absolute top-0 right-0 bg-amber-500 text-black text-xs font-bold px-3 py-1 rounded-bl-lg">MÁS POPULAR</span>' : ''}
                            <div class="flex-grow">
                                <h4 class="text-3xl font-bold mb-4">${plan.nombre}</h4>
                                <div class="mb-6">
                                    <p class="text-gray-400 text-sm">DESDE</p>
                                    <p class="text-5xl font-black">S/${plan.precio_promo}<span class="text-lg font-bold">*</span></p>
                                    <p class="text-sm text-gray-300">${plan.promocion}</p>
                                    <p class="text-sm text-gray-500">después S/${plan.precio_completo}/mes</p>
                                </div>
                                <ul class="text-left space-y-3 mb-8">
                                    ${plan.beneficios_array ? plan.beneficios_array.map(b => {
                                        const isIncluded = b.incluido;
                                        const icon = isIncluded ? 'fa-check-circle text-amber-400' : 'fa-times-circle text-gray-500';
                                        const textClass = isIncluded ? '' : 'text-gray-400 line-through';
                                        return `<li class="${textClass}"><i class="fas ${icon} mr-2"></i>${b.beneficio}</li>`;
                                    }).join('') : ''}
                                </ul>
                            </div>
                            <div>
                                <p class="text-xs text-gray-500 mb-6">${plan.fidelidad}</p>
                                <a href="#" class="w-full block bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 px-6 rounded-lg transition-colors inscribete-btn">
                                    Seleccionar Plan
                                </a>
                            </div>
                        </div>
                    `).join('');
                    // Re-attach listeners after re-render
                    addInscribeteListeners();
                }

                // Renderizar Blog
                if(blogContainer) {
                    blogContainer.innerHTML = blog.map(post => `
                        <div class="bg-gray-800 rounded-lg overflow-hidden group">
                            <img src="${post.imagen_url}" alt="${post.titulo}" class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300">
                            <div class="p-6 text-left">
                                <h4 class="text-xl font-bold mb-2">${post.titulo}</h4>
                                <p class="text-gray-400 mb-4">${post.resumen}</p>
                                <a href="#" class="font-bold text-amber-400 hover:text-amber-500">Leer más <i class="fas fa-arrow-right ml-1"></i></a>
                            </div>
                        </div>
                    `).join('');
                }
            } catch (error) {
                console.error('Error cargando datos:', error);
                showToast('Error al cargar los datos. Usando datos locales.');
                // Fallback a datos locales si hay error
                renderPublicSiteFallback();
            }
        }

        // Función de fallback para datos locales
        function renderPublicSiteFallback() {
            // Implementación original con localStorage
            // ... (código original)
        }
        
        // --- GEMINI API INTEGRATION ---
        const API_KEY = ""; // Leave empty, will be handled by the environment
        const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${API_KEY}`;
        
        async function callGeminiAPI(prompt, isJson = false) {
            const payload = {
                contents: [{ parts: [{ text: prompt }] }],
            };
            if (isJson) {
                payload.generationConfig = {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: "OBJECT",
                        properties: {
                            "titulo": { "type": "STRING" },
                            "resumen": { "type": "STRING" }
                        },
                        required: ["titulo", "resumen"]
                    }
                };
            }

            try {
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (!response.ok) {
                    throw new Error(`API Error: ${response.statusText}`);
                }
                const result = await response.json();
                const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
                if (!text) {
                    throw new Error("Respuesta inválida de la API");
                }
                return text;
            } catch (error) {
                console.error("Error al llamar a la API de Gemini:", error);
                return isJson ? null : "Hubo un error al generar la respuesta. Por favor, inténtalo de nuevo más tarde.";
            }
        }
        
        // --- LÓGICA DEL GENERADOR DE RUTINAS ---
        const generateWorkoutBtn = document.getElementById('generate-workout-btn');
        const workoutModal = document.getElementById('workout-modal');
        const closeModalBtn = document.getElementById('close-modal-btn');
        const workoutResultContainer = document.getElementById('workout-result');

        generateWorkoutBtn.addEventListener('click', async () => {
            const level = document.getElementById('fitness-level').value;
            const goal = document.getElementById('fitness-goal').value;
            
            const originalButtonText = generateWorkoutBtn.innerHTML;
            generateWorkoutBtn.innerHTML = `<i class="fas fa-spinner fa-spin mr-2"></i>Generando...`;
            generateWorkoutBtn.disabled = true;

            const prompt = `Eres un entrenador personal amigable y motivador llamado 'FitBot'. Crea una rutina de ejercicios simple para una persona de nivel '${level}' cuyo objetivo es '${goal}'.
La rutina debe tener entre 4 y 5 ejercicios.
Para cada ejercicio, proporciona:
- Nombre del ejercicio (en negrita).
- Series y Repeticiones (ej. 3 series de 10-12 repeticiones).
- Una instrucción breve y clara de cómo realizarlo.
- Un emoji relacionado al ejercicio.
Formatea la respuesta en texto plano, bien estructurado. Inicia con un saludo motivador.`;
            
            const result = await callGeminiAPI(prompt);
            
            workoutResultContainer.innerText = result;
            workoutModal.classList.remove('hidden');

            generateWorkoutBtn.innerHTML = originalButtonText;
            generateWorkoutBtn.disabled = false;
        });

        closeModalBtn.addEventListener('click', () => {
            workoutModal.classList.add('hidden');
        });
        
        workoutModal.addEventListener('click', (e) => {
            if (e.target === workoutModal) {
                 workoutModal.classList.add('hidden');
            }
        });

        // --- VISTAS Y NAVEGACIÓN ---
        const publicSite = document.getElementById('public-site');
        const adminPanel = document.getElementById('admin-panel');
        const gymLocatorView = document.getElementById('gym-locator-view');
        const groupClassesView = document.getElementById('group-classes-view');

        function showPublicSite() {
            publicSite.classList.remove('hidden');
            adminPanel.classList.add('hidden');
            gymLocatorView.classList.add('hidden');
            groupClassesView.classList.add('hidden');
            window.location.hash = '';
            window.scrollTo(0, 0);
        }
        
        // --- LÓGICA DEL BUSCADOR DE GIMNASIOS (INSCRIPCIÓN) ---
        const backToSiteFromGymLocatorBtn = document.getElementById('back-to-site-from-gym-locator');
        const gymSearchInput = document.getElementById('gym-search');
        const gymLocatorList = document.getElementById('gym-locator-list');
        const noGymsFoundMessage = document.getElementById('no-gyms-found');
        const gymsCount = document.getElementById('gyms-count');
        
        function renderGymList(gymsToRender) {
            gymsCount.textContent = `${gymsToRender.length} locales encontrados`;
            if (gymsToRender.length === 0) {
                noGymsFoundMessage.classList.remove('hidden');
                gymLocatorList.innerHTML = '';
            } else {
                noGymsFoundMessage.classList.add('hidden');
                const gymCardsHtml = gymsToRender.map(gym => `
                    <div class="bg-gray-800 rounded-lg overflow-hidden flex flex-col group">
                        <img src="${gym.imagen_url}" alt="${gym.nombre}" class="w-full gym-card-img group-hover:scale-105 transition-transform duration-300">
                        <div class="p-4 flex flex-col flex-grow">
                           <div class="flex-grow">
                                <h4 class="text-lg font-bold text-white mb-1">${gym.nombre}</h4>
                                <p class="text-xs text-gray-400 mb-2">${gym.direccion}</p>
                                <a href="#" class="text-sm text-amber-400 hover:underline">Ver gimnasio</a>
                           </div>
                           <hr class="border-gray-700 my-3">
                           <div class="flex justify-between text-center text-xs mb-4">
                                <div>
                                    <p class="font-bold">SMART</p>
                                    <p>S/ 89.90*</p>
                                </div>
                                <div>
                                    <p class="font-bold">BLACK</p>
                                    <p>S/ 79.90*</p>
                                </div>
                                <div>
                                    <p class="font-bold">FIT</p>
                                    <p>S/ 69.90*</p>
                                </div>
                           </div>
                            <a href="#" class="w-full block text-center bg-amber-500 hover:bg-amber-600 text-black font-bold py-2 px-4 rounded-lg transition-colors">
                                ¡Inscríbete ya!
                            </a>
                        </div>
                    </div>
                `).join('');
                gymLocatorList.innerHTML = gymCardsHtml;
            }
        }

        function applyGymFilters() {
            const searchTerm = gymSearchInput.value.toLowerCase();
            
            const selectedFilters = [];
            document.querySelectorAll('#filter-options input[type="checkbox"]:checked').forEach(checkbox => {
                selectedFilters.push(checkbox.value);
            });

            let filteredGyms = appData.gimnasios;
            
            // Filter by search term
            if (searchTerm) {
                filteredGyms = filteredGyms.filter(gym => 
                    gym.nombre.toLowerCase().includes(searchTerm) || 
                    gym.direccion.toLowerCase().includes(searchTerm)
                );
            }

            // Filter by selected features
            if (selectedFilters.length > 0) {
                filteredGyms = filteredGyms.filter(gym => 
                    selectedFilters.every(filter => gym.features.includes(filter))
                );
            }

            renderGymList(filteredGyms);
        }
        
        function showGymLocator() {
            publicSite.classList.add('hidden');
            adminPanel.classList.add('hidden');
            gymLocatorView.classList.remove('hidden');
            groupClassesView.classList.add('hidden');
            window.scrollTo(0, 0);
            applyGymFilters();
        }

        function addInscribeteListeners() {
            document.querySelectorAll('.inscribete-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    showGymLocator();
                });
            });
        }
        
        backToSiteFromGymLocatorBtn.addEventListener('click', showPublicSite);
        gymSearchInput.addEventListener('input', applyGymFilters);

        // --- LÓGICA DEL MODAL DE FILTROS ---
        const filterModal = document.getElementById('filter-modal');
        const openFilterBtn = document.getElementById('filter-btn');
        const closeFilterBtn = document.getElementById('close-filter-btn');
        const applyFiltersBtn = document.getElementById('apply-filters-btn');
        const clearFiltersBtn = document.getElementById('clear-filters-btn');
        const filterOptionsContainer = document.getElementById('filter-options');

        function renderFilterOptions() {
            let html = '';
            for (const category in filterOptions) {
                html += `<div><h4 class="font-bold text-lg mb-3">${category}</h4><div class="space-y-2">`;
                filterOptions[category].forEach(option => {
                    html += `
                        <label class="flex items-center space-x-3 cursor-pointer">
                            <input type="checkbox" value="${option.id}" class="form-checkbox h-5 w-5 bg-gray-700 border-gray-600 rounded text-amber-500 focus:ring-amber-500">
                            <span>${option.label}</span>
                        </label>
                    `;
                });
                html += `</div></div>`;
            }
            filterOptionsContainer.innerHTML = html;
        }

        openFilterBtn.addEventListener('click', () => filterModal.classList.add('open'));
        closeFilterBtn.addEventListener('click', () => filterModal.classList.remove('open'));
        filterModal.addEventListener('click', (e) => {
            if (e.target === filterModal) {
                filterModal.classList.remove('open');
            }
        });

        applyFiltersBtn.addEventListener('click', () => {
            applyGymFilters();
            filterModal.classList.remove('open');
        });

        clearFiltersBtn.addEventListener('click', () => {
            document.querySelectorAll('#filter-options input[type="checkbox"]').forEach(checkbox => {
                checkbox.checked = false;
            });
            applyGymFilters();
        });

        // --- LÓGICA PÁGINA CLASES GRUPALES ---
        const seeAllClassesBtn = document.getElementById('see-all-classes-btn');
        const backToSiteFromClassesBtn = document.getElementById('back-to-site-from-classes');
        const allClassesContainer = document.getElementById('all-classes-container');

        function renderAllClasses() {
             allClassesContainer.innerHTML = appData.clases.map(clase => `
                <div class="bg-gray-800 rounded-lg overflow-hidden flex flex-col">
                    <div class="relative">
                        <img src="${clase.imagen_url}" alt="${clase.nombre}" class="w-full h-48 object-cover">
                        <div class="absolute bottom-0 left-0 bg-amber-500 text-black font-bold px-4 py-1">${clase.nombre}</div>
                    </div>
                    <div class="p-6 flex flex-col flex-grow text-left">
                        <div class="flex gap-6 text-sm mb-4">
                            <div class="flex items-center gap-2"><i class="far fa-clock text-amber-400"></i><span>Duración<br><strong>${clase.duracion}</strong></span></div>
                            <div class="flex items-center gap-2"><i class="fas fa-bolt text-amber-400"></i><span>Intensidad<br><strong>${clase.intensidad}</strong></span></div>
                        </div>
                        <p class="text-gray-300 text-sm mb-4 flex-grow">
                            ${clase.descripcion}
                        </p>
                        <a href="#" class="font-semibold text-amber-400 hover:underline">Más detalles</a>
                    </div>
                </div>
            `).join('');
        }

        function showGroupClasses() {
            publicSite.classList.add('hidden');
            adminPanel.classList.add('hidden');
            gymLocatorView.classList.add('hidden');
            groupClassesView.classList.remove('hidden');
            window.scrollTo(0, 0);
            renderAllClasses();
        }

        seeAllClassesBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showGroupClasses();
        });
        backToSiteFromClassesBtn.addEventListener('click', showPublicSite);


        // --- SISTEMA DE AUTENTICACIÓN ---
        const loginModal = document.getElementById('login-modal');
        const registerModal = document.getElementById('register-modal');
        const forgotPasswordModal = document.getElementById('forgot-password-modal');
        const loginBtn = document.getElementById('login-btn');
        const mobileLoginBtn = document.getElementById('mobile-login-btn');
        const closeLoginModal = document.getElementById('close-login-modal');
        const closeRegisterModal = document.getElementById('close-register-modal');
        const closeForgotModal = document.getElementById('close-forgot-modal');
        const userLoginForm = document.getElementById('user-login-form');
        const userRegisterForm = document.getElementById('user-register-form');
        const forgotPasswordForm = document.getElementById('forgot-password-form');
        const userEmailInput = document.getElementById('user-email');
        const userPasswordInput = document.getElementById('user-password');
        const loginErrorMessage = document.getElementById('login-error-message');
        const registerErrorMessage = document.getElementById('register-error-message');
        const registerSuccessMessage = document.getElementById('register-success-message');
        const forgotErrorMessage = document.getElementById('forgot-error-message');
        const forgotSuccessMessage = document.getElementById('forgot-success-message');
        const adminLink = document.getElementById('admin-link');
        
        // Enlaces de navegación entre modales
        const registerLink = document.getElementById('register-link');
        const backToLoginLink = document.getElementById('back-to-login-link');
        const forgotPasswordLink = document.getElementById('forgot-password-link');
        const backToLoginFromForgot = document.getElementById('back-to-login-from-forgot');
        
        // Credenciales de administrador
        const ADMIN_CREDENTIALS = {
            email: "admin@fitclub.com",
            password: "admin123"
        };
        
        // Estado de autenticación
        let isAuthenticated = false;
        let currentUser = null;
        
        // Base de datos de usuarios (simulada en localStorage)
        let usersDatabase = JSON.parse(localStorage.getItem('fitClubUsers')) || [];
        
        // Verificar si hay sesión guardada
        function checkStoredSession() {
            const storedAuth = localStorage.getItem('fitClubAuth');
            if (storedAuth) {
                const authData = JSON.parse(storedAuth);
                if (authData.isAuthenticated && authData.user) {
                    isAuthenticated = true;
                    currentUser = authData.user;
                    updateUIForAuthenticatedUser();
                }
            }
        }
        
        // Actualizar UI para usuario autenticado
        function updateUIForAuthenticatedUser() {
            if (isAuthenticated && currentUser) {
                // Mostrar enlace del panel de administración
                adminLink.classList.remove('hidden');
                
                // Cambiar botones de login por logout
                const loginButtons = [loginBtn, mobileLoginBtn];
                loginButtons.forEach(btn => {
                    if (btn) {
                        btn.innerHTML = `<i class="fas fa-sign-out-alt mr-2"></i>Cerrar Sesión`;
                        btn.onclick = logout;
                    }
                });
            }
        }
        
        // Función de logout
        function logout() {
            isAuthenticated = false;
            currentUser = null;
            localStorage.removeItem('fitClubAuth');
            
            // Restaurar botones de login
            const loginButtons = [loginBtn, mobileLoginBtn];
            loginButtons.forEach(btn => {
                if (btn) {
                    btn.innerHTML = `<i class="fas fa-sign-in-alt mr-2"></i>Iniciar Sesión`;
                    btn.onclick = showLoginModal;
                }
            });
            
            // Ocultar enlace del panel de administración
            adminLink.classList.add('hidden');
            
            // Si está en el panel de admin, volver al sitio público
            if (!publicSite.classList.contains('hidden')) {
                showPublicSite();
            }
        }
        
        // Mostrar modal de login
        function showLoginModal() {
            loginModal.classList.remove('hidden');
            userEmailInput.focus();
        }
        
        // Cerrar modal de login
        function closeLoginModalHandler() {
            loginModal.classList.add('hidden');
            userLoginForm.reset();
            loginErrorMessage.classList.add('hidden');
        }
        
        // Verificar credenciales
        function authenticateUser(email, password) {
            // Verificar si es administrador
            if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
                isAuthenticated = true;
                currentUser = {
                    email: email,
                    role: 'admin',
                    name: 'Administrador'
                };
                
                // Guardar sesión en localStorage
                localStorage.setItem('fitClubAuth', JSON.stringify({
                    isAuthenticated: true,
                    user: currentUser
                }));
                
                return true;
            }
            
            // Verificar usuarios registrados
            const user = usersDatabase.find(u => u.email === email && u.password === password);
            if (user) {
                isAuthenticated = true;
                currentUser = {
                    email: user.email,
                    role: 'user',
                    name: user.name,
                    phone: user.phone
                };
                
                // Guardar sesión en localStorage
                localStorage.setItem('fitClubAuth', JSON.stringify({
                    isAuthenticated: true,
                    user: currentUser
                }));
                
                return true;
            }
            
            return false;
        }
        
        // Registrar nuevo usuario
        function registerUser(userData) {
            // Verificar si el email ya existe
            const existingUser = usersDatabase.find(u => u.email === userData.email);
            if (existingUser) {
                return { success: false, message: 'Este email ya está registrado' };
            }
            
            // Verificar que las contraseñas coincidan
            if (userData.password !== userData.confirmPassword) {
                return { success: false, message: 'Las contraseñas no coinciden' };
            }
            
            // Verificar longitud de contraseña
            if (userData.password.length < 6) {
                return { success: false, message: 'La contraseña debe tener al menos 6 caracteres' };
            }
            
            // Crear nuevo usuario
            const newUser = {
                id: Date.now().toString(),
                name: userData.name,
                email: userData.email,
                phone: userData.phone,
                password: userData.password,
                createdAt: new Date().toISOString()
            };
            
            // Agregar a la base de datos
            usersDatabase.push(newUser);
            localStorage.setItem('fitClubUsers', JSON.stringify(usersDatabase));
            
            return { success: true, message: 'Usuario registrado exitosamente' };
        }
        
        // Recuperar contraseña
        function recoverPassword(email) {
            const user = usersDatabase.find(u => u.email === email);
            if (!user) {
                return { success: false, message: 'Email no encontrado' };
            }
            
            // En un sistema real, aquí se enviaría un email
            // Por ahora, simulamos el envío
            return { success: true, message: 'Instrucciones enviadas a tu email' };
        }
        
        // Event listeners para autenticación
        loginBtn.addEventListener('click', showLoginModal);
        mobileLoginBtn.addEventListener('click', showLoginModal);
        closeLoginModal.addEventListener('click', closeLoginModalHandler);
        closeRegisterModal.addEventListener('click', () => {
            registerModal.classList.add('hidden');
            userRegisterForm.reset();
            registerErrorMessage.classList.add('hidden');
            registerSuccessMessage.classList.add('hidden');
        });
        closeForgotModal.addEventListener('click', () => {
            forgotPasswordModal.classList.add('hidden');
            forgotPasswordForm.reset();
            forgotErrorMessage.classList.add('hidden');
            forgotSuccessMessage.classList.add('hidden');
        });
        
        // Navegación entre modales
        registerLink.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.classList.add('hidden');
            registerModal.classList.remove('hidden');
        });
        
        backToLoginLink.addEventListener('click', (e) => {
            e.preventDefault();
            registerModal.classList.add('hidden');
            loginModal.classList.remove('hidden');
        });
        
        forgotPasswordLink.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.classList.add('hidden');
            forgotPasswordModal.classList.remove('hidden');
        });
        
        backToLoginFromForgot.addEventListener('click', (e) => {
            e.preventDefault();
            forgotPasswordModal.classList.add('hidden');
            loginModal.classList.remove('hidden');
        });
        
        // Cerrar modales al hacer clic fuera
        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                closeLoginModalHandler();
            }
        });
        
        registerModal.addEventListener('click', (e) => {
            if (e.target === registerModal) {
                registerModal.classList.add('hidden');
                userRegisterForm.reset();
                registerErrorMessage.classList.add('hidden');
                registerSuccessMessage.classList.add('hidden');
            }
        });
        
        forgotPasswordModal.addEventListener('click', (e) => {
            if (e.target === forgotPasswordModal) {
                forgotPasswordModal.classList.add('hidden');
                forgotPasswordForm.reset();
                forgotErrorMessage.classList.add('hidden');
                forgotSuccessMessage.classList.add('hidden');
            }
        });
        
        // Manejar envío del formulario de login
        userLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = userEmailInput.value.trim();
            const password = userPasswordInput.value;
            
            if (authenticateUser(email, password)) {
                closeLoginModalHandler();
                updateUIForAuthenticatedUser();
                const welcomeMessage = currentUser.role === 'admin' ? 
                    '¡Bienvenido, Administrador!' : 
                    `¡Bienvenido, ${currentUser.name}!`;
                showToast(welcomeMessage);
            } else {
                loginErrorMessage.classList.remove('hidden');
            }
        });
        
        // Manejar envío del formulario de registro
        userRegisterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const userData = {
                name: document.getElementById('register-name').value.trim(),
                email: document.getElementById('register-email').value.trim(),
                phone: document.getElementById('register-phone').value.trim(),
                password: document.getElementById('register-password').value,
                confirmPassword: document.getElementById('register-confirm-password').value
            };
            
            const result = registerUser(userData);
            
            if (result.success) {
                registerErrorMessage.classList.add('hidden');
                registerSuccessMessage.classList.remove('hidden');
                userRegisterForm.reset();
                
                // Auto-cerrar modal después de 2 segundos
                setTimeout(() => {
                    registerModal.classList.add('hidden');
                    registerSuccessMessage.classList.add('hidden');
                    loginModal.classList.remove('hidden');
                }, 2000);
            } else {
                registerSuccessMessage.classList.add('hidden');
                registerErrorMessage.textContent = result.message;
                registerErrorMessage.classList.remove('hidden');
            }
        });
        
        // Manejar envío del formulario de recuperación de contraseña
        forgotPasswordForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('forgot-email').value.trim();
            
            const result = recoverPassword(email);
            
            if (result.success) {
                forgotErrorMessage.classList.add('hidden');
                forgotSuccessMessage.classList.remove('hidden');
                forgotPasswordForm.reset();
                
                // Auto-cerrar modal después de 3 segundos
                setTimeout(() => {
                    forgotPasswordModal.classList.add('hidden');
                    forgotSuccessMessage.classList.add('hidden');
                    loginModal.classList.remove('hidden');
                }, 3000);
            } else {
                forgotSuccessMessage.classList.add('hidden');
                forgotErrorMessage.textContent = result.message;
                forgotErrorMessage.classList.remove('hidden');
            }
        });

        // --- LÓGICA DEL PANEL DE ADMINISTRADOR ---
        const adminLoginView = document.getElementById('admin-login-view');
        const adminDashboardView = document.getElementById('admin-dashboard-view');
        const adminLoginForm = document.getElementById('admin-login-form');
        const passwordInput = document.getElementById('password');
        const loginError = document.getElementById('login-error');
        const backToSiteBtnLogin = document.getElementById('back-to-site-btn-login');
        const logoutBtn = document.getElementById('logout-btn');
        
        const mainActionButtons = document.getElementById('main-action-buttons');
        const adminEditModal = document.getElementById('admin-edit-modal');
        const adminModalTitle = document.getElementById('admin-modal-title');
        const adminModalBody = document.getElementById('admin-modal-body');
        const adminModalForm = document.getElementById('admin-modal-form');
        const cancelModalBtn = document.getElementById('cancel-modal-btn');

        const toast = document.getElementById('toast-notification');
        const toastMessage = document.getElementById('toast-message');
        const confirmationModal = document.getElementById('confirmation-modal');
        const confirmDeleteBtn = document.getElementById('confirm-delete-btn');
        const cancelDeleteBtn = document.getElementById('cancel-delete-btn');
        let itemToDelete = { type: null, index: null };

        const ADMIN_PASSWORD = "admin";
        
        function showToast(message) {
            toastMessage.textContent = message;
            toast.classList.remove('opacity-0', 'translate-y-10');
            setTimeout(() => {
                toast.classList.add('opacity-0', 'translate-y-10');
            }, 3000);
        }

        function setupAdminNavigation() {
            const navLinks = document.querySelectorAll('.admin-nav-link');
            const contentSections = document.querySelectorAll('.admin-content-section');
            const sectionTitle = document.getElementById('admin-section-title');

            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                    
                    const targetId = link.dataset.target;
                    contentSections.forEach(section => {
                        section.id === targetId ? section.classList.remove('hidden') : section.classList.add('hidden');
                    });
                    
                    sectionTitle.textContent = link.dataset.title;

                    // Update main action buttons
                    mainActionButtons.innerHTML = '';
                    if (targetId === 'admin-settings-content' || targetId === 'admin-content-content') {
                         mainActionButtons.innerHTML = `<button type="submit" form="${targetId.replace('-content', '-form')}" class="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"><i class="fas fa-save mr-2"></i>Guardar Cambios</button>`;
                    }
                });
            });
        }

        function showAdminLogin() {
            publicSite.classList.add('hidden');
            gymLocatorView.classList.add('hidden');
            groupClassesView.classList.add('hidden');
            adminPanel.classList.remove('hidden');
            adminLoginView.classList.remove('hidden');
            adminDashboardView.classList.add('hidden');
        }

        function showAdminDashboard() {
            adminLoginView.classList.add('hidden');
            adminDashboardView.classList.remove('hidden');
            renderAdminDashboard();
            if (!adminDashboardView.dataset.navSetup) {
                setupAdminNavigation();
                adminDashboardView.dataset.navSetup = 'true';
            }
             // Activar la vista del dashboard por defecto
            document.querySelector('.admin-nav-link[data-target="admin-dashboard-content"]').click();
        }
        
        adminLink.addEventListener('click', (e) => { 
            e.preventDefault(); 
            if (isAuthenticated) {
                // Ocultar el sitio público y mostrar el panel de administración
                publicSite.classList.add('hidden');
                gymLocatorView.classList.add('hidden');
                groupClassesView.classList.add('hidden');
                adminPanel.classList.remove('hidden');
                showAdminDashboard();
            } else {
                showAdminLogin();
            }
        });
        backToSiteBtnLogin.addEventListener('click', showPublicSite);
        logoutBtn.addEventListener('click', async () => { 
            try {
                const response = await fetch('api/auth.php?action=logout');
                const data = await response.json();
                
                if (data.success) {
                    passwordInput.value = ''; 
                    logout();
                    showPublicSite();
                    showToast('Sesión cerrada');
                }
            } catch (error) {
                console.error('Error en logout:', error);
                passwordInput.value = ''; 
                logout();
                showPublicSite();
            }
        });
        
        adminLoginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            try {
                const formData = new FormData();
                formData.append('password', passwordInput.value);
                
                const response = await fetch('api/auth.php?action=login', {
                    method: 'POST',
                    body: formData
                });
                
                const data = await response.json();
                
                if (data.success) {
                    loginError.classList.add('hidden');
                    showAdminDashboard();
                    showToast('Login exitoso');
                } else {
                    loginError.classList.remove('hidden');
                    showToast(data.message);
                }
            } catch (error) {
                console.error('Error en login:', error);
                loginError.classList.remove('hidden');
                showToast('Error de conexión');
            }
        });
        
        async function renderAdminDashboard() {
            try {
                // Cargar datos desde la API
                const [planes, gimnasios, clases, blog, testimonios] = await Promise.all([
                    apiManager.getPlanes(),
                    apiManager.getGimnasios(),
                    apiManager.getClases(),
                    apiManager.getBlog(),
                    apiManager.getTestimonios()
                ]);

                // Actualizar datos locales
                appData.planes = planes;
                appData.gimnasios = gimnasios;
                appData.clases = clases;
                appData.blog = blog;
                appData.testimonios = testimonios;

                // Render Dashboard Stats
                document.getElementById('admin-dashboard-content').innerHTML = `
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div class="bg-gray-700 p-6 rounded-lg shadow-md text-center flex items-center justify-center gap-4">
                            <i class="fas fa-clipboard-list text-4xl text-amber-400"></i>
                            <div class="text-left">
                                <p class="text-5xl font-bold">${planes.length}</p>
                                <p class="text-gray-400">Planes Activos</p>
                            </div>
                        </div>
                        <div class="bg-gray-700 p-6 rounded-lg shadow-md text-center flex items-center justify-center gap-4">
                            <i class="fas fa-map-marked-alt text-4xl text-amber-400"></i>
                            <div class="text-left">
                                <p class="text-5xl font-bold">${gimnasios.length}</p>
                                <p class="text-gray-400">Gimnasios</p>
                            </div>
                        </div>
                        <div class="bg-gray-700 p-6 rounded-lg shadow-md text-center flex items-center justify-center gap-4">
                            <i class="fas fa-dumbbell text-4xl text-amber-400"></i>
                            <div class="text-left">
                                <p class="text-5xl font-bold">${clases.length}</p>
                                <p class="text-gray-400">Clases Grupales</p>
                            </div>
                        </div>
                        <div class="bg-gray-700 p-6 rounded-lg shadow-md text-center flex items-center justify-center gap-4">
                            <i class="fas fa-newspaper text-4xl text-amber-400"></i>
                            <div class="text-left">
                                <p class="text-5xl font-bold">${blog.length}</p>
                                <p class="text-gray-400">Artículos del Blog</p>
                            </div>
                        </div>
                    </div>
                    <div class="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="bg-gray-700 p-6 rounded-lg shadow-md text-center">
                            <i class="fas fa-star text-4xl text-amber-400 mb-4"></i>
                            <p class="text-3xl font-bold">${testimonios.length}</p>
                            <p class="text-gray-400">Testimonios</p>
                        </div>
                        <div class="bg-gray-700 p-6 rounded-lg shadow-md text-center">
                            <i class="fas fa-chart-line text-4xl text-amber-400 mb-4"></i>
                            <p class="text-3xl font-bold">100%</p>
                            <p class="text-gray-400">Satisfacción</p>
                        </div>
                    </div>
                `;

                // Render content as tables
                renderAdminTable('planes', ['Nombre', 'Precio Promo', 'Precio Completo'], item => [item.nombre, `S/ ${item.precio_promo}`, `S/ ${item.precio_completo}`]);
                renderAdminTable('gimnasios', ['Nombre', 'Dirección'], item => [item.nombre, item.direccion]);
                renderAdminTable('clases', ['Nombre', 'Duración', 'Intensidad'], item => [item.nombre, item.duracion, item.intensidad]);
                renderAdminTable('blog', ['Título', 'Resumen'], item => [item.titulo, item.resumen.substring(0, 50) + '...']);
                renderAdminTable('testimonios', ['Cliente', 'Testimonio'], item => [item.nombre, item.testimonio.substring(0, 50) + '...']);

                // Render Settings
                renderSettingsForm();
                // Render Page Content Form
                renderPageContentForm();

                addDeleteListeners();
            } catch (error) {
                console.error('Error cargando datos del admin:', error);
                showToast('Error al cargar los datos del panel de administración.');
            }
        }
        
        function renderAdminTable(type, headers, rowBuilder) {
            const container = document.getElementById(`admin-${type}-container`);
            if (!container) return;
            const singularType = type.slice(0, -1); // e.g., 'planes' -> 'plan'
            
            const tableHeaders = headers.map(h => `<th scope="col" class="px-6 py-3">${h}</th>`).join('');
            const tableRows = appData[type].map((item, index) => {
                const rowData = rowBuilder(item).map(d => `<td class="px-6 py-4">${d}</td>`).join('');
                return `
                    <tr class="bg-gray-800 border-b border-gray-700 hover:bg-gray-700/50">
                        ${rowData}
                        <td class="px-6 py-4 text-right">
                             <button class="edit-btn w-8 h-8 flex items-center justify-center rounded-full bg-gray-500 text-gray-200 hover:bg-blue-600 hover:text-white transition-colors" data-type="${type}" data-index="${index}" title="Editar"><i class="fas fa-pencil-alt"></i></button>
                        </td>
                    </tr>
                `;
            }).join('');

            mainActionButtons.innerHTML = `<button onclick="openEditModal('${type}')" class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"><i class="fas fa-plus mr-2"></i>Añadir ${singularType}</button>`;
            
            container.innerHTML = `
                <div class="bg-gray-800 rounded-lg shadow-md">
                    <div class="overflow-x-auto">
                        <table class="w-full text-sm text-left">
                            <thead class="text-xs text-gray-300 uppercase bg-gray-600">
                                <tr>${tableHeaders}<th scope="col" class="px-6 py-3 text-right">Acciones</th></tr>
                            </thead>
                            <tbody>${tableRows}</tbody>
                        </table>
                    </div>
                </div>
            `;
            
            // Add event listeners for the new buttons
            container.querySelectorAll('.edit-btn').forEach(btn => btn.addEventListener('click', function() {
                openEditModal(this.dataset.type, this.dataset.index);
            }));
        }

        cancelModalBtn.addEventListener('click', () => adminEditModal.classList.add('hidden'));

        function addDeleteListeners() {
            // This function is now mostly handled by renderAdminTable, but we keep it for pagos
             document.querySelectorAll('#pagos-table-body .delete-btn').forEach(btn => {
                btn.replaceWith(btn.cloneNode(true));
            });
             document.querySelectorAll('#pagos-table-body .delete-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    itemToDelete.type = this.dataset.type;
                    itemToDelete.index = this.dataset.index;
                    confirmationModal.classList.remove('hidden');
                });
            });
        }
        
        cancelDeleteBtn.addEventListener('click', () => {
            confirmationModal.classList.add('hidden');
            itemToDelete = { type: null, index: null };
        });

        confirmDeleteBtn.addEventListener('click', async () => {
            if (itemToDelete.type !== null && itemToDelete.index !== null) {
                try {
                    const item = appData[itemToDelete.type][itemToDelete.index];
                    let result;
                    
                    switch(itemToDelete.type) {
                        case 'planes':
                            result = await apiManager.deletePlan(item.id);
                            break;
                        case 'gimnasios':
                            result = await apiManager.deleteGimnasio(item.id);
                            break;
                        case 'clases':
                            result = await apiManager.deleteClase(item.id);
                            break;
                        case 'blog':
                            result = await apiManager.deleteBlog(item.id);
                            break;
                        case 'testimonios':
                            result = await apiManager.deleteTestimonio(item.id);
                            break;
                    }
                    
                    showToast('Elemento eliminado correctamente.');
                    await renderAdminDashboard();
                    await renderPublicSite();
                } catch (error) {
                    console.error('Error eliminando elemento:', error);
                    showToast('Error al eliminar el elemento.');
                }
            }
            confirmationModal.classList.add('hidden');
            itemToDelete = { type: null, index: null };
        });
        
        // --- GEMINI PARA BLOG EN ADMIN ---
        async function generateBlogIdea() {
            const btn = document.getElementById('generate-blog-idea-btn');
            const originalButtonText = btn.innerHTML;
            btn.innerHTML = `<i class="fas fa-spinner fa-spin mr-2"></i>Generando...`;
            btn.disabled = true;

            const prompt = `Eres un estratega de contenido creativo para un blog de fitness. Genera una idea para una publicación de blog atractiva y llamativa. La respuesta debe ser un objeto JSON con dos claves: 'titulo' (el título) y 'resumen' (un resumen breve de 2 oraciones). El tema debe ser relevante para los asistentes al gimnasio, cubriendo temas como nutrición, consejos de entrenamiento o motivación.`;
            const resultText = await callGeminiAPI(prompt, true);
            
            if (resultText) {
                try {
                    const resultJson = JSON.parse(resultText);
                    appData.blog.unshift({
                        titulo: resultJson.titulo,
                        resumen: resultJson.resumen,
                        imagen: "https://placehold.co/600x400/9333ea/FFFFFF?text=Idea+IA"
                    });
                    renderAdminDashboard();
                    showToast('Nueva idea de blog generada con IA.');
                } catch(e) {
                    console.error("Error al parsear JSON de la idea del blog", e);
                    showToast('Error al generar idea.');
                }
            }

            btn.innerHTML = originalButtonText;
            btn.disabled = false;
        }

        // --- LÓGICA DEL MODAL DE EDICIÓN ---
        function openEditModal(type, index = null) {
            const isNew = index === null;
            const item = isNew ? {} : { ...appData[type][index] };
            
            adminModalTitle.textContent = isNew ? `Añadir Nuevo ${type.slice(0,-1)}` : `Editar ${item.nombre || item.titulo}`;
            
            let formHtml = '';
            // Define fields for each type
            const fieldsConfig = {
                planes: [
                    { id: 'nombre', label: 'Nombre', type: 'text'},
                    { id: 'precio', label: 'Precio Promo (S/)', type: 'text'},
                    { id: 'precioCompleto', label: 'Precio Completo (S/)', type: 'text'},
                    { id: 'promocion', label: 'Texto Promoción', type: 'text'},
                    { id: 'fidelidad', label: 'Fidelidad', type: 'text'},
                    { id: 'beneficios', label: 'Beneficios (uno por línea)', type: 'textarea'},
                ],
                gimnasios: [
                    { id: 'nombre', label: 'Nombre', type: 'text'},
                    { id: 'direccion', label: 'Dirección', type: 'text'},
                    { id: 'horario', label: 'Horario', type: 'text'},
                    { id: 'imagen', label: 'URL de Imagen', type: 'text'},
                    { id: 'features', label: 'Features (separadas por coma)', type: 'text'},
                ],
                clases: [
                    { id: 'nombre', label: 'Nombre', type: 'text'},
                    { id: 'duracion', label: 'Duración', type: 'text'},
                    { id: 'intensidad', label: 'Intensidad', type: 'text'},
                    { id: 'imagen', label: 'URL de Imagen', type: 'text'},
                    { id: 'descripcion', label: 'Descripción', type: 'textarea'},
                ],
                blog: [
                    { id: 'titulo', label: 'Título', type: 'text'},
                    { id: 'imagen', label: 'URL de Imagen', type: 'text'},
                    { id: 'resumen', label: 'Resumen', type: 'textarea'},
                ],
                testimonios: [
                    { id: 'nombre', label: 'Nombre Cliente', type: 'text'},
                    { id: 'imagen', label: 'URL de Imagen', type: 'text'},
                    { id: 'testimonio', label: 'Testimonio', type: 'textarea'},
                ]
            };
            
            fieldsConfig[type].forEach(field => {
                const value = Array.isArray(item[field.id]) ? item[field.id].join('\n') : (item[field.id] || '');
                if (field.type === 'textarea') {
                    formHtml += `<div><label for="${field.id}" class="block text-sm mb-2 text-gray-300">${field.label}</label><textarea id="${field.id}" name="${field.id}" class="w-full bg-gray-600 p-2 rounded border border-gray-500 h-24">${value}</textarea></div>`;
                } else {
                    formHtml += `<div><label for="${field.id}" class="block text-sm mb-2 text-gray-300">${field.label}</label><input type="${field.type}" id="${field.id}" name="${field.id}" value="${value}" class="w-full bg-gray-600 p-2 rounded border border-gray-500"></div>`;
                }
            });

            adminModalBody.innerHTML = `<div class="space-y-4">${formHtml}</div>`;
            adminModalForm.dataset.type = type;
            adminModalForm.dataset.index = isNew ? '' : index;
            adminEditModal.classList.remove('hidden');
        }

        adminModalForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const { type, index } = this.dataset;
            const isNew = index === '';

            let updatedItem = {};
            for (let [key, value] of formData.entries()) {
                if (key === 'beneficios' || key === 'features') {
                    updatedItem[key] = value.split('\n').map(s => s.trim()).filter(Boolean);
                } else {
                    updatedItem[key] = value;
                }
            }
            
            try {
                if (isNew) {
                    // Crear nuevo elemento
                    let result;
                    switch(type) {
                        case 'planes':
                            result = await apiManager.createPlan(updatedItem);
                            break;
                        case 'gimnasios':
                            result = await apiManager.createGimnasio(updatedItem);
                            break;
                        case 'clases':
                            result = await apiManager.createClase(updatedItem);
                            break;
                        case 'blog':
                            result = await apiManager.createBlog(updatedItem);
                            break;
                        case 'testimonios':
                            result = await apiManager.createTestimonio(updatedItem);
                            break;
                    }
                    showToast('Elemento añadido con éxito.');
                } else {
                    // Actualizar elemento existente
                    updatedItem.id = appData[type][index].id;
                    let result;
                    switch(type) {
                        case 'planes':
                            result = await apiManager.updatePlan(updatedItem);
                            break;
                        case 'gimnasios':
                            result = await apiManager.updateGimnasio(updatedItem);
                            break;
                        case 'clases':
                            result = await apiManager.updateClase(updatedItem);
                            break;
                        case 'blog':
                            result = await apiManager.updateBlog(updatedItem);
                            break;
                        case 'testimonios':
                            result = await apiManager.updateTestimonio(updatedItem);
                            break;
                    }
                    showToast('Elemento actualizado con éxito.');
                }
                
                // Recargar datos y actualizar UI
                await renderAdminDashboard();
                await renderPublicSite();
                adminEditModal.classList.add('hidden');
            } catch (error) {
                console.error('Error guardando elemento:', error);
                showToast('Error al guardar el elemento.');
            }
        });

        // --- LÓGICA DE AJUSTES GENERALES ---
        function renderSettingsForm() {
            const settings = appData.settings;
            const formContainer = document.getElementById('admin-settings-form');
            const footerLinksToText = (links) => links.map(l => `${l.text}|${l.url}`).join('\n');

            formContainer.innerHTML = `
                <div class="space-y-8">
                    <!-- Ajustes del Sitio -->
                    <div class="bg-gray-800 p-6 rounded-lg shadow-md">
                        <h3 class="text-xl font-bold mb-4">Ajustes del Sitio</h3>
                        <div>
                            <label for="siteName" class="block text-sm mb-2 text-gray-300">Nombre del Sitio</label>
                            <input type="text" id="siteName" name="siteName" value="${settings.siteName}" class="w-full bg-gray-600 p-2 rounded border border-gray-500">
                        </div>
                    </div>
                    <!-- Redes Sociales -->
                    <div class="bg-gray-800 p-6 rounded-lg shadow-md">
                        <h3 class="text-xl font-bold mb-4">Redes Sociales</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            ${Object.keys(settings.social).map(key => `
                                <div>
                                    <label for="social-${key}" class="block text-sm mb-2 text-gray-300 capitalize">${key}</label>
                                    <input type="text" id="social-${key}" name="social.${key}" value="${settings.social[key]}" class="w-full bg-gray-600 p-2 rounded border border-gray-500">
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <!-- Enlaces del Footer -->
                    <div class="bg-gray-800 p-6 rounded-lg shadow-md">
                        <h3 class="text-xl font-bold mb-4">Enlaces del Footer</h3>
                        <p class="text-sm text-gray-400 mb-4">Formato por línea: <span class="font-mono bg-gray-700 px-1 rounded">Texto del Enlace|URLCompleta</span></p>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label for="footerCol1" class="block text-sm mb-2 text-gray-300">Columna 1 (FitClub)</label>
                                <textarea id="footerCol1" name="footerLinks.col1" class="w-full bg-gray-600 p-2 rounded border border-gray-500 h-32">${footerLinksToText(settings.footerLinks.col1)}</textarea>
                            </div>
                            <div>
                                <label for="footerCol2" class="block text-sm mb-2 text-gray-300">Columna 2 (FitClub)</label>
                                <textarea id="footerCol2" name="footerLinks.col2" class="w-full bg-gray-600 p-2 rounded border border-gray-500 h-32">${footerLinksToText(settings.footerLinks.col2)}</textarea>
                            </div>
                            <div>
                                <label for="footerCol3" class="block text-sm mb-2 text-gray-300">Columna 3 (Planes)</label>
                                <textarea id="footerCol3" name="footerLinks.col3" class="w-full bg-gray-600 p-2 rounded border border-gray-500 h-32">${footerLinksToText(settings.footerLinks.col3)}</textarea>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        document.getElementById('admin-settings-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const newSettings = {
                siteName: formData.get('siteName'),
                social: {
                    facebook: formData.get('social.facebook'),
                    instagram: formData.get('social.instagram'),
                    youtube: formData.get('social.youtube'),
                    tiktok: formData.get('social.tiktok'),
                    linkedin: formData.get('social.linkedin'),
                },
                footerLinks: {
                    col1: formData.get('footerLinks.col1').split('\n').map(s => ({text: s.split('|')[0], url: s.split('|')[1] || '#'})).filter(l => l.text),
                    col2: formData.get('footerLinks.col2').split('\n').map(s => ({text: s.split('|')[0], url: s.split('|')[1] || '#'})).filter(l => l.text),
                    col3: formData.get('footerLinks.col3').split('\n').map(s => ({text: s.split('|')[0], url: s.split('|')[1] || '#'})).filter(l => l.text),
                }
            };
            appData.settings = newSettings;
            saveData();
            showToast('Ajustes generales guardados.');
            renderPublicSite();
        });

        // --- LÓGICA DE CONTENIDO DE PÁGINA ---
        function renderPageContentForm() {
            const content = appData.pageContent;
            const formContainer = document.getElementById('admin-content-form');

            formContainer.innerHTML = `
                <div class="space-y-8">
                    <!-- Hero Section -->
                    <div class="bg-gray-800 p-6 rounded-lg shadow-md">
                        <h3 class="text-xl font-bold mb-4">Sección Principal (Hero)</h3>
                        <div class="space-y-4">
                            <div>
                                <label for="content-hero-title" class="block text-sm mb-2 text-gray-300">Título Principal (permite HTML)</label>
                                <textarea id="content-hero-title" name="hero.title" class="w-full bg-gray-600 p-2 rounded border border-gray-500 h-20">${content.hero.title}</textarea>
                            </div>
                            <div>
                                <label for="content-hero-subtitle" class="block text-sm mb-2 text-gray-300">Subtítulo</label>
                                <textarea id="content-hero-subtitle" name="hero.subtitle" class="w-full bg-gray-600 p-2 rounded border border-gray-500 h-20">${content.hero.subtitle}</textarea>
                            </div>
                            <div>
                                <label for="content-hero-bg" class="block text-sm mb-2 text-gray-300">URL Imagen de Fondo</label>
                                <input type="text" id="content-hero-bg" name="hero.backgroundImage" value="${content.hero.backgroundImage.replace("url('", "").replace("')", "")}" class="w-full bg-gray-600 p-2 rounded border border-gray-500">
                            </div>
                        </div>
                    </div>
                    <!-- Otras secciones -->
                    <div class="bg-gray-800 p-6 rounded-lg shadow-md">
                         <h3 class="text-xl font-bold mb-4">Títulos de Secciones</h3>
                         <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div><label class="block text-sm mb-2 text-gray-300">Subtítulo Planes</label><input type="text" name="planes.subtitle" value="${content.planes.subtitle}" class="w-full bg-gray-600 p-2 rounded border border-gray-500"></div>
                            <div><label class="block text-sm mb-2 text-gray-300">Título Planes</label><input type="text" name="planes.title" value="${content.planes.title}" class="w-full bg-gray-600 p-2 rounded border border-gray-500"></div>
                            <div><label class="block text-sm mb-2 text-gray-300">Título Gimnasios (permite HTML)</label><input type="text" name="gimnasios.title" value="${content.gimnasios.title}" class="w-full bg-gray-600 p-2 rounded border border-gray-500"></div>
                            <div><label class="block text-sm mb-2 text-gray-300">Título Experiencia (permite HTML)</label><input type="text" name="experiencia.title" value="${content.experiencia.title}" class="w-full bg-gray-600 p-2 rounded border border-gray-500"></div>
                            <div><label class="block text-sm mb-2 text-gray-300">Título Clases (permite HTML)</label><input type="text" name="clases.title" value="${content.clases.title}" class="w-full bg-gray-600 p-2 rounded border border-gray-500"></div>
                            <div><label class="block text-sm mb-2 text-gray-300">Subtítulo App</label><input type="text" name="app.subtitle" value="${content.app.subtitle}" class="w-full bg-gray-600 p-2 rounded border border-gray-500"></div>
                            <div><label class="block text-sm mb-2 text-gray-300">Título App</label><input type="text" name="app.title" value="${content.app.title}" class="w-full bg-gray-600 p-2 rounded border border-gray-500"></div>
                            <div><label class="block text-sm mb-2 text-gray-300">Subtítulo Blog</label><input type="text" name="blog.subtitle" value="${content.blog.subtitle}" class="w-full bg-gray-600 p-2 rounded border border-gray-500"></div>
                            <div><label class="block text-sm mb-2 text-gray-300">Título Blog</label><input type="text" name="blog.title" value="${content.blog.title}" class="w-full bg-gray-600 p-2 rounded border border-gray-500"></div>
                             <div class="md:col-span-2"><label class="block text-sm mb-2 text-gray-300">Descripción App</label><textarea name="app.description" class="w-full bg-gray-600 p-2 rounded border border-gray-500 h-20">${content.app.description}</textarea></div>
                         </div>
                    </div>
                </div>
            `;
        }

        document.getElementById('admin-content-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            appData.pageContent = {
                hero: {
                    title: formData.get('hero.title'),
                    subtitle: formData.get('hero.subtitle'),
                    backgroundImage: `url('${formData.get('hero.backgroundImage')}')`
                },
                planes: {
                    subtitle: formData.get('planes.subtitle'),
                    title: formData.get('planes.title'),
                },
                gimnasios: { title: formData.get('gimnasios.title') },
                experiencia: { title: formData.get('experiencia.title') },
                clases: { title: formData.get('clases.title') },
                app: {
                    subtitle: formData.get('app.subtitle'),
                    title: formData.get('app.title'),
                    description: formData.get('app.description')
                },
                blog: {
                    subtitle: formData.get('blog.subtitle'),
                    title: formData.get('blog.title'),
                }
            };
            saveData();
            showToast('Contenido de la página guardado.');
            renderPublicSite();
        });
        
        // --- INICIALIZACIÓN ---
        checkStoredSession(); // Verificar sesión guardada
        renderPublicSite();
        addInscribeteListeners();
        renderFilterOptions();
        
        // Menu Móvil
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    });