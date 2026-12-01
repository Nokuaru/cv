export const content = {
  es: {
    cvFile: './cv/Facundo_Tomas_CV_ES.pdf',
    cvAltFile: './cv/Facundo_Tomas_CV_EN.pdf',
    nav: [
      { label: 'IA en QA', href: '#ai-workflows' },
      { label: 'Producto', href: '#product-impact' },
      { label: 'Experiencia', href: '#experience' },
      { label: 'Stack', href: '#stack' },
    ],
    hero: {
      badge: 'QA Engineer · Testing, Automatización & IA',
      title: 'Facundo Tomas',
      subtitle: 'QA Engineer en Barcelona. Con experiencia en testing manual y automatizado con Cypress, colaboro codo a codo con el Product Owner en cada sprint y armo flujos con Claude, Cursor y MCPs para potenciar el equipo de QA.',
      location: 'Barcelona, España · Disponible presencial o remoto (España / Europa)',
      ctaPrimary: 'Descargar CV (ES)',
      ctaSecondary: 'Descargar CV (EN)',
      ctaContact: 'Contactar',
    },
    ai: {
      eyebrow: 'Cómo uso la IA en mi trabajo',
      title: 'Agentes, Skills y MCPs en el día a día',
      description: 'En mi trabajo actual desarrollé varios agentes, skills y reglas en Claude y Cursor conectados a nuestras herramientas (Cypress Cloud, Testmo, Monday). No es teoría: en nuestro equipo de QA los usamos todos los días.',
      labels: {
        problem: 'Qué problema tenía',
        architecture: 'Cómo lo resolvimos',
        impact: 'Resultado',
      },
      workflows: [
        {
          id: 'triage',
          tab: '1. Revisión de fallos (CI)',
          badge: 'Agente · Cypress Cloud MCP',
          title: 'Agente para revisar fallos en Cypress Cloud',
          problem: 'Cuando fallaban muchos tests en un run de Cypress Cloud, revisar uno por uno para saber si era un bug real, lentitud del entorno o un cambio funcional nos llevaba muchísimo tiempo.',
          steps: [
            'El agente consulta los tests fallidos y flaky desde Cypress Cloud vía MCP.',
            'Agrupa los fallos que tienen el mismo error y busca la línea exacta del test en el commit de esa ejecución.',
            'Trae los screenshots principales y arma un reporte con el formato que usamos en el equipo.',
            'Con ese reporte, el agente principal junto con nosotros, evaluamos contra el código si es un bug real, un entorno lento, un test desactualizado o si hay que pedir un cambio a desarrollo.',
          ],
          impact: 'Dejamos de perder horas revisando logs sueltos y podemos diagnosticar cada run mucho más rápido.',
          tags: ['Cypress Cloud', 'MCP', 'Triage'],
        },
        {
          id: 'discovery',
          tab: '2. Discovery de código',
          badge: 'Agente · Código de la plataforma',
          title: 'Agente para mapear pantallas antes de automatizar',
          problem: 'Automatizar una pantalla nueva sin revisar antes cómo está hecha en frontend y backend hace que los tests fallen por selectores inventados o validaciones que no viste.',
          steps: [
            'Antes de escribir un test en Cypress, el agente lee las vistas, componentes y lógica de backend de esa pantalla.',
            'Arma un mapa claro con la URL, los data-test, campos obligatorios, longitudes máximas y qué ve cada rol o permiso.',
            'Saca también los textos exactos de error que devuelve el backend en toasts o modales.',
            'Con ese mapa ya listo escribimos el spec y actualizamos los selectores sobre seguro, sin adivinar.',
          ],
          impact: 'Nos ayudó a mantener el ritmo y pasar de 492 a 908 tests automatizados en Cypress en un año.',
          tags: ['Cypress', 'Discovery', 'Roles y Permisos'],
        },
        {
          id: 'testmo',
          tab: '3. Casos en Testmo',
          badge: 'Skill Gherkin + Testmo MCP',
          title: 'Creación y subida de casos en Testmo',
          problem: 'Escribir los casos manuales en Gherkin con el formato del equipo, chequear que no estén repetidos y cargarlos a mano en Testmo era muy repetitivo.',
          steps: [
            'Primero busca en Testmo vía MCP si ya existen casos parecidos para no duplicar trabajo.',
            'Redacta los casos nuevos siguiendo nuestra skill (Gherkin por bloques, permisos y precondiciones).',
            'Los revisamos juntos, y una vez validados los sube por MCP a Testmo y los agrega directo a un Test Run.',
          ],
          impact: 'Pasamos de hacer todo a mano a un flujo asistido que mi QA Lead y yo usamos todos los días.',
          tags: ['Testmo', 'MCP', 'Gherkin', 'Test Runs'],
        },
        {
          id: 'governance',
          tab: '4. Reglas del equipo',
          badge: 'AGENTS.md · Cursor y Claude',
          title: 'Reglas compartidas, i18n y mejora continua',
          problem: 'Si no le dejás reglas claras a la IA, vuelve a cometer los mismos errores del repo o se olvida detalles como textos sin traducir.',
          steps: [
            'Mantenemos reglas con nuestras convenciones de Cypress (hooks, manejo de retries, limpieza de descargas, selectores).',
            'Sumamos una regla para revisar textos nuevos y avisar si falta envolver alguno o crear la clave en producción para su traducción.',
            'Cuando terminamos una tarea y descubrimos algo útil, una regla nos sugiere qué aprendizaje guardar para las próximas sesiones.',
          ],
          impact: 'Tanto en Cursor como en Claude trabajamos con el mismo criterio y las reglas mejoran con el uso real.',
          tags: ['AGENTS.md', 'i18n', 'Cursor', 'Claude'],
        },
      ],
    },
    product: {
      eyebrow: 'Visión de Producto & Criterio Funcional',
      title: 'Puente entre Producto, Desarrollo y QA',
      description: 'La calidad empieza antes de escribir código. En mi rol actual actúo como referente funcional de la plataforma junto al Product Owner.',
      cards: [
        {
          title: 'Refinamiento & Requisitos',
          text: 'Trabajo mano a mano con el Product Owner evaluando impacto funcional y definiendo requisitos y criterios de aceptación.',
        },
        {
          title: 'Referente Funcional',
          text: 'Conocimiento profundo del funcionamiento de la plataforma, actuando como punto de consulta para el equipo técnico y de producto.',
        },
        {
          title: 'Testing completo del producto',
          text: 'Pruebas funcionales, de integración, regresión y rendimiento, validación de APIs REST, consultas MySQL y testing en Android, Windows y Linux.',
        },
      ],
    },
    experience: {
      eyebrow: 'Trayectoria',
      title: 'Experiencia Profesional',
      items: [
        {
          role: 'QA Engineer',
          company: 'nsign.tv',
          period: 'Abr 2025 – Actualidad · Barcelona',
          highlights: [
            'Desarrollo y mantenimiento de pruebas automatizadas con Cypress para un CMS de Digital Signage, pasando de 492 a 908 tests (+84%) en un año.',
            'Pruebas funcionales, de integración, regresión y rendimiento sobre nuevas funcionalidades, hotfixes y releases, además de diseño de casos en Testmo con Gherkin.',
            'Trabajo en metodología Scrum por sprints, colaborando estrechamente con el Product Owner en refinamiento de backlog, definición de requisitos y criterios de aceptación.',
            'Creación de agentes, skills y reglas en Claude y Cursor integrados con Cypress Cloud, Testmo y Monday vía MCP, todos de uso diario del equipo de QA.',
            'Validación de APIs REST, integridad de datos en MySQL y pruebas en dispositivos Android, Windows y Linux.',
          ],
        },
        {
          role: 'QA Tester',
          company: 'Folks Finance',
          period: 'Mar 2024 – Abr 2025 · Remoto',
          highlights: [
            'Pruebas exploratorias y funcionales sobre una plataforma DeFi de préstamos cross-chain.',
            'Creación y actualización de casos de prueba, documentación para usuarios, videotutoriales y soporte técnico a la comunidad.',
          ],
        },
        {
          role: 'QA Tester',
          company: 'Indelve',
          period: 'Oct 2022 – May 2023 · Remoto',
          highlights: [
            'Pruebas exploratorias, funcionales y casos manuales para Trantorian (videojuego Web3 en Unity/C# y smart contracts), reportando incidencias y validando fixes.',
          ],
        },
        {
          role: 'Analista de Base de Datos',
          company: 'IBM & Guía Laboral',
          period: 'May 2006 – Jul 2013 · Buenos Aires',
          highlights: [
            'Mantenimiento de bases de datos SQL Server, carga masiva de datos, control documental y generación de reportes e indicadores en entornos corporativos.',
          ],
        },
      ],
      beyond: {
        title: 'Antes de QA',
        text: 'Durante más de 10 años trabajé como camarógrafo y editor de video (documentales, TV y medios digitales). Esa etapa me dejó muy buen ojo para el detalle visual y facilidad para documentar procesos de forma clara.',
      },
    },
    stack: {
      eyebrow: 'Habilidades & Formación',
      title: 'Stack Técnico y Educación',
      groups: [
        {
          name: 'IA aplicada a QA',
          items: ['Claude', 'Cursor', 'Subagents & Skills', 'MCP', 'Cypress Cloud MCP', 'Testmo MCP', 'Monday MCP'],
        },
        {
          name: 'Testing & Automatización',
          items: ['Cypress', 'Gherkin', 'Testmo', 'Funcional', 'Integración', 'Regresión', 'Rendimiento', 'APIs REST', 'Swagger', 'Postman', 'Chrome DevTools'],
        },
        {
          name: 'Dev, Datos & Metodología',
          items: ['JavaScript', 'MySQL / SQL Server', 'Python', 'C#', 'MongoDB', 'Git / GitHub / Bitbucket', 'Monday / Jira / Confluence', 'Scrum / Sprints'],
        },
      ],
      educationTitle: 'Educación',
      education: [
        { title: 'Tecnicatura Superior en Desarrollo de Software', place: 'IFTS Nº11 · 2021 – 2023' },
        { title: 'Testing, QA y Automatización', place: 'Codo a Codo · 2024' },
        { title: 'Full Stack Developer (MERN)', place: 'Argentina Programa 4.0 · 2023' },
      ],
      languagesTitle: 'Idiomas',
      languages: 'Español (Nativo) · Inglés (B2 – Intermedio Alto)',
    },
    footer: {
      title: '¿Hablamos?',
      subtitle: 'Abierto a oportunidades como QA Engineer en España (presencial o remoto) y Europa (remoto).',
      email: 'fntomas@gmail.com',
      phone: '+34 684 77 71 37',
      linkedin: 'LinkedIn',
      cvEs: 'CV Español (PDF)',
      cvEn: 'CV English (PDF)',
    },
  },
  en: {
    cvFile: './cv/Facundo_Tomas_CV_EN.pdf',
    cvAltFile: './cv/Facundo_Tomas_CV_ES.pdf',
    nav: [
      { label: 'AI in QA', href: '#ai-workflows' },
      { label: 'Product', href: '#product-impact' },
      { label: 'Experience', href: '#experience' },
      { label: 'Stack', href: '#stack' },
    ],
    hero: {
      badge: 'QA Engineer · Testing, Automation & AI',
      title: 'Facundo Tomas',
      subtitle: 'QA Engineer based in Barcelona. With experience in manual and automated testing using Cypress, I partner closely with the Product Owner in every sprint and build workflows with Claude, Cursor, and MCPs to empower the QA team.',
      location: 'Barcelona, Spain · Open to on-site or remote (Spain / Europe)',
      ctaPrimary: 'Download CV (EN)',
      ctaSecondary: 'Download CV (ES)',
      ctaContact: 'Contact',
    },
    ai: {
      eyebrow: 'How I Use AI at Work',
      title: 'Agents, Skills & MCPs in Daily Practice',
      description: 'In my current role I developed several agents, skills, and rules in Claude and Cursor connected to our QA tools (Cypress Cloud, Testmo, Monday). Nothing theoretical—our QA team uses them every day.',
      labels: {
        problem: 'The problem',
        architecture: 'How we solved it',
        impact: 'Result',
      },
      workflows: [
        {
          id: 'triage',
          tab: '1. CI Failure Triage',
          badge: 'Agent · Cypress Cloud MCP',
          title: 'Cypress Cloud Failure Review Agent',
          problem: 'When a Cypress Cloud run had lots of failures, checking them one by one to see if they were real bugs, slow environments, or expected product changes took way too much time.',
          steps: [
            'The agent pulls failed and flaky tests from Cypress Cloud via MCP.',
            'Groups failures with the same error and finds the exact failing spec line at that run commit.',
            'Collects key screenshots and builds a report in the format our team uses.',
            'With that report, the main agent together with us evaluates against the source code whether it is a real bug, slow environment, outdated test, or requires a dev fix.',
          ],
          impact: 'Stopped wasting hours digging through raw logs and sped up post-run diagnosis.',
          tags: ['Cypress Cloud', 'MCP', 'Triage'],
        },
        {
          id: 'discovery',
          tab: '2. Codebase Discovery',
          badge: 'Agent · Platform Codebase',
          title: 'Mapping Screens Before Automating',
          problem: 'Automating a new screen without checking how frontend and backend are built first leads to guessed selectors and missed validations.',
          steps: [
            'Before writing a Cypress test, the agent reads the views, components, and backend logic for that screen.',
            'Produces a clear map of URLs, data-test attributes, required fields, max lengths, and role/permission visibility.',
            'Also extracts the exact backend error messages shown in toasts or modals.',
            'With that map ready, we write specs and update selectors accurately without guessing.',
          ],
          impact: 'Helped us keep momentum and grow from 492 to 908 automated Cypress tests in one year.',
          tags: ['Cypress', 'Discovery', 'Roles & Permissions'],
        },
        {
          id: 'testmo',
          tab: '3. Testmo Cases',
          badge: 'Gherkin Skill + Testmo MCP',
          title: 'Creating & Uploading Cases in Testmo',
          problem: 'Writing manual Gherkin test cases in our team format, checking for duplicates, and uploading them manually to Testmo was very repetitive.',
          steps: [
            'First searches Testmo via MCP to check if similar cases already exist to avoid duplicate work.',
            'Drafts the new cases following our skill structure (Gherkin-by-blocks, permissions, and prerequisites).',
            'We review them together, and once approved, the agent uploads them to Testmo via MCP and adds them to a Test Run.',
          ],
          impact: 'Moved from 100% manual entry to an assisted workflow my QA Lead and I use every day.',
          tags: ['Testmo', 'MCP', 'Gherkin', 'Test Runs'],
        },
        {
          id: 'governance',
          tab: '4. Team Rules',
          badge: 'AGENTS.md · Cursor & Claude',
          title: 'Shared Rules, i18n & Continuous Improvement',
          problem: 'Without clear repo rules, AI repeats the same mistakes or misses details like untranslated UI strings.',
          steps: [
            'We maintain rules covering our Cypress conventions (hooks, retries, download cleanup, selectors).',
            'Added a rule to check new UI strings and flag any missing wrapper or production translation key.',
            'When we finish a task and learn something useful, a rule suggests what lesson to save for future sessions.',
          ],
          impact: 'Both Cursor and Claude follow the same team standard, and the rules keep improving with real use.',
          tags: ['AGENTS.md', 'i18n', 'Cursor', 'Claude'],
        },
      ],
    },
    product: {
      eyebrow: 'Product Mindset & Functional Ownership',
      title: 'Bridging Product, Engineering & QA',
      description: 'Quality starts before code is written. In my current role I act as a functional reference for the platform alongside the Product Owner.',
      cards: [
        {
          title: 'Refinement & Requirements',
          text: 'Partner closely with the Product Owner to assess functional impact and define clear requirements and acceptance criteria.',
        },
        {
          title: 'Functional Reference',
          text: 'Deep knowledge of how the platform works end-to-end, serving as a go-to reference for both engineering and product teams.',
        },
        {
          title: 'Full Product Testing',
          text: 'Functional, integration, regression, and performance testing, REST API validation, MySQL checks, and testing on Android, Windows, and Linux.',
        },
      ],
    },
    experience: {
      eyebrow: 'Career',
      title: 'Professional Experience',
      items: [
        {
          role: 'QA Engineer',
          company: 'nsign.tv',
          period: 'Apr 2025 – Present · Barcelona',
          highlights: [
            'Development and maintenance of automated Cypress tests for a Digital Signage CMS, growing the suite from 492 to 908 tests (+84%) in one year.',
            'Functional, integration, regression, and performance testing on new features, hotfixes, and releases, plus test case design in Testmo using Gherkin.',
            'Working in Scrum sprints in close collaboration with the Product Owner on backlog refinement, impact assessment, and defining requirements and acceptance criteria.',
            'Design and implementation of agents, skills, and rules in Claude and Cursor integrated with Cypress Cloud, Testmo, and Monday via MCP—used daily across the QA team.',
            'REST API validation, MySQL data integrity checks, and testing on Android, Windows, and Linux devices.',
          ],
        },
        {
          role: 'QA Tester',
          company: 'Folks Finance',
          period: 'Mar 2024 – Apr 2025 · Remote',
          highlights: [
            'Exploratory and functional testing on a cross-chain DeFi lending platform.',
            'Test case authoring, user documentation, video tutorials, and technical community support.',
          ],
        },
        {
          role: 'QA Tester',
          company: 'Indelve',
          period: 'Oct 2022 – May 2023 · Remote',
          highlights: [
            'Exploratory, functional, and manual test execution for Trantorian (Web3 game built with Unity/C# and smart contracts), reporting bugs and verifying fixes.',
          ],
        },
        {
          role: 'Database Analyst',
          company: 'IBM & Guía Laboral',
          period: 'May 2006 – Jul 2013 · Buenos Aires',
          highlights: [
            'SQL Server database maintenance, bulk data loading, document control, and KPI reporting in enterprise environments.',
          ],
        },
      ],
      beyond: {
        title: 'Before QA',
        text: 'For over 10 years I worked as a cameraman and video editor (documentaries, TV, and digital media). That background gave me a sharp eye for visual detail and clear process documentation.',
      },
    },
    stack: {
      eyebrow: 'Skills & Education',
      title: 'Tech Stack & Education',
      groups: [
        {
          name: 'AI for QA',
          items: ['Claude', 'Cursor', 'Subagents & Skills', 'MCP', 'Cypress Cloud MCP', 'Testmo MCP', 'Monday MCP'],
        },
        {
          name: 'Testing & Automation',
          items: ['Cypress', 'Gherkin', 'Testmo', 'Functional', 'Integration', 'Regression', 'Performance', 'REST APIs', 'Swagger', 'Postman', 'Chrome DevTools'],
        },
        {
          name: 'Dev, Data & Methodology',
          items: ['JavaScript', 'MySQL / SQL Server', 'Python', 'C#', 'MongoDB', 'Git / GitHub / Bitbucket', 'Monday / Jira / Confluence', 'Scrum / Sprints'],
        },
      ],
      educationTitle: 'Education',
      education: [
        { title: 'Higher Technical Degree in Software Development', place: 'IFTS Nº11 · 2021 – 2023' },
        { title: 'Testing, QA & Automation', place: 'Codo a Codo · 2024' },
        { title: 'Full Stack Developer (MERN)', place: 'Argentina Programa 4.0 · 2023' },
      ],
      languagesTitle: 'Languages',
      languages: 'Spanish (Native) · English (B2 – Upper-Intermediate)',
    },
    footer: {
      title: "Let's connect",
      subtitle: 'Open to QA Engineer roles in Spain (on-site or remote) and Europe (remote).',
      email: 'fntomas@gmail.com',
      phone: '+34 684 77 71 37',
      linkedin: 'LinkedIn',
      cvEs: 'CV Spanish (PDF)',
      cvEn: 'CV English (PDF)',
    },
  },
};
