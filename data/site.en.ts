export const site = {
  url: 'https://franklincarranza.com',
  meta: {
    title: 'Franklin Carranza | Full-Stack Developer',
    description:
      'Full-Stack Developer with 4 years of experience building web and mobile applications with React, React Native, Angular and Node.js.',
  },
  hero: {
    name: 'Franklin Carranza',
    role: 'Full-Stack Developer',
    tagline:
      'I build web and mobile apps with React, React Native, Angular and Node.js — from design to deployment.',
    contact: 'Looking to join a team as a Full-Stack developer in Barcelona or remote.',
    avatarSrc: 'profile-photo.jpg',
    avatarAlt: 'Profile picture of Franklin Carranza',
  },
  about: {
    paragraphs: [
      'Full-Stack Developer with 4 years of experience building web and mobile applications in enterprise environments and as a freelancer. Specialized in React, React Native/Expo, Angular and Node.js, with experience in CI/CD deployments, Docker infrastructure and REST API architecture.',
      'I have independently shipped complete mobile applications (geolocation, maps, i18n) and web platforms for real clients. Oracle Java Foundations certified.',
      {
        heading: 'Specialties',
        bullets: [
          'Web applications with React (v18/v19), Next.js and Angular',
          'Cross-platform mobile apps with React Native and Expo',
          'REST APIs with Node.js and Python, MongoDB data modeling',
          'CI/CD pipelines with Jenkins and Docker infrastructure',
        ],
      },
      {
        heading: 'Day-to-day stack',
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
        heading: 'Education & certifications',
        bullets: [
          'Oracle Certified Foundations Associate Java — Oracle University (2023)',
          'AWS Cloud Practitioner — In progress',
          'Front-End Development Course — CIFO Hospitalet (Sep 2023 — Feb 2024)',
          'Vocational Degree: Microcomputer Systems — IES Montalbán (2015 — 2017)',
        ],
      },
    ],
  },
  experiences: [
    {
      period: '2024 — Now',
      title: 'Full-Stack Software Developer',
      company: 'NTT DATA',
      summary:
        'Building and maintaining enterprise applications with React on the frontend and Python/Node.js on the backend, in Barcelona.',
      highlights: [
        'Enterprise applications with React (v18/v19) and Python + Node.js (v22) backends, with unit testing in Jest',
        'CI/CD pipelines with Jenkins, reducing deployment times and automating the team\'s continuous integration cycle',
        'Web scraping tools and email automation (REST APIs) for data collection, analysis and automated report generation',
        'Flexible MongoDB schemas with embedded and referenced relationships for unstructured data',
        'Complex state management with Redux Toolkit (thunks, slices) in enterprise apps and Zustand with persistence in lighter projects',
      ],
      tech: ['React', 'Node.js', 'Python', 'MongoDB', 'Jest', 'Jenkins', 'Redux', 'Zustand'],
    },
    {
      period: '2022 — 2023',
      title: 'Software Implementation & Support',
      company: 'VOXEL',
      summary:
        'Deployed digital invoicing software for SMB clients and contributed directly to the product.',
      highlights: [
        'Deployment and configuration of digital invoicing software on SMB client servers, adapting each install to their tax and operational requirements',
        'Product collaboration with Angular on the frontend and Node.js (v16) + Express for auxiliary services and REST endpoints',
        'Internal modules and support dashboards connected to MongoDB for log and incident storage and querying',
        'Technical documentation that reduced response times on recurring support incidents',
      ],
      tech: ['Angular', 'Node.js', 'Express', 'MongoDB'],
    },
    {
      period: '2021 — 2023',
      title: 'Freelance Full-Stack Developer',
      company: 'Self-employed',
      summary:
        'End-to-end projects for real clients: design, development, deployment and direct client communication.',
      highlights: [
        'CM Oposiciones — Web platform for Spanish National Police exam preparation, built with Next.js and Tailwind CSS',
        'NiteUp — Nightlife mobile app with React Native/Expo, Mapbox (geolocation and interactive maps), Zustand and NativeWind v5',
        'NiteUp internationalization in 3 languages (ES/CA/EN) and separated build channels (dev/preview/production) with distinct bundles',
        'Desktop applications with Electron for ERP/CRM systems',
      ],
      tech: ['Next.js', 'React Native', 'Expo', 'Tailwind CSS', 'Mapbox', 'Zustand', 'Electron'],
    },
    {
      period: '2017 — 2019',
      title: 'Web Developer (Internship)',
      company: 'Tour BCN',
      summary:
        'Full migration of a travel agency website to a custom solution, with payment gateway integration.',
      highlights: [
        'Migration of the website from WordPress to a custom HTML, JavaScript and PHP solution',
        'Redsys payment gateway integration for online bookings and payments',
      ],
      tech: ['HTML', 'JavaScript', 'PHP', 'Redsys'],
    },
  ],
  featuredProjects: [
    {
      title: 'Auth Platform',
      period: '2025',
      summary: 'Authentication platform with a REST API: signup, login, refresh tokens, password recovery and role management.',
      solution: 'Node.js + Express backend with JWT, MongoDB persistence and Zod validation. Documented endpoints and a test suite covering the critical flows.',
      impact: 'Reusable foundation to bootstrap projects without rewriting the auth layer, with security best practices and standardized error handling.',
      image: '' as string,
      imageAlt: '' as string,
      techCategories: [
        {
          category: 'Backend',
          items: ['Node.js', 'Express', 'JWT', 'Zod'],
        },
        {
          category: 'Data & quality',
          items: ['MongoDB', 'Jest', 'Docker'],
        },
      ],
    },
    {
      title: 'Personal portfolio',
      period: '2026',
      summary: 'This site. Bilingual portfolio (ES/EN) with dark and light themes, scroll-spy navigation and a static architecture.',
      solution: 'Astro in static mode with Tailwind v4. Native Astro i18n for Spanish and English routes, locale-scoped content files and components reading the active language from Astro.currentLocale.',
      impact: 'A maintainable, fast personal site (static, no unnecessary JS runtime) that is easy to update — all content lives in two data files.',
      image: '' as string,
      imageAlt: '' as string,
      techCategories: [
        {
          category: 'Frontend',
          items: ['Astro', 'TypeScript', 'Tailwind CSS'],
        },
        {
          category: 'Quality & DX',
          items: ['ESLint', 'astro check', 'Astro i18n'],
        },
      ],
    },
  ],
  projectArchivePage: {
    title: 'Project history',
    description: 'Project history: dates, roles, and technologies for each engagement.',
    intro: 'A selection of projects I have worked on, both in-house and independently.',
  },
  projectArchive: [
    { date: '2026', project: 'Personal portfolio (this site)', role: 'Frontend', techStack: 'Astro, TypeScript, Tailwind CSS' },
    { date: '2025', project: 'NiteUp — Nightlife mobile app', role: 'Mobile full-stack', techStack: 'React Native, Expo, Mapbox, Zustand, NativeWind' },
    { date: '2024', project: 'CM Oposiciones — Exam prep platform', role: 'Full-stack', techStack: 'Next.js, Tailwind CSS' },
    { date: '2024', project: 'ERP/CRM desktop applications', role: 'Frontend', techStack: 'Electron, React' },
    { date: '2024', project: 'Web scraping and automated reporting', role: 'Backend', techStack: 'Node.js, Python, MongoDB' },
    { date: '2023', project: 'Digital invoicing software (SMB)', role: 'Full-stack / Support', techStack: 'React, Node.js, Express, MongoDB' },
    { date: '2019', project: 'Travel agency website with Redsys', role: 'Frontend', techStack: 'HTML, JavaScript, PHP, Redsys' },
  ],
  contact: {
    email: 'fjcarranzaintriago@gmail.com',
    github: 'https://github.com/frankjesuscarranza',
    linkedin: 'https://www.linkedin.com/in/franklin-carranza',
  },
  ui: {
    nav: {
      about: 'About',
      experiences: 'Experience',
      projects: 'Projects',
    },
    sections: {
      about: 'About',
      experiences: 'Experience',
      featuredProjects: 'Featured projects',
    },
    archive: {
      year: 'Year',
      project: 'Project',
      role: 'Role',
      techStack: 'Tech stack',
    },
    actions: {
      viewArchive: 'View project history',
      getInTouch: 'Get in touch',
      inCurrent: 'In progress',
    },
    projectCard: {
      solution: 'Solution',
      impact: 'Impact',
      technologies: 'Technologies',
    },
    footer: {
      builtWith: 'Built with',
    },
  },
} as const;
