/**
 * English: landing page marketing copy (source of truth for the locale shape).
 * Text in [brackets] marks an unconfirmed answer. Those FAQ items are filtered
 * out of the page and structured data until the placeholder is replaced.
 */
export const landingEn = {
  a11y: {
    skipToContent: "Skip to content",
    home: "Revosso home",
    primaryNav: "Main",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Menu",
    language: "Language",
    changeLanguage: "Change language",
    opensInNewTab: "(opens in a new tab)",
    toggleTheme: "Toggle color theme",
  },
  nav: {
    services: "Services",
    products: "Products",
    about: "About",
    careers: "Careers",
    contact: "Contact",
    cta: "Start a project",
  },
  megaMenu: {
    productsLabel: "Products menu",
    servicesLabel: "Services menu",
    allServices: "See all services",
    exploreAll: "Explore all products",
    categories: {
      business: "Business and finance",
      commerce: "Commerce",
      payments: "Payments and mobile",
      communication: "Communication",
      community: "Dating and community",
    },
    visitLive: "Visit live",
    subProductsLabel: "{name} products",
  },
  hero: {
    titleBuild: "Software for your business.",
    titleRun: "Built, deployed and supported.",
    subtitle: "Revosso is a technology company that builds custom software, deploys and hosts existing platforms, and maintains them over time. We also develop and operate our own digital products.",
    primaryCta: "Start a project",
    secondaryCta: "Explore our services",
    showcaseLabel: "Two products built and operated by Revosso: the Revofin dashboard on a laptop and the Rechajem app on a phone.",
  },
  about: { factsLabel: "Company facts", facts: { founded: "Founded", team: "Team" } },
  positioning: {
    title: "A technology company for the software you need — and the products we build.",
    clientsTitle: "Software services for your business",
    clientsBody: "We build custom software, deploy and host platforms you already have, and maintain and improve the systems your business relies on. Start with an idea or bring us an existing platform.",
    clientsItems: ["Custom software development", "Deployment and hosting", "Maintenance and support", "APIs and integrations", "Architecture and consulting"],
    clientsLink: "Explore our services",
    clientsWorkLink: "See client projects",
    productsTitle: "Our own products",
    productsBody: "We also develop, host and operate our own digital products, serving real users and business needs.",
    productsLink: "Explore our products",
    bridge: "Client services and our own products are two distinct parts of Revosso. Both are built and operated by the same engineering team, so the experience we gain from running real products strengthens the work we do for clients.",
  },
  services: {
    title: "Build, deploy and keep your software running.",
    intro: "From a new custom build to deploying, hosting and maintaining a platform your business already uses.",
    features: {
      custom: {
        name: "Custom software development",
        description: "Applications shaped around how your business works, so your team stops working around its tools.",
      },
      apps: {
        name: "Web and mobile applications",
        description: "One product that feels right on a desk and in a hand: on the web, iOS and Android.",
      },
      architecture: {
        name: "Software architecture",
        description: "A structure that lets you add features, users and teams without starting over.",
      },
      integrations: {
        name: "API development and integrations",
        description: "Your systems exchange data on their own, so nobody copies it from one screen to another.",
      },
      cloud: {
        name: "Cloud and DevOps",
        description: "We deploy and operate your software on monitored, backed-up infrastructure, with reliable releases and ongoing support.",
      },
      modernization: {
        name: "Modernization and technical consulting",
        description: "An honest audit of the system you have, then step-by-step improvement instead of a risky rewrite.",
      },
    },
    alsoTitle: "We also do",
    catalog: {
      websites: { name: "Websites and landing pages", description: "Company websites and focused pages for a launch or campaign." },
      platforms: {
        name: "Web platforms and SaaS",
        description: "Web applications with accounts, data and business logic, including software you sell to your own customers.",
      },
      mobile: { name: "Mobile apps (iOS and Android)", description: "Apps for iPhone and Android phones." },
      apis: {
        name: "APIs and integrations",
        description: "APIs for your product and connections between the tools and services you already use.",
      },
      design: { name: "UI/UX design", description: "Interface and experience design for websites, platforms and apps." },
      email: { name: "Email marketing", description: "Email campaigns and the templates they are sent with." },
      hosting: {
        name: "Platform hosting, deployment and maintenance",
        description: "We take care of production hosting, infrastructure setup, updates, fixes and ongoing maintenance for new or existing platforms.",
      },
    },
  },
  products: {
    title: "Products built to solve real problems.",
    intro: "Explore the digital products developed and operated by Revosso.",
    learnMore: "Learn more",
    learnMoreAbout: "Learn more about {name}",
    explore: "Explore {name}",
    visit: "Visit {host}",
    demo: "Demo data shown",
    counter: {
      title: "From the dashboard to the counter.",
      body: "Revo POS is the part of Revofin your cashier uses. Search or scan, build the sale, take payment.",
      steps: [
        { title: "Scan", text: "Add items with a keyboard-type barcode scanner or the phone camera." },
        { title: "Take payment", text: "Cash, or a card confirmed on your own terminal. Stock updates with every sale." },
        { title: "Close the drawer", text: "Count the cash. Revo POS shows what the drawer should hold, and the difference." },
      ],
      link: "See Revo POS",
      posAlt: "The Revo POS register with demo data: a product catalog next to an open sale.",
      note: "Equipment shown as an example of a shop counter. Revosso makes the software, not the hardware.",
      credit: "Equipment photos by {till} and {scanner}, {license}, edited. The screen shows the Revo POS demo.",
    },
  },
  clientProjects: {
    title: "Client projects",
    intro: "Software platforms built for clients, distinct from the products Revosso builds and operates.",
    tag: "Client project",
  },
  servicesPage: {
    scopeTitle: "Ways we can work together",
    scopeIntro: "Choose the help your business needs now. The scope, responsibilities and ongoing support are agreed around your platform and operating requirements.",
    deliverablesLabel: "Typical deliverables",
    scopeNote: "The exact scope, ownership boundaries, hosting responsibilities, support coverage and response expectations are defined in the proposal before work begins.",
    families: [
      {
        anchors: ["custom", "apps", "integrations"],
        title: "Custom software development",
        description: "Build a new business application, web platform, SaaS product or mobile experience around the way your organization works.",
        deliverables: ["Requirements and project scope", "UX and technical architecture", "Implementation, testing and release", "Documentation and handover"],
      },
      {
        anchors: ["cloud"],
        title: "Hosting and platform operations",
        description: "Deploy and host a new or existing platform, and help manage the infrastructure and release process it depends on.",
        deliverables: ["Platform and infrastructure assessment", "Environment and deployment setup", "Release and configuration process", "Operational handover and agreed run responsibilities"],
      },
      {
        anchors: [],
        title: "Maintenance and ongoing support",
        description: "Keep an existing platform healthy through fixes, updates, technical improvements and support agreed for your needs.",
        deliverables: ["Initial platform assessment", "Prioritized maintenance backlog", "Bug fixes, updates and improvements", "Release notes and agreed support process"],
      },
      {
        anchors: ["architecture", "modernization"],
        title: "Architecture and modernization",
        description: "Understand the system you already have, address technical constraints and plan improvements without defaulting to a risky rewrite.",
        deliverables: ["Architecture and technical assessment", "Risk and dependency review", "Target architecture recommendations", "Phased modernization roadmap"],
      },
    ],
  },
  capabilities: {
    title: "Built for what comes next.",
    intro: "A system is more than its screens. Pick a concern to see which parts of the system take care of it.",
    concernsLabel: "Engineering concerns",
    diagramLabel: "Example of a system we design",
    securityLink: "How we approach security",
    tiers: {
      people: "Who uses it",
      entry: "Front door",
      services: "Services",
      data: "Data",
      operations: "Operations",
    },
    nodes: {
      web: "Web app",
      mobile: "Mobile app",
      partners: "Partner systems",
      gateway: "API",
      access: "Access control",
      accounts: "Accounts",
      orders: "Orders",
      payments: "Payments",
      notifications: "Notifications",
      queue: "Work queue",
      cache: "Cache",
      database: "Database",
      backups: "Backups",
      pipeline: "Automated delivery",
      monitoring: "Monitoring",
    },
    concerns: {
      architecture: {
        name: "Software architecture",
        description: "Each part has one clear job, so it can change or grow without breaking the others.",
      },
      apis: {
        name: "APIs and integrations",
        description: "Your apps and your partners use the same documented front door.",
      },
      security: {
        name: "Application security",
        description: "Every request is identified and checked before it reaches your data.",
      },
      reliability: {
        name: "Reliability",
        description: "Work is queued, data is backed up, and the team is alerted when something fails.",
      },
      performance: {
        name: "Performance",
        description: "Frequent answers stay close at hand, and slow work moves to the background.",
      },
      automation: {
        name: "Cloud and automation",
        description: "Every change is tested and deployed the same way, then watched in production.",
      },
    },
  },
  process: {
    title: "From the first idea to long-term operation.",
    intro: "You see working software early, and the same team stays after launch.",
    youGet: "You get",
    steps: [
      {
        title: "Understand",
        description: "We learn your goals, your constraints and the systems you already have.",
        deliverable: "A scoped plan",
      },
      {
        title: "Design",
        description: "We define the architecture, the experience and the technical direction before writing code.",
        deliverable: "A technical plan and a timeline",
      },
      {
        title: "Build",
        description: "We develop and test in short iterations, and show you each one.",
        deliverable: "Working software, early",
      },
      {
        title: "Operate",
        description: "We deploy, monitor, maintain and keep improving.",
        deliverable: "A long-term technical owner",
      },
    ],
  },
  why: {
    title: "A technology partner beyond delivery.",
    items: [
      {
        title: "We run products ourselves",
        description: "Five of them. We live with our own technical decisions long after launch.",
      },
      {
        title: "We start from the business problem",
        description: "We ask what should change for your customers and your team before we discuss technology.",
      },
      {
        title: "Architecture comes first",
        description: "The structure is decided before the code, so growth doesn’t have to mean a rewrite.",
      },
      {
        title: "We stay after launch",
        description: "Hosting, monitoring and fixes can stay with the people who built it.",
      },
      {
        title: "Another engineer can pick it up",
        description: "Readable code, and documentation from the start.",
      },
    ],
  },
  engagement: {
    title: "Where do you stand today?",
    intro: "Four common starting points, and how we work in each.",
    youGet: "You get",
    cta: "Talk about this",
    items: {
      build: {
        situation: "I have an idea for something new.",
        name: "Build a new solution",
        description: "We design it around how your business works and build it properly the first time.",
        deliverable: "An architecture plan, working software and documentation",
      },
      improve: {
        situation: "Our current system holds us back.",
        name: "Improve or modernize a platform",
        description: "We audit and stabilize it, then modernize it step by step.",
        deliverable: "An audit, a stable codebase and a modernization plan",
      },
      consult: {
        situation: "I need an experienced second opinion.",
        name: "Get technical consulting",
        description: "We review your architecture, help you choose a direction, or support your engineers.",
        deliverable: "Clear recommendations you can act on",
      },
      operate: {
        situation: "I need someone to keep it running.",
        name: "Ongoing engineering and operations",
        description: "We host, monitor, maintain and scale it while you run the business.",
        deliverable: "One team accountable for keeping it running",
      },
    },
  },
  principles: {
    eyebrow: "Principles",
    title: "How we build",
    items: [
      {
        title: "Design first",
        description: "We work out the system before writing code, so it doesn't need a rewrite later.",
      },
      { title: "Built to grow", description: "We plan for more users and more data from the start." },
      { title: "Security in the design", description: "Security is part of the architecture, not a checklist at the end." },
      { title: "Readable code", description: "Another engineer should be able to pick it up and move quickly." },
      { title: "Performance is a requirement", description: "We measure speed and fix regressions before they ship." },
      { title: "Plan for failure", description: "Monitoring, backups and recovery are set up before launch." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions",
    items: [
      {
        question: "How much does a project cost?",
        answer:
          "Pricing depends on scope, complexity and the level of ongoing support required. We discuss the expected work and costs with you before proposing next steps.",
      },
      {
        question: "How long does it take?",
        answer: "Focused builds typically take [range]. We give a realistic timeline after discovery.",
      },
      {
        question: "Can you take over our existing codebase?",
        answer: "Yes. We start with an audit, then stabilize and modernize it step by step instead of rewriting everything.",
      },
      {
        question: "Will we own the code?",
        answer: "[Confirm: you own the IP and source code of what we build for you.]",
      },
      {
        question: "Do you sign NDAs?",
        answer: "If your project requires an NDA, let us know before sharing confidential information so we can discuss the appropriate arrangements.",
      },
      {
        question: "Do you provide ongoing support?",
        answer: "Yes. After launch we can host, monitor and maintain the software for you.",
      },
      {
        question: "Can you work with our in-house team?",
        answer: "Yes. We can lead the work, support your engineers, or hand over to them.",
      },
      {
        question: "What happens on the free call?",
        answer: "We listen, ask questions, and tell you honestly whether we can help and how. There is no obligation.",
      },
    ],
  },
  finalCta: {
    title: "Have an idea? Let’s make it real.",
    body: "Let’s discuss your next product, platform or software challenge.",
    primaryCta: "Book a free 30-min call",
    callIntro: "Prefer to talk?",
    formIntro: "Tell us about your project",
    emailIntro: "Or write to",
  },
  contactForm: {
    name: "Name",
    email: "Work email",
    need: "I need help with",
    needPlaceholder: "Select an option",
    needOptions: {
      newBuild: "New build",
      fixExisting: "Take over, fix or maintain an existing platform",
      hostingOps: "Hosting and operations",
      notSure: "Not sure yet",
    },
    message: "Message",
    messagePlaceholder: "A few lines about your project, timeline and current setup.",
    honeypot: "Leave this field empty",
    submit: "Start a conversation",
    sending: "Sending…",
    successTitle: "Message sent",
    success: "Thanks, we got your message. We will reply by email.",
    sendAnother: "Send another message",
    error: "Something went wrong. Please try again, or email us at {email}.",
    rateLimited: "Too many attempts. Please wait a few minutes and try again.",
    validation: {
      name: "Please enter your name (at least 2 characters).",
      email: "Please enter a valid email address.",
      need: "Please choose what you need help with.",
      message: "Please write at least 10 characters.",
      messageMax: "Please keep your message under 2,000 characters.",
    },
  },
  footer: {
    tagline: "A technology company that builds custom software, deploys and hosts platforms, and provides ongoing maintenance and support. We also operate our own products.",
    productsTitle: "Products",
    servicesTitle: "Services",
    companyTitle: "Company",
    legalTitle: "Legal",
    links: {
      about: "About",
      products: "Products",
      clientProjects: "Client projects",
      howWeWork: "How we work",
      faq: "FAQ",
      careers: "Careers",
      contact: "Contact",
      privacy: "Privacy",
      terms: "Terms",
      security: "Security",
      cookies: "Cookies",
    },
    followUs: "Follow us",
    social: {
      facebook: "Revosso on Facebook",
      instagram: "Revosso on Instagram",
      tiktok: "Revosso on TikTok",
    },
    hiring: "We're hiring.",
    hiringLink: "See open roles",
    copyright: "All rights reserved.",
  },
  productPage: {
    breadcrumb: "Products",
    status: "Live",
    visitLive: "Visit live",
    overview: "Overview",
    whatItDoes: "What it does",
    whoFor: "Who it's for",
    subProducts: "Three products",
    builtByTitle: "Built and operated by Revosso",
    builtByBody:
      "Revosso designs, builds, hosts and maintains {name}. It runs on the same process we use for client projects.",
    ctaTitle: "Want something like this for your business?",
    ctaButton: "Talk to us",
    otherProducts: "Other products",
  },
  productsPage: {
    eyebrow: "Products",
    title: "Products we build and run",
    intro: "Five live products, built and operated by the Revosso team.",
    howTitle: "How we build and run them",
    howBody:
      "The same team designs, builds, hosts and maintains every product. What we learn running them goes into the work we do for clients.",
    seo: {
      title: "Products",
      description: "Revofin, RevoMaket, Rechajem, Revokonek and Relasyonm: live products built and operated by Revosso.",
    },
  },
  aboutPage: {
    eyebrow: "About",
    title: "We build, deploy and support software for businesses — and operate our own products.",
    intro:
      "Revosso helps businesses build custom software, deploy and host existing platforms, and maintain the systems they rely on. We also develop and operate our own digital products.",
    storyTitle: "Two sides of one company",
    story: [
      "For clients, we design and build websites, web platforms, mobile apps and integrations, and we can host and maintain them after launch.",
      "We also run five products of our own: Revofin, RevoMaket, Rechajem, Revokonek and Relasyonm. We are responsible for them every day, from the first design to the servers they run on.",
    ],
    sidesTitle: "How the two sides feed each other",
    sides: [
      {
        title: "Our products keep us honest",
        body: "Running live software means dealing with real users, outages and support requests. That experience goes into every client project.",
      },
      {
        title: "Client work keeps us broad",
        body: "Client projects take us into industries and problems our own products don't cover, and what we learn comes back to our products.",
      },
    ],
    identity: {
      eyebrow: "Purpose and direction",
      title: "Why Revosso exists — and where we are going",
      missionLabel: "Our mission",
      mission: "Help businesses turn meaningful needs into dependable digital solutions — by building the software they need and taking care of it as it evolves.",
      visionLabel: "Our vision",
      vision: "Become a trusted technology partner for organizations that want to use software with confidence: from the first idea to the systems they rely on every day.",
      commitmentsTitle: "What guides our work",
      commitments: [
        { title: "Understand before building", body: "Start with the people, business goals and real problem — not with a technology trend." },
        { title: "Take responsibility beyond launch", body: "Treat deployment, maintenance, support and continuous improvement as part of the software lifecycle." },
        { title: "Make the work clear", body: "Explain trade-offs, scope, progress and risks so clients can make informed decisions." },
        { title: "Build for the long term", body: "Favor secure, maintainable and dependable solutions that can evolve with the organization." },
      ],
    },
    factsTitle: "Company facts",
    servicesTitle: "What we build",
    careersTitle: "Work with us",
    careersBody: "We are hiring. See the roles that are open right now.",
    careersLink: "See open roles",
    contactTitle: "Start a project",
    contactBody: "Tell us what you are working on, or book a free 30-minute call.",
    contactLink: "Contact us",
    seo: {
      title: "About",
      description:
        "Revosso is a technology company. We build for clients and run our own products.",
    },
  },
  engineeringSection: {
    eyebrow: "Our engineering foundation",
    title: "Sound engineering behind every solution",
    intro: "Our work is informed by computer science foundations and professional software engineering practice. We look beyond the interface to understand the systems, decisions and operational realities that make software dependable.",
    items: [
      { title: "Computer science foundations", body: "A grounding in the principles behind software: data, algorithms, computation and the structures used to solve complex problems." },
      { title: "Software engineering practice", body: "A disciplined approach to requirements, design, implementation, testing, security and maintainability across the software lifecycle." },
      { title: "System architecture", body: "The ability to reason about how components, services, data, integrations and infrastructure work together as one system." },
      { title: "Production-minded delivery", body: "We consider deployment, observability, reliability, performance and ongoing evolution—not only whether a feature works on a developer's machine." }
    ]
  },
  careers: {
    seo: {
      title: "Careers",
      description: "Open roles at Revosso, a technology company. Remote, full-time or part-time.",
    },
    eyebrow: "Careers",
    title: "Build software with Revosso",
    intro: "Join the team that builds software for clients and runs Revofin, RevoMaket, Rechajem, Revokonek and Relasyonm.",
    seeRoles: "See open roles",
    why: {
      title: "Why Revosso",
      items: [
        {
          title: "Work on digital products",
          description: "Help build and grow Revofin, RevoMaket, Revokonek, Rechajem, Relasyonm and custom software for clients.",
        },
        {
          title: "Contribute to real technology projects",
          description: "Take part in product, platform and infrastructure work, from marketing to engineering.",
        },
        {
          title: "Work with a growing company",
          description: "Join a team building digital products and services, and help shape how Revosso shows up in the market.",
        },
        {
          title: "Develop your skills",
          description: "Learn by shipping work that matters: strategy, content, campaigns and the systems behind them.",
        },
      ],
    },
    roles: {
      title: "Open roles",
      openRole: "Open role",
      empty: "There are no open roles right now. You can still write to us at {email}. We read every application.",
    },
    general: {
      title: "Don't see your role?",
      body: "Write to us at {email} and tell us how you could help. We read every application.",
    },
    labels: {
      department: "Department",
      location: "Location",
      employmentType: "Contract type",
      workMode: "Work mode",
      posted: "Published",
    },
    values: {
      department: {
        sales: "Sales",
        marketing: "Marketing",
      },
      location: {
        remote: "Remote",
      },
      employmentType: {
        "full-time-or-part-time": "Full-time or part-time",
      },
      workMode: {
        remote: "Remote",
      },
    },
    details: {
      back: "Careers",
      overview: "Overview",
      responsibilities: "Responsibilities",
      requirements: "What we look for",
      niceToHave: "Nice to have",
      howToApply: "How to apply",
      summary: "Role summary",
      apply: "Apply by email",
      emailLabel: "Or write to",
    },
    application: {
      subject: "Application: {title}",
      body: "Hello Revosso team,\n\nI would like to apply for the {title} role.\n\nName:\nLink to my profile or CV:\nWhy this role:\n\nThank you,",
    },
    notFound: {
      title: "Role not found",
      message: "This role is no longer open, or the link is incorrect.",
      back: "See open roles",
    },
  },
}
