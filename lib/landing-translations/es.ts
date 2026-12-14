/** Spanish: landing page marketing copy */

import type { LandingLocaleMessages } from "./types"

export const landingEs = {
  a11y: {
    skipToContent: "Saltar al contenido",
    home: "Inicio de Revosso",
    primaryNav: "Principal",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    menuTitle: "Menú",
    language: "Idioma",
    changeLanguage: "Cambiar idioma",
    opensInNewTab: "(se abre en una pestaña nueva)",
    toggleTheme: "Cambiar tema",
  },
  nav: {
    services: "Servicios",
    products: "Productos",
    about: "Nosotros",
    careers: "Empleo",
    contact: "Contacto",
    cta: "Iniciar un proyecto",
  },
  megaMenu: {
    productsLabel: "Menú de productos",
    servicesLabel: "Menú de servicios",
    allServices: "Ver todos los servicios",
    exploreAll: "Ver todos los productos",
    categories: {
      business: "Gestión y finanzas",
      commerce: "Comercio",
      payments: "Pagos y móvil",
      communication: "Comunicación",
      community: "Citas y comunidad",
    },
    visitLive: "Visitar el sitio",
    subProductsLabel: "Productos de {name}",
  },
  hero: {
    titleBuild: "Software para tu negocio.",
    titleRun: "Desarrollado, desplegado y mantenido.",
    subtitle: "Revosso es una empresa tecnológica que desarrolla software a medida, despliega y aloja plataformas existentes y mantiene esos sistemas a lo largo del tiempo. También desarrollamos y operamos nuestros propios productos digitales.",
    primaryCta: "Iniciar un proyecto",
    secondaryCta: "Explorar nuestros servicios",
    showcaseLabel: "Dos productos construidos y operados por Revosso: el panel de Revofin en un portátil y la app Rechajem en un teléfono.",
  },
  about: { factsLabel: "Datos de la empresa", facts: { founded: "Fundación", team: "Equipo" } },
  positioning: {
    title: "Una empresa tecnológica para el software que necesitas y los productos que desarrollamos.",
    clientsTitle: "Servicios de software para tu empresa",
    clientsBody: "Desarrollamos software a medida, desplegamos y alojamos plataformas que ya tienes, y mantenemos y mejoramos los sistemas de los que depende tu negocio. Puedes empezar con una idea o confiarnos una plataforma existente.",
    clientsItems: ["Desarrollo a medida", "Despliegue y alojamiento", "Mantenimiento y soporte", "APIs e integraciones", "Arquitectura y consultoría"],
    clientsLink: "Conoce nuestros servicios",
    clientsWorkLink: "Ver proyectos de clientes",
    productsTitle: "Nuestros propios productos",
    productsBody: "También desarrollamos, alojamos y operamos nuestros propios productos digitales para usuarios reales y necesidades concretas del mercado.",
    productsLink: "Explorar nuestros productos",
    bridge: "Los servicios para clientes y nuestros propios productos son dos áreas distintas de Revosso. El mismo equipo de ingeniería construye y opera ambos; la experiencia con productos reales fortalece el trabajo que hacemos para nuestros clientes.",
  },
  services: {
    title: "Desarrollamos, desplegamos y mantenemos tu software.",
    intro: "Desde un nuevo desarrollo a medida hasta el despliegue, alojamiento y mantenimiento de una plataforma que tu empresa ya utiliza.",
    features: {
      custom: {
        name: "Desarrollo de software a medida",
        description: "Aplicaciones diseñadas en torno a cómo trabaja tu empresa, para que tu equipo deje de esquivar sus propias herramientas.",
      },
      apps: {
        name: "Aplicaciones web y móviles",
        description: "Un solo producto, cómodo en el escritorio y en la mano: en la web, iOS y Android.",
      },
      architecture: {
        name: "Arquitectura de software",
        description: "Una estructura que permite añadir funciones, usuarios y equipos sin empezar de cero.",
      },
      integrations: {
        name: "Desarrollo de APIs e integraciones",
        description: "Tus sistemas intercambian datos por sí solos, y nadie los copia de una pantalla a otra.",
      },
      cloud: {
        name: "Nube y DevOps",
        description: "Desplegamos y operamos tu software en una infraestructura supervisada y con copias de seguridad, con lanzamientos fiables y soporte continuo.",
      },
      modernization: {
        name: "Modernización y consultoría técnica",
        description: "Una auditoría honesta del sistema que tienes y mejoras paso a paso, en lugar de una reescritura arriesgada.",
      },
    },
    alsoTitle: "También hacemos",
    catalog: {
      websites: {
        name: "Sitios web y landing pages",
        description: "Sitios corporativos y páginas centradas en un lanzamiento o una campaña.",
      },
      platforms: {
        name: "Plataformas web y SaaS",
        description: "Aplicaciones web con cuentas, datos y lógica de negocio, incluido software que vendes a tus propios clientes.",
      },
      mobile: { name: "Apps móviles (iOS y Android)", description: "Aplicaciones para iPhone y teléfonos Android." },
      apis: {
        name: "APIs e integraciones",
        description: "APIs para tu producto y conexiones entre las herramientas y servicios que ya usas.",
      },
      design: { name: "Diseño UI/UX", description: "Diseño de interfaz y de experiencia para sitios, plataformas y apps." },
      email: { name: "Email marketing", description: "Campañas de correo y las plantillas con las que se envían." },
      hosting: {
        name: "Alojamiento, despliegue y mantenimiento de plataformas",
        description: "Nos encargamos del alojamiento en producción, la infraestructura, las actualizaciones, las correcciones y el mantenimiento continuo de plataformas nuevas o existentes.",
      },
    },
  },
  products: {
    title: "Productos creados para resolver problemas reales.",
    intro: "Explora los productos digitales desarrollados y operados por Revosso.",
    learnMore: "Más información",
    learnMoreAbout: "Más información sobre {name}",
    explore: "Explorar {name}",
    visit: "Visitar {host}",
    demo: "Datos de demostración",
    counter: {
      title: "Del panel al mostrador.",
      body: "Revo POS es la parte de Revofin que usa tu cajero. Busca o escanea, prepara la venta, cobra.",
      steps: [
        { title: "Escanea", text: "Añade artículos con un lector de códigos de barras tipo teclado o con la cámara del teléfono." },
        { title: "Cobra", text: "En efectivo, o con tarjeta confirmada en tu propio terminal. El inventario se actualiza con cada venta." },
        { title: "Cierra la caja", text: "Cuenta el efectivo. Revo POS muestra cuánto debería haber en el cajón, y la diferencia." },
      ],
      link: "Ver Revo POS",
      posAlt: "La caja Revo POS con datos de demostración: un catálogo de productos junto a una venta abierta.",
      note: "Equipo mostrado como ejemplo de mostrador de tienda. Revosso hace el software, no el hardware.",
      credit: "Fotos del equipo: {till} y {scanner}, {license}, editadas. La pantalla muestra la demo de Revo POS.",
    },
  },
  clientProjects: {
    title: "Proyectos de clientes",
    intro: "Plataformas desarrolladas para clientes, distintas de los productos que Revosso crea y opera.",
    tag: "Proyecto de cliente",
  },
  servicesPage: {
    scopeTitle: "Formas de trabajar juntos",
    scopeIntro: "Elige el apoyo que tu empresa necesita ahora. El alcance, las responsabilidades y el soporte continuo se acuerdan según tu plataforma y tus necesidades operativas.",
    deliverablesLabel: "Entregables habituales",
    scopeNote: "El alcance exacto, los límites de responsabilidad, las tareas de alojamiento, la cobertura de soporte y las expectativas de respuesta se definen en la propuesta antes de comenzar.",
    families: [
      {
        anchors: ["custom", "apps", "integrations"],
        title: "Desarrollo de software a medida",
        description: "Crear una aplicación empresarial, plataforma web, producto SaaS o experiencia móvil adaptada a la forma de trabajar de tu organización.",
        deliverables: ["Requisitos y definición del alcance", "UX y arquitectura técnica", "Implementación, pruebas y lanzamiento", "Documentación y transferencia"],
      },
      {
        anchors: ["cloud"],
        title: "Alojamiento y operación de plataformas",
        description: "Desplegar y alojar una plataforma nueva o existente, y ayudar a gestionar la infraestructura y el proceso de publicación.",
        deliverables: ["Evaluación de la plataforma y la infraestructura", "Configuración de entornos y despliegue", "Proceso de publicación y configuración", "Transferencia operativa y responsabilidades acordadas"],
      },
      {
        anchors: [],
        title: "Mantenimiento y soporte continuo",
        description: "Mantener una plataforma existente mediante correcciones, actualizaciones, mejoras técnicas y el soporte acordado según tus necesidades.",
        deliverables: ["Evaluación inicial de la plataforma", "Lista priorizada de mantenimiento", "Correcciones, actualizaciones y mejoras", "Notas de versión y proceso de soporte acordado"],
      },
      {
        anchors: ["architecture", "modernization"],
        title: "Arquitectura y modernización",
        description: "Entender el sistema actual, abordar sus limitaciones técnicas y planificar mejoras sin recurrir automáticamente a una reescritura arriesgada.",
        deliverables: ["Evaluación técnica y de arquitectura", "Análisis de riesgos y dependencias", "Recomendaciones de arquitectura objetivo", "Hoja de ruta de modernización por etapas"],
      },
    ],
  },
  capabilities: {
    title: "Hecho para lo que viene.",
    intro: "Un sistema es más que sus pantallas. Elige un aspecto para ver qué partes del sistema se ocupan de él.",
    concernsLabel: "Aspectos de ingeniería",
    diagramLabel: "Ejemplo de un sistema que diseñamos",
    securityLink: "Cómo tratamos la seguridad",
    tiers: {
      people: "Quién lo usa",
      entry: "Puerta de entrada",
      services: "Servicios",
      data: "Datos",
      operations: "Operación",
    },
    nodes: {
      web: "App web",
      mobile: "App móvil",
      partners: "Sistemas de socios",
      gateway: "API",
      access: "Control de acceso",
      accounts: "Cuentas",
      orders: "Pedidos",
      payments: "Pagos",
      notifications: "Notificaciones",
      queue: "Cola de tareas",
      cache: "Caché",
      database: "Base de datos",
      backups: "Copias de seguridad",
      pipeline: "Entrega automatizada",
      monitoring: "Supervisión",
    },
    concerns: {
      architecture: {
        name: "Arquitectura de software",
        description: "Cada parte tiene una función clara y puede cambiar o crecer sin romper las demás.",
      },
      apis: {
        name: "APIs e integraciones",
        description: "Tus apps y tus socios usan la misma puerta de entrada documentada.",
      },
      security: {
        name: "Seguridad de aplicaciones",
        description: "Cada petición se identifica y se verifica antes de llegar a tus datos.",
      },
      reliability: {
        name: "Fiabilidad",
        description: "Las tareas van a una cola, los datos tienen copia y el equipo recibe un aviso cuando algo falla.",
      },
      performance: {
        name: "Rendimiento",
        description: "Las respuestas frecuentes quedan a mano y el trabajo lento pasa a segundo plano.",
      },
      automation: {
        name: "Nube y automatización",
        description: "Cada cambio se prueba y se despliega de la misma forma, y luego se sigue en producción.",
      },
    },
  },
  process: {
    title: "De la primera idea a la operación a largo plazo.",
    intro: "Ves software funcionando pronto, y el mismo equipo sigue después del lanzamiento.",
    youGet: "Recibes",
    steps: [
      {
        title: "Entender",
        description: "Conocemos tus objetivos, tus restricciones y los sistemas que ya tienes.",
        deliverable: "Un plan con alcance definido",
      },
      {
        title: "Diseñar",
        description: "Definimos la arquitectura, la experiencia y la dirección técnica antes de escribir código.",
        deliverable: "Un plan técnico y un calendario",
      },
      {
        title: "Construir",
        description: "Desarrollamos y probamos en ciclos cortos, y te mostramos cada uno.",
        deliverable: "Software funcionando, pronto",
      },
      {
        title: "Operar",
        description: "Desplegamos, supervisamos, mantenemos y seguimos mejorando.",
        deliverable: "Un responsable técnico a largo plazo",
      },
    ],
  },
  why: {
    title: "Un socio tecnológico más allá de la entrega.",
    items: [
      {
        title: "Operamos nuestros propios productos",
        description: "Son cinco. Convivimos con nuestras decisiones técnicas mucho después del lanzamiento.",
      },
      {
        title: "Partimos del problema de negocio",
        description: "Preguntamos qué debe cambiar para tus clientes y tu equipo antes de hablar de tecnología.",
      },
      {
        title: "La arquitectura va primero",
        description: "La estructura se decide antes que el código, para que crecer no obligue a reescribir.",
      },
      {
        title: "Seguimos después del lanzamiento",
        description: "El alojamiento, la supervisión y las correcciones pueden quedar en manos de quienes lo construyeron.",
      },
      {
        title: "Otro ingeniero puede continuar",
        description: "Código legible y documentación desde el principio.",
      },
    ],
  },
  engagement: {
    title: "¿En qué punto estás hoy?",
    intro: "Cuatro puntos de partida habituales y cómo trabajamos en cada uno.",
    youGet: "Recibes",
    cta: "Hablar de esto",
    items: {
      build: {
        situation: "Tengo una idea para algo nuevo.",
        name: "Construir una nueva solución",
        description: "La diseñamos en torno a cómo funciona tu empresa y la construimos bien desde la primera vez.",
        deliverable: "Un plan de arquitectura, software funcionando y documentación",
      },
      improve: {
        situation: "Nuestro sistema actual nos frena.",
        name: "Mejorar o modernizar una plataforma",
        description: "La auditamos y estabilizamos, y después la modernizamos paso a paso.",
        deliverable: "Una auditoría, un código estable y un plan de modernización",
      },
      consult: {
        situation: "Necesito una segunda opinión con experiencia.",
        name: "Recibir consultoría técnica",
        description: "Revisamos tu arquitectura, te ayudamos a elegir una dirección o apoyamos a tus ingenieros.",
        deliverable: "Recomendaciones claras que puedes aplicar",
      },
      operate: {
        situation: "Necesito a alguien que lo mantenga en marcha.",
        name: "Ingeniería y operación continuas",
        description: "Lo alojamos, supervisamos, mantenemos y escalamos mientras tú llevas el negocio.",
        deliverable: "Un equipo responsable de que todo siga funcionando",
      },
    },
  },
  principles: {
    eyebrow: "Principios",
    title: "Cómo construimos",
    items: [
      {
        title: "Primero el diseño",
        description: "Pensamos el sistema antes de escribir código, para no tener que reescribirlo después.",
      },
      { title: "Preparado para crecer", description: "Planificamos más usuarios y más datos desde el principio." },
      {
        title: "Seguridad en el diseño",
        description: "La seguridad forma parte de la arquitectura, no de una lista final.",
      },
      { title: "Código legible", description: "Otro ingeniero debe poder retomarlo y avanzar rápido." },
      {
        title: "El rendimiento es un requisito",
        description: "Medimos la velocidad y corregimos regresiones antes de publicar.",
      },
      {
        title: "Planificar los fallos",
        description: "Supervisión, copias de seguridad y recuperación listas antes del lanzamiento.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Preguntas",
    items: [
      {
        question: "¿Cuánto cuesta un proyecto?",
        answer:
          "El precio depende del alcance, la complejidad y el nivel de soporte continuo necesario. Hablamos del trabajo previsto y de los costes antes de proponer los siguientes pasos.",
      },
      {
        question: "¿Cuánto tiempo lleva?",
        answer: "Los proyectos acotados suelen llevar [plazo]. Damos un calendario realista después del descubrimiento.",
      },
      {
        question: "¿Podéis haceros cargo de nuestro código actual?",
        answer: "Sí. Empezamos con una auditoría y luego estabilizamos y modernizamos paso a paso, en lugar de reescribirlo todo.",
      },
      {
        question: "¿Seremos dueños del código?",
        answer: "[Confirmar: eres dueño de la PI y del código fuente de lo que construimos para ti.]",
      },
      {
        question: "¿Firmáis acuerdos de confidencialidad?",
        answer: "Si tu proyecto requiere un acuerdo de confidencialidad, avísanos antes de compartir información confidencial para que podamos acordar las condiciones adecuadas.",
      },
      {
        question: "¿Ofrecéis soporte continuo?",
        answer: "Sí. Después del lanzamiento podemos alojar, supervisar y mantener el software por ti.",
      },
      {
        question: "¿Podéis trabajar con nuestro equipo interno?",
        answer: "Sí. Podemos liderar el trabajo, apoyar a tus ingenieros o pasarles el relevo.",
      },
      {
        question: "¿Qué pasa en la llamada gratuita?",
        answer: "Escuchamos, hacemos preguntas y te decimos con honestidad si podemos ayudarte y cómo. Sin compromiso.",
      },
    ],
  },
  finalCta: {
    title: "¿Tienes una idea? Hagámosla realidad.",
    body: "Hablemos de tu próximo producto, plataforma o reto de software.",
    primaryCta: "Reserva una llamada gratis de 30\u00a0min",
    callIntro: "¿Prefieres hablar?",
    formIntro: "Cuéntanos sobre tu proyecto",
    emailIntro: "O escribe a",
  },
  contactForm: {
    name: "Nombre",
    email: "Correo de trabajo",
    need: "Necesito ayuda con",
    needPlaceholder: "Selecciona una opción",
    needOptions: {
      newBuild: "Un proyecto nuevo",
      fixExisting: "Asumir, corregir o mantener una plataforma existente",
      hostingOps: "Alojamiento y operación",
      notSure: "Aún no lo sé",
    },
    message: "Mensaje",
    messagePlaceholder: "Unas líneas sobre tu proyecto, plazos y configuración actual.",
    honeypot: "Deja este campo vacío",
    submit: "Iniciar una conversación",
    sending: "Enviando…",
    successTitle: "Mensaje enviado",
    success: "Gracias, hemos recibido tu mensaje. Te responderemos por correo.",
    sendAnother: "Enviar otro mensaje",
    error: "Algo salió mal. Inténtalo de nuevo o escríbenos a {email}.",
    rateLimited: "Demasiados intentos. Espera unos minutos y vuelve a intentarlo.",
    validation: {
      name: "Escribe tu nombre (al menos 2 caracteres).",
      email: "Escribe un correo válido.",
      need: "Elige con qué necesitas ayuda.",
      message: "Escribe al menos 10 caracteres.",
      messageMax: "Tu mensaje debe tener menos de 2000 caracteres.",
    },
  },
  footer: {
    tagline: "Una empresa tecnológica que desarrolla software a medida, despliega y aloja plataformas y ofrece mantenimiento y soporte continuos. También operamos nuestros propios productos.",
    productsTitle: "Productos",
    servicesTitle: "Servicios",
    companyTitle: "Empresa",
    legalTitle: "Legal",
    links: {
      about: "Nosotros",
      products: "Productos",
      clientProjects: "Proyectos de clientes",
      howWeWork: "Cómo trabajamos",
      faq: "Preguntas frecuentes",
      careers: "Empleo",
      contact: "Contacto",
      privacy: "Privacidad",
      terms: "Términos",
      security: "Seguridad",
      cookies: "Cookies",
    },
    followUs: "Síguenos",
    social: {
      facebook: "Revosso en Facebook",
      instagram: "Revosso en Instagram",
      tiktok: "Revosso en TikTok",
    },
    hiring: "Estamos contratando.",
    hiringLink: "Ver vacantes",
    copyright: "Todos los derechos reservados.",
  },
  productPage: {
    breadcrumb: "Productos",
    status: "En línea",
    visitLive: "Visitar el sitio",
    overview: "Descripción",
    whatItDoes: "Qué hace",
    whoFor: "Para quién",
    subProducts: "Tres productos",
    builtByTitle: "Construido y operado por Revosso",
    builtByBody:
      "Revosso diseña, construye, aloja y mantiene {name}, con el mismo proceso que usamos en los proyectos de clientes.",
    ctaTitle: "¿Quieres algo así para tu empresa?",
    ctaButton: "Habla con nosotros",
    otherProducts: "Otros productos",
  },
  productsPage: {
    eyebrow: "Productos",
    title: "Productos que construimos y operamos",
    intro: "Cinco productos en funcionamiento, construidos y operados por el equipo de Revosso.",
    howTitle: "Cómo los construimos y operamos",
    howBody:
      "El mismo equipo diseña, construye, aloja y mantiene cada producto. Lo que aprendemos operándolos va al trabajo que hacemos para clientes.",
    seo: {
      title: "Productos",
      description: "Revofin, RevoMaket, Rechajem, Revokonek y Relasyonm: productos en funcionamiento, construidos y operados por Revosso.",
    },
  },
  aboutPage: {
    eyebrow: "Nosotros",
    title: "Desarrollamos, desplegamos y mantenemos software para empresas — y operamos nuestros propios productos.",
    intro:
      "Revosso ayuda a las empresas a desarrollar software a medida, desplegar y alojar plataformas existentes y mantener los sistemas de los que dependen. También desarrollamos y operamos nuestros propios productos digitales.",
    storyTitle: "Dos caras de una misma empresa",
    story: [
      "Para clientes, diseñamos y construimos sitios web, plataformas web, apps e integraciones, y podemos alojarlos y mantenerlos después del lanzamiento.",
      "También operamos cinco productos propios: Revofin, RevoMaket, Rechajem, Revokonek y Relasyonm. Somos responsables de ellos cada día, desde el primer diseño hasta los servidores donde funcionan.",
    ],
    sidesTitle: "Cómo se alimentan las dos caras",
    sides: [
      {
        title: "Nuestros productos nos mantienen honestos",
        body: "Operar software en producción significa lidiar con usuarios reales, caídas y solicitudes de soporte. Esa experiencia llega a cada proyecto de cliente.",
      },
      {
        title: "El trabajo con clientes nos amplía",
        body: "Los proyectos de clientes nos llevan a sectores y problemas que nuestros productos no cubren, y lo que aprendemos vuelve a nuestros productos.",
      },
    ],
    identity: {
      eyebrow: "Propósito y dirección",
      title: "Por qué existe Revosso y hacia dónde queremos ir",
      missionLabel: "Nuestra misión",
      mission: "Ayudar a las empresas a convertir necesidades reales en soluciones digitales fiables: desarrollar el software que necesitan y acompañarlo a medida que evoluciona.",
      visionLabel: "Nuestra visión",
      vision: "Ser un socio tecnológico de confianza para organizaciones que quieren apoyarse en el software con seguridad, desde la primera idea hasta los sistemas esenciales de cada día.",
      commitmentsTitle: "Lo que guía nuestro trabajo",
      commitments: [
        { title: "Entender antes de construir", body: "Empezar por las personas, los objetivos del negocio y el problema real, no por una tendencia tecnológica." },
        { title: "Asumir la responsabilidad después del lanzamiento", body: "Considerar el despliegue, el mantenimiento, el soporte y la mejora continua como parte del ciclo de vida del software." },
        { title: "Trabajar con transparencia", body: "Explicar decisiones, alcance, avances y riesgos para que los clientes puedan decidir con información clara." },
        { title: "Construir a largo plazo", body: "Priorizar soluciones seguras, mantenibles y fiables que puedan evolucionar junto con la organización." },
      ],
    },
    factsTitle: "Datos de la empresa",
    servicesTitle: "Qué construimos",
    careersTitle: "Trabaja con nosotros",
    careersBody: "Estamos contratando. Mira las vacantes abiertas ahora.",
    careersLink: "Ver vacantes",
    contactTitle: "Empieza un proyecto",
    contactBody: "Cuéntanos en qué estás trabajando, o reserva una llamada gratis de 30 minutos.",
    contactLink: "Contáctanos",
    seo: {
      title: "Nosotros",
      description:
        "Revosso es una empresa de tecnología. Construimos para clientes y operamos nuestros propios productos.",
    },
  },
  engineeringSection: {
    eyebrow: "Nuestra base de ingeniería",
    title: "Ingeniería sólida detrás de cada solución",
    intro: "Nuestro trabajo se apoya en los fundamentos de las ciencias de la computación y en las prácticas profesionales de ingeniería de software. Miramos más allá de la interfaz para comprender los sistemas, las decisiones y las realidades operativas que hacen que el software sea fiable.",
    items: [
      { title: "Fundamentos de ciencias de la computación", body: "Conocimiento de los principios que sustentan el software: datos, algoritmos, computación y estructuras para resolver problemas complejos." },
      { title: "Prácticas de ingeniería de software", body: "Un enfoque disciplinado de requisitos, diseño, implementación, pruebas, seguridad y mantenibilidad durante todo el ciclo de vida del software." },
      { title: "Arquitectura de sistemas", body: "La capacidad de razonar sobre cómo componentes, servicios, datos, integraciones e infraestructura funcionan juntos como un sistema." },
      { title: "Entrega preparada para producción", body: "Consideramos despliegue, observabilidad, fiabilidad, rendimiento y evolución continua; no solo si una función funciona en el equipo de desarrollo." }
    ]
  },
  careers: {
    seo: {
      title: "Empleo",
      description: "Puestos abiertos en Revosso, empresa de tecnología. En remoto, jornada completa o parcial.",
    },
    eyebrow: "Empleo",
    title: "Construye software con Revosso",
    intro: "Únete al equipo que construye software para clientes y opera Revofin, RevoMaket, Rechajem, Revokonek y Relasyonm.",
    seeRoles: "Ver puestos abiertos",
    why: {
      title: "Por qué Revosso",
      items: [
        {
          title: "Trabaja en productos digitales",
          description: "Ayuda a construir y hacer crecer Revofin, RevoMaket, Revokonek, Rechajem, Relasyonm y software a medida para clientes.",
        },
        {
          title: "Contribuye a proyectos tecnológicos reales",
          description: "Participa en el trabajo de producto, plataforma e infraestructura, del marketing a la ingeniería.",
        },
        {
          title: "Trabaja en una empresa en crecimiento",
          description: "Únete a un equipo que construye productos y servicios digitales y ayuda a definir cómo se presenta Revosso en el mercado.",
        },
        {
          title: "Desarrolla tus habilidades",
          description: "Aprende entregando trabajo que importa: estrategia, contenido, campañas y los sistemas que hay detrás.",
        },
      ],
    },
    roles: {
      title: "Puestos abiertos",
      openRole: "Ver puesto",
      empty: "No hay puestos abiertos en este momento. Aun así, puedes escribirnos a {email}. Leemos todas las candidaturas.",
    },
    general: {
      title: "¿No ves tu puesto?",
      body: "Escríbenos a {email} y cuéntanos cómo podrías ayudar. Leemos todas las candidaturas.",
    },
    labels: {
      department: "Departamento",
      location: "Ubicación",
      employmentType: "Tipo de contrato",
      workMode: "Modalidad",
      posted: "Publicado el",
    },
    values: {
      department: {
        sales: "Ventas",
        marketing: "Marketing",
      },
      location: {
        remote: "En remoto",
      },
      employmentType: {
        "full-time-or-part-time": "Jornada completa o parcial",
      },
      workMode: {
        remote: "En remoto",
      },
    },
    details: {
      back: "Empleo",
      overview: "Descripción",
      responsibilities: "Responsabilidades",
      requirements: "Qué buscamos",
      niceToHave: "Valorable",
      howToApply: "Cómo postularse",
      summary: "Resumen del puesto",
      apply: "Postularse por correo",
      emailLabel: "O escribe a",
    },
    application: {
      subject: "Candidatura: {title}",
      body: "Hola, equipo de Revosso:\n\nMe gustaría postularme al puesto de {title}.\n\nNombre:\nEnlace a mi perfil o CV:\nPor qué este puesto:\n\nGracias,",
    },
    notFound: {
      title: "Puesto no encontrado",
      message: "Este puesto ya no está abierto o el enlace es incorrecto.",
      back: "Ver puestos abiertos",
    },
  },
} satisfies LandingLocaleMessages
