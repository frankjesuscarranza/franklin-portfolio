export const site = {
  url: 'https://franklincarranza.com',
  meta: {
    title: 'Franklin Carranza | Desarrollador Full Stack',
    description:
      'Desarrollador Full Stack con 4 años de experiencia construyendo aplicaciones web y móviles con React, React Native, Angular y Node.js.',
  },
  hero: {
    name: 'Franklin Carranza',
    role: 'Desarrollador Full Stack',
    tagline:
      'Construyo aplicaciones web y móviles con React, React Native, Angular y Node.js — del diseño al despliegue.',
    contact: 'Buscando incorporarme como desarrollador Full Stack en Barcelona o en remoto.',
    avatarSrc: 'profile-photo.jpg',
    avatarAlt: 'Foto de perfil de Franklin Carranza',
  },
  about: {
    paragraphs: [
      'Desarrollador Full Stack con 4 años de experiencia construyendo aplicaciones web y móviles en entornos empresariales y como freelance. Especializado en React, React Native/Expo, Angular y Node.js, con experiencia en despliegues CI/CD, infraestructura Docker y arquitectura de APIs REST.',
      'He desarrollado de forma autónoma aplicaciones móviles completas (geolocalización, mapas, i18n) y plataformas web para clientes reales. Certificado en Oracle Java Foundations.',
      {
        heading: 'Especialidades',
        bullets: [
          'Aplicaciones web con React (v18/v19), Next.js y Angular',
          'Aplicaciones móviles multiplataforma con React Native y Expo',
          'APIs REST con Node.js y Python, modelado en MongoDB',
          'Pipelines CI/CD con Jenkins e infraestructura con Docker',
        ],
      },
      {
        heading: 'Stack habitual',
        techItems: [
          'TypeScript',
          'JavaScript',
          'Node.js',
          'React',
          'Angular',
          'Express',
          'CSS',
          'Tailwind CSS',
          'MySQL',
          'MongoDB',
          'Git',
          'GitHub',
          'Docker',
        ],
      },
      {
        heading: 'Formación y certificaciones',
        bullets: [
          'Oracle Certified Foundations Associate Java — Oracle University (2023)',
          'AWS Cloud Practitioner — En curso',
          'Curso de Desarrollo Front End — CIFO Hospitalet (Sep 2023 — Feb 2024)',
          'Grado Medio: Sistemas Microinformáticos — IES Montalbán (2015 — 2017)',
        ],
      },
    ],
  },
  experiences: [
    {
      period: '2024 — Hoy',
      title: 'Desarrollador de Software Full Stack',
      company: 'NTT DATA',
      summary:
        'Desarrollo y mantenimiento de aplicaciones empresariales con React en el frontend y Python/Node.js en el backend, en Barcelona.',
      highlights: [
        'Aplicaciones empresariales con React (v18/v19) y backend en Python y Node.js (v22), con tests unitarios en Jest',
        'Pipelines CI/CD con Jenkins, reduciendo tiempos de despliegue y automatizando la integración continua del equipo',
        'Herramientas de web scraping y automatización de correo (APIs REST) para recolección, análisis y generación de informes',
        'Modelado de esquemas flexibles en MongoDB con relaciones embebidas y referenciadas para datos no estructurados',
        'Gestión de estado con Redux Toolkit (thunks, slices) en apps empresariales y Zustand con persistencia en proyectos ligeros',
      ],
      tech: ['React', 'Node.js', 'Python', 'MongoDB', 'Jest', 'Jenkins', 'Redux', 'Zustand'],
    },
    {
      period: '2022 — 2023',
      title: 'Implementación de Software y Soporte',
      company: 'VOXEL',
      summary:
        'Despliegue de software de facturación digital en clientes PYME y colaboración directa en el desarrollo del producto.',
      highlights: [
        'Despliegue y configuración de software de facturación digital en servidores de clientes PYME, adaptando cada instalación a sus requisitos fiscales y operativos',
        'Colaboración en el producto con Angular en el frontend y Node.js (v16) con Express para servicios auxiliares y endpoints REST',
        'Módulos internos y dashboards de soporte conectados a MongoDB para almacenamiento y consulta de logs e incidencias',
        'Documentación técnica que redujo los tiempos de soporte en incidencias recurrentes',
      ],
      tech: ['Angular', 'Node.js', 'Express', 'MongoDB'],
    },
    {
      period: '2021 — 2023',
      title: 'Desarrollador Full Stack Freelance',
      company: 'Autónomo',
      summary:
        'Proyectos completos para clientes reales: gestión integral desde el diseño hasta el despliegue y la comunicación con cliente.',
      highlights: [
        'CM Oposiciones — Plataforma web de preparación de exámenes para Policía Nacional con Next.js y Tailwind CSS',
        'NiteUp — App móvil de ocio nocturno con React Native/Expo, Mapbox (geolocalización y mapas interactivos), Zustand y NativeWind v5',
        'Internacionalización de NiteUp en 3 idiomas (ES/CA/EN) y builds diferenciadas (dev/preview/producción) con paquetes separados',
        'Desarrollo de aplicaciones de escritorio con Electron para sistemas ERP/CRM',
      ],
      tech: ['Next.js', 'React Native', 'Expo', 'Tailwind CSS', 'Mapbox', 'Zustand', 'Electron'],
    },
    {
      period: '2017 — 2019',
      title: 'Desarrollador Web (Prácticas)',
      company: 'Tour BCN',
      summary:
        'Migración completa de la web de la agencia de viajes a una solución personalizada, con integración de pasarela de pago.',
      highlights: [
        'Migración de la web desde WordPress a una solución personalizada en HTML, JavaScript y PHP',
        'Integración de la pasarela de pago Redsys para reservas y cobros online',
      ],
      tech: ['HTML', 'JavaScript', 'PHP', 'Redsys'],
    },
  ],
  featuredProjects: [
    {
      title: 'Auth Platform',
      period: '2025',
      summary: 'Plataforma de autenticación con API REST: registro, login, refresh tokens, recuperación de contraseña y gestión de roles.',
      solution: 'Backend en Node.js con Express y JWT, persistencia en MongoDB y validación con Zod. Documentación de endpoints y suite de tests con cobertura de los flujos críticos.',
      impact: 'Base reutilizable para arrancar proyectos sin reescribir la capa de autenticación, con buenas prácticas de seguridad y manejo de errores estandarizado.',
      image: '' as string,
      imageAlt: '' as string,
      techCategories: [
        {
          category: 'Backend',
          items: ['Node.js', 'Express', 'JWT', 'Zod'],
        },
        {
          category: 'Datos y calidad',
          items: ['MongoDB', 'Jest', 'Docker'],
        },
      ],
    },
    {
      title: 'Portfolio personal',
      period: '2026',
      summary: 'Este sitio. Portfolio bilingüe (ES/EN) con tema oscuro y claro, navegación con scroll spy y arquitectura estática.',
      solution: 'Astro en modo estático con Tailwind v4. i18n nativo de Astro para rutas en español e inglés, datos centralizados por locale y componentes leyendo el idioma activo desde Astro.currentLocale.',
      impact: 'Sitio personal mantenible, rápido (estático, sin runtime de JS innecesario) y fácil de actualizar — todo el contenido vive en dos archivos de datos.',
      image: '' as string,
      imageAlt: '' as string,
      techCategories: [
        {
          category: 'Frontend',
          items: ['Astro', 'TypeScript', 'Tailwind CSS'],
        },
        {
          category: 'Calidad y DX',
          items: ['ESLint', 'astro check', 'Astro i18n'],
        },
      ],
    },
  ],
  projectArchivePage: {
    title: 'Historial de proyectos',
    description: 'Historial de proyectos: fechas, roles y tecnologías de cada encargo.',
    intro: 'Algunos de los proyectos en los que he trabajado, tanto en empresa como de forma autónoma.',
  },
  projectArchive: [
    { date: '2026', project: 'Portfolio personal (este sitio)', role: 'Frontend', techStack: 'Astro, TypeScript, Tailwind CSS' },
    { date: '2025', project: 'NiteUp — App móvil de ocio nocturno', role: 'Full-stack móvil', techStack: 'React Native, Expo, Mapbox, Zustand, NativeWind' },
    { date: '2024', project: 'CM Oposiciones — Plataforma de exámenes', role: 'Full-stack', techStack: 'Next.js, Tailwind CSS' },
    { date: '2024', project: 'Apps de escritorio ERP/CRM', role: 'Frontend', techStack: 'Electron, React' },
    { date: '2024', project: 'Web scraping y automatización de informes', role: 'Backend', techStack: 'Node.js, Python, MongoDB' },
    { date: '2023', project: 'Software de facturación digital (PYME)', role: 'Full-stack / Soporte', techStack: 'React, Node.js, Express, MongoDB' },
    { date: '2019', project: 'Web de agencia de viajes con Redsys', role: 'Frontend', techStack: 'HTML, JavaScript, PHP, Redsys' },
  ],
  contact: {
    email: 'fjcarranzaintriago@gmail.com',
    github: 'https://github.com/frankjesuscarranza',
    linkedin: 'https://www.linkedin.com/in/franklin-carranza',
  },
  ui: {
    nav: {
      about: 'Sobre mí',
      experiences: 'Experiencia',
      projects: 'Proyectos',
    },
    sections: {
      about: 'Sobre mí',
      experiences: 'Experiencia',
      featuredProjects: 'Proyectos destacados',
    },
    archive: {
      year: 'Año',
      project: 'Proyecto',
      role: 'Rol',
      techStack: 'Tecnologías',
    },
    actions: {
      viewArchive: 'Ver historial de proyectos',
      getInTouch: 'Contacto',
      inCurrent: 'En curso',
    },
    projectCard: {
      solution: 'Solución',
      impact: 'Impacto',
      technologies: 'Tecnologías',
    },
    footer: {
      builtWith: 'Hecho con',
    },
  },
} as const;
