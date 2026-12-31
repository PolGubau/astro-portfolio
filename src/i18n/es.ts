import type { UiKey } from "./en";

export const es: Record<UiKey, string> = {
  // Navbar (desktop)
  "nav.home": "Inicio",
  "nav.about": "Sobre mí",
  "nav.portfolio": "Portfolio",
  "nav.experiments": "Experimentos",
  "nav.writing": "Blog",

  // Mobile navbar
  "m.home": "Inicio",
  "m.about": "Sobre mí",
  "m.work": "Trabajo",
  "m.lab": "Lab",
  "m.writing": "Blog",

  // Footer
  "footer.home": "Inicio",
  "footer.work": "Trabajo",
  "footer.writing": "Blog",
  "footer.experiments": "Experimentos",
  "footer.email": "Email",
  "footer.downloadCV": "Descargar CV",

  // Accessibility / controls
  "a11y.toggleTheme": "Cambiar modo oscuro",
  "a11y.primaryNavigation": "Navegación principal",
  "a11y.footerNavigation": "Navegación del pie de página",
  "a11y.switchLang": "Cambiar idioma",

  "home.github.asOf": "Hasta el",
  "home.hero.work": "Ver mi trabajo",
  "home.writing.title": "Últimos artículos",
  "a11y.skip": "Saltar al contenido",
  "a11y.language": "Selector de idioma",
  "a11y.back": "Volver",
  "a11y.backProjects": "Volver a proyectos",
  "a11y.sharePage": "Compartir esta página",
  "a11y.top": "Arriba",
  // SEO
  "seo.home.title": "Pol Gubau Amores | CTO e ingeniero de software en Barcelona",
  "seo.home.description": "Cofundador y CTO de Doscientos en Barcelona. Desarrollo software a medida, integraciones de IA, productos web y móviles y herramientas open source.",

  // Home hero
  "home.hero.title": "Soy Pol y creo productos digitales.",
  "home.hero.location": "Mataró, Barcelona",
  "home.hero.intro": "CTO en <a href=\"https://doscientos.es\" class=\"text-ink underline underline-offset-4\">Doscientos</a>. Desarrollo software a medida, integraciones de IA y herramientas de código abierto.",
  "home.stats.npm": "Descargas npm",
  "home.stats.vercel": "Peticiones Vercel/año",
  "home.stats.years": "Años creando software",
  "home.stats.contributions": "Contribuciones GitHub · {year}",
  "home.hero.stats.years.label": "Años creando",
  "home.hero.stats.years.detail": "software",
  "home.hero.stats.npm.label": "Descargas",
  "home.hero.stats.npm.detail": "en npm",
  "home.hero.stats.contributions.label": "Contribuciones",
  "home.hero.stats.contributions.detail": "GitHub · {year}",
  "home.stats.projects": "Repositorios públicos",

  // Home sections
  "home.lab.all": "Ver experimentos",
  "ui.play": "Reproducir animación",
  "ui.pause": "Pausar animación",
  "home.feature.doscientos": "Plataforma de producto, backoffice y paquetes compartidos.",
  "home.feature.polui": "Librería de React con más de 150 componentes accesibles.",
  "home.work.title": "Proyectos seleccionados",
  "home.work.all": "Ver proyectos",
  "home.writing.all": "Ver artículos",
  "home.viewAll": "Ver todo",
  "home.side.title": "Proyectos personales",
  "home.side.downloads": "descargas",
  "home.side.views": "visitas",
  "home.github.title": "Actividad en GitHub",
  "home.github.contributions": "{count} contribuciones en el último año",
  "home.github.profile": "Ver perfil",
  "home.github.unavailable": "La actividad de GitHub no está disponible en esta versión.",
  "home.github.day.one": "{count} contribución el {date}",
  "home.github.day.other": "{count} contribuciones el {date}",
  "home.github.less": "Menos",
  "home.github.more": "Más",
  "home.beyond.title": "Más allá del código",
  "home.beyond.caption1": "Entrevistado en TV3 sobre mi trabajo",
  "home.beyond.caption2": "Enseñando Astro y Tailwind a más de 35 alumnos",
  "home.beyond.caption3": "Presentando Pol-UI como Trabajo de Fin de Grado",
  "home.beyond.caption4": "Participando en Innoemprèn",
  "home.doscientos.title":
    "¿Necesitas software a medida, hecho por ingenieros senior?",
  "home.doscientos.body":
    'Cofundé <strong class="text-secondary-50">Doscientos</strong>, un estudio de software que convierte ideas en productos en seis semanas.',
  "home.doscientos.stat1": "Productos publicados",
  "home.doscientos.stat2": "De idea a lanzamiento",
  "home.doscientos.stat2value": "6 semanas",
  "home.doscientos.stat3": "El código es tuyo",
  "home.doscientos.stat4": "Valoración clientes",
  "home.doscientos.cta": "Visita Doscientos",
  "home.perf.title": "No publico webs lentas",
  "home.perf.subtitle": "Resultados de Lighthouse de algunos de mis proyectos. El objetivo: interfaces rápidas y accesibles.",

  // About page
  "about.role": "Cofundador y CTO · Mataró, Barcelona",
  "about.hero": "Combino ingeniería de software, diseño de producto y operaciones empresariales. Como cofundador y CTO de <a href=\"https://doscientos.es\" class=\"text-ink underline underline-offset-4\">Doscientos</a>, lidero la dirección técnica de software a medida, integraciones y flujos de trabajo con IA para empresas.",
  "about.story.title": "La historia hasta ahora",
  "about.story.p1":
    "Empecé en diseño gráfico, creando identidades visuales para startups y fotografiando coches para concesionarios. Al hacer webs para proyectos propios, me interesé por el desarrollo y aprendí a programar.",
  "about.story.p2":
    'Con el tiempo pasé de crear webs con WordPress a desarrollar aplicaciones con React, y de proyectos independientes a un puesto de frontend a tiempo completo en Mesalvo. Mi trabajo de fin de grado dio lugar a <a href="/es/projects/polui" class="text-ink underline underline-offset-4 hover:opacity-70">Pol-UI</a>, una librería React con más de 150 componentes, 62k+ descargas en npm y una nota de 10/10 con mención especial de la UAB.',
  "about.story.p3":
    'Tras graduarme, me trasladé a Alemania para trabajar más cerca de la sede de Mesalvo. Más tarde volví a España y cofundé <a href="/es/projects/doscientos" class="text-ink underline underline-offset-4 hover:opacity-70">Doscientos</a>, donde lidero la ingeniería de la plataforma de producto del estudio.',
  "about.stats.npm": "descargas npm",
  "about.stats.projects": "Repositorios públicos",
  "about.beyond.title": "Más allá de la pantalla",
  "about.beyond.caption1": "Entrevistado en TV3 sobre tecnología y diseño",
  "about.beyond.caption2": "Enseñando Astro y Tailwind a más de 35 alumnos",
  "about.beyond.caption3": "Presentando Pol-UI, TFG con 10/10 y mención especial",
  "about.currently.title": "Ahora mismo",
  "about.currently.item1": "Liderando la arquitectura y entrega de software, con foco en productos fiables y mantenibles",
  "about.currently.item2": "Cofundador y CTO de <strong class=\"text-ink font-medium\">Doscientos</strong>, creando software operativo a medida y plataformas reutilizables",
  "about.currently.item3": "Creando herramientas open source y productos como <a href=\"/es/projects/les-santes\" class=\"text-ink underline underline-offset-4\">Les Santes</a>",
  "about.currently.item4": "En Matar\u00f3, Barcelona",
  "about.contact.title": "Hablemos",
  "about.contact.body": "Abierto a conversar sobre ingeniería de software, desarrollo de producto, colaboraciones y open source.",
  "about.contact.email": "Escríbeme",

  // About page - SEO meta
  "about.meta.title": "Sobre Pol Gubau Amores | Cofundador y CTO",
  "about.meta.description": "Conoce a Pol Gubau Amores, CTO y cofundador de Doscientos. Ingeniería, diseño de producto, open source y software a medida en Barcelona.",
  "about.meta.schema": "CTO e ingeniero de software en Mataró, Barcelona. Cofundador de Doscientos y creador de Pol-UI.",

  // UI experiments page
  "ui.heading": "Experimentos",
  "ui.subtitle":
    "Componentes de UI y animaciones, interacciones, movimiento y patrones creativos.",
  "ui.meta.title": "Experimentos UI y animaciones React | Pol Gubau",
  "ui.meta.description":
    "Experimentos de UI interactivos y animaciones hechos con React: microinteracciones, motion design y patrones creativos por Pol Gubau Amores.",

  // Blog index page
  "blog.heading": "Artículos de desarrollo frontend",
  "blog.subtitle": "Guías de React y TypeScript y lecciones sobre sistemas de diseño y rendimiento web.",
  "blog.notice": "Los artículos están escritos en inglés.",
  "blog.meta.title": "Artículos frontend: React y TypeScript | Pol Gubau",
  "blog.meta.description": "Artículos de desarrollo frontend de Pol Gubau Amores. Guías de React y TypeScript, sistemas de diseño y un caso práctico de migración de Next.js a Astro.",
  "blog.filter.all": "Todos",
  "blog.subscribe": "Suscríbete por RSS",
  "blog.filter.empty": "Todavía no hay artículos con esta etiqueta.",

  // Projects index page
  "projects.heading": "Proyectos de ingeniería de software",
  "projects.subtitle":
    "Explora el software que he desarrollado, desde una app para un festival y un backoffice empresarial hasta componentes React de código abierto.",
  "projects.similar": "Proyectos similares",
  "projects.meta.title": "Proyectos de ingeniería de software | Pol Gubau",
  "projects.meta.description": "Proyectos de ingeniería de Pol Gubau: software empresarial a medida, aplicaciones web y móviles, sistemas de diseño y herramientas open source.",
  "projects.status.inProgress": "En progreso",
  "projects.links.visit": "Visitar proyecto",
  "projects.links.source": "Ver código",
  "projects.links.npm": "Paquete NPM",
  "projects.links.playstore": "Descargar",
  "projects.links.live": "Sitio web",
  "projects.links.registry": "registro npm",
  "projects.links.googlePlay": "Google Play",
  "projects.links.links": "Enlaces",
  "bar.share": "Compartir",
  "bar.copied": "¡Copiado!",
  "bar.visitProject": "Visitar proyecto",
  "stats.npmTooltip": "descargas npm",
  "stats.vercelTooltip": "peticiones en proyectos de Vercel",
};
