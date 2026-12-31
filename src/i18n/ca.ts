import type { UiKey } from "./en";

export const ca: Record<UiKey, string> = {
  // Navbar (desktop)
  "nav.home": "Inici",
  "nav.about": "Sobre mi",
  "nav.portfolio": "Portafoli",
  "nav.experiments": "Experiments",
  "nav.writing": "Blog",

  // Mobile navbar
  "m.home": "Inici",
  "m.about": "Sobre mi",
  "m.work": "Feina",
  "m.lab": "Lab",
  "m.writing": "Blog",

  // Footer
  "footer.home": "Inici",
  "footer.work": "Feina",
  "footer.writing": "Blog",
  "footer.experiments": "Experiments",
  "footer.email": "Email",
  "footer.downloadCV": "Descarregar CV",

  // Accessibility / controls
  "a11y.toggleTheme": "Canviar mode fosc",
  "a11y.primaryNavigation": "Navegació principal",
  "a11y.footerNavigation": "Navegació del peu de pàgina",
  "a11y.switchLang": "Canviar idioma",

  "home.github.asOf": "Fins al",
  "home.hero.work": "Veure la meva feina",
  "home.writing.title": "Últims articles",
  "a11y.skip": "Ves al contingut",
  "a11y.language": "Selector d’idioma",
  "a11y.back": "Tornar",
  "a11y.backProjects": "Tornar als projectes",
  "a11y.sharePage": "Comparteix aquesta pàgina",
  "a11y.top": "Amunt",
  // SEO
  "seo.home.title": "Pol Gubau Amores | CTO i enginyer de programari a Barcelona",
  "seo.home.description": "Cofundador i CTO de Doscientos a Barcelona. Desenvolupo programari a mida, integracions d’IA, productes web i mòbils i eines de codi obert.",

  // Home hero
  "home.hero.title": "Soc en Pol i creo productes digitals.",
  "home.hero.location": "Mataró, Barcelona",
  "home.hero.intro": "CTO a <a href=\"https://doscientos.es\" class=\"text-ink underline underline-offset-4\">Doscientos</a>. Desenvolupo programari a mida, integracions d’IA i eines de codi obert.",
  "home.stats.npm": "Descàrregues npm",
  "home.stats.vercel": "Peticions Vercel/any",
  "home.stats.years": "Anys creant programari",
  "home.stats.contributions": "Contribucions GitHub · {year}",
  "home.hero.stats.years.label": "Anys creant",
  "home.hero.stats.years.detail": "programari",
  "home.hero.stats.npm.label": "Descàrregues",
  "home.hero.stats.npm.detail": "a npm",
  "home.hero.stats.contributions.label": "Contribucions",
  "home.hero.stats.contributions.detail": "GitHub · {year}",
  "home.stats.projects": "Repositoris públics",

  // Home sections
  "home.lab.all": "Veure experiments",
  "ui.play": "Reprodueix l’animació",
  "ui.pause": "Pausa l’animació",
  "home.feature.doscientos": "Plataforma de producte, backoffice i paquets compartits.",
  "home.feature.polui": "Biblioteca de React amb més de 150 components accessibles.",
  "home.work.title": "Projectes seleccionats",
  "home.work.all": "Veure projectes",
  "home.writing.all": "Veure articles",
  "home.viewAll": "Veure-ho tot",
  "home.side.title": "Projectes personals",
  "home.side.downloads": "descàrregues",
  "home.side.views": "visites",
  "home.github.title": "Activitat a GitHub",
  "home.github.contributions": "{count} contribucions durant l’últim any",
  "home.github.profile": "Veure el perfil",
  "home.github.unavailable": "L'activitat de GitHub no està disponible en aquesta versió.",
  "home.github.day.one": "{count} contribució el {date}",
  "home.github.day.other": "{count} contribucions el {date}",
  "home.github.less": "Menys",
  "home.github.more": "Més",
  "home.beyond.title": "Més enllà del codi",
  "home.beyond.caption1": "Entrevistat a TV3 sobre la meva feina",
  "home.beyond.caption2": "Ensenyant Astro i Tailwind a més de 35 alumnes",
  "home.beyond.caption3": "Presentant Pol-UI com a Treball de Fi de Grau",
  "home.beyond.caption4": "Participant a Innoemprèn",
  "home.doscientos.title":
    "Necessites software a mida, fet per enginyers sènior?",
  "home.doscientos.body":
    'Vaig cofundar <strong class="text-secondary-50">Doscientos</strong>, un estudi de programari que converteix idees en productes en només sis setmanes.',
  "home.doscientos.stat1": "Productes publicats",
  "home.doscientos.stat2": "D'idea a llançament",
  "home.doscientos.stat2value": "6 setmanes",
  "home.doscientos.stat3": "El codi és teu",
  "home.doscientos.stat4": "Valoració clients",
  "home.doscientos.cta": "Visita Doscientos",
  "home.perf.title": "No publico webs lentes",
  "home.perf.subtitle": "Resultats de Lighthouse d’alguns dels meus projectes. L’objectiu: interfícies ràpides i accessibles.",

  // About page
  "about.role": "Cofundador i CTO · Mataró, Barcelona",
  "about.hero": "Combino enginyeria de programari, disseny de producte i operacions empresarials. Com a cofundador i CTO de <a href=\"https://doscientos.es\" class=\"text-ink underline underline-offset-4\">Doscientos</a>, lidero la direcció tècnica de programari a mida, integracions i fluxos de treball amb IA per a empreses.",
  "about.story.title": "La història fins ara",
  "about.story.p1":
    "Vaig començar en el disseny gràfic, creant identitats visuals per a startups i fotografiant cotxes per a concessionaris. Fer webs per a projectes propis em va acostar al desenvolupament i em va portar a aprendre a programar.",
  "about.story.p2":
    'Amb el temps vaig passar de crear webs amb WordPress a desenvolupar aplicacions React, i de projectes independents a una feina de frontend a temps complet a Mesalvo. El meu treball de fi de grau va donar lloc a <a href="/ca/projects/polui" class="text-ink underline underline-offset-4 hover:opacity-70">Pol-UI</a>, una llibreria React amb més de 150 components, 62k+ descàrregues a npm i una nota de 10/10 amb menció especial de la UAB.',
  "about.story.p3":
    'Després de graduar-me, em vaig traslladar a Alemanya per treballar més a prop de la seu de Mesalvo. Més tard vaig tornar a Espanya i vaig cofundar <a href="/ca/projects/doscientos" class="text-ink underline underline-offset-4 hover:opacity-70">Doscientos</a>, on lidero l\'enginyeria de la plataforma de producte de l\'estudi.',
  "about.stats.npm": "descàrregues npm",
  "about.stats.projects": "Repositoris públics",
  "about.beyond.title": "Més enllà de la pantalla",
  "about.beyond.caption1": "Entrevistat a TV3 sobre tecnologia i disseny",
  "about.beyond.caption2": "Ensenyant Astro i Tailwind a més de 35 alumnes",
  "about.beyond.caption3": "Presentant Pol-UI, TFG amb 10/10 i menció especial",
  "about.currently.title": "Ara mateix",
  "about.currently.item1": "Liderant l’arquitectura i el lliurament de programari, amb el focus en productes fiables i fàcils de mantenir",
  "about.currently.item2": "Cofundador i CTO de <strong class=\"text-ink font-medium\">Doscientos</strong>, creant programari operatiu a mida i plataformes reutilitzables",
  "about.currently.item3": "Creant eines de codi obert i productes com <a href=\"/ca/projects/les-santes\" class=\"text-ink underline underline-offset-4\">Les Santes</a>",
  "about.currently.item4": "A Mataró, Barcelona",
  "about.contact.title": "Parlem",
  "about.contact.body": "Obert a parlar d’enginyeria de programari, desenvolupament de producte, col·laboracions i codi obert.",
  "about.contact.email": "Escriu-me",

  // About page - SEO meta
  "about.meta.title": "Sobre en Pol Gubau Amores | Cofundador i CTO",
  "about.meta.description": "Coneix en Pol Gubau Amores, CTO i cofundador de Doscientos. Enginyeria, disseny de producte, codi obert i programari a mida a Barcelona.",
  "about.meta.schema": "CTO i enginyer de programari a Mataró, Barcelona. Cofundador de Doscientos i creador de Pol-UI.",

  // UI experiments page
  "ui.heading": "Experiments",
  "ui.subtitle":
    "Components d'UI i animacions, interaccions, moviment i patrons creatius.",
  "ui.meta.title": "Experiments UI i animacions React | Pol Gubau",
  "ui.meta.description":
    "Experiments d'UI interactius i animacions fets amb React: microinteraccions, motion design i patrons creatius per Pol Gubau Amores.",

  // Blog index page
  "blog.heading": "Articles de desenvolupament frontend",
  "blog.subtitle": "Guies de React i TypeScript i lliçons sobre sistemes de disseny i rendiment web.",
  "blog.notice": "Els articles estan escrits en anglès.",
  "blog.meta.title": "Articles frontend: React i TypeScript | Pol Gubau",
  "blog.meta.description": "Articles de desenvolupament frontend de Pol Gubau Amores. Guies de React i TypeScript, sistemes de disseny i un cas pràctic de migració de Next.js a Astro.",
  "blog.filter.all": "Tots",
  "blog.subscribe": "Subscriu-te per RSS",
  "blog.filter.empty": "Encara no hi ha articles amb aquesta etiqueta.",

  // Projects index page
  "projects.heading": "Projectes d’enginyeria de programari",
  "projects.subtitle":
    "Explora el programari que he desenvolupat, des d’una app per a un festival i un backoffice empresarial fins a components React de codi obert.",
  "projects.similar": "Projectes similars",
  "projects.meta.title": "Projectes d’enginyeria de programari | Pol Gubau",
  "projects.meta.description": "Projectes d’enginyeria de Pol Gubau: programari empresarial a mida, aplicacions web i mòbils, sistemes de disseny i eines de codi obert.",
  "projects.status.inProgress": "En progrés",
  "projects.links.visit": "Visitar projecte",
  "projects.links.source": "Codi font",
  "projects.links.npm": "Paquet NPM",
  "projects.links.playstore": "Descarregar",
  "projects.links.live": "Web en directe",
  "projects.links.registry": "registre npm",
  "projects.links.googlePlay": "Google Play",
  "projects.links.links": "Enllaços",
  "bar.share": "Compartir",
  "bar.copied": "Copiat!",
  "bar.visitProject": "Visitar projecte",
  "stats.npmTooltip": "descàrregues npm",
  "stats.vercelTooltip": "peticions en projectes de Vercel",
};
