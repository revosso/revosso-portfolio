/** French: landing page marketing copy */

import type { LandingLocaleMessages } from "./types"

export const landingFr = {
  a11y: {
    skipToContent: "Aller au contenu",
    home: "Accueil Revosso",
    primaryNav: "Principale",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    menuTitle: "Menu",
    language: "Langue",
    changeLanguage: "Changer de langue",
    opensInNewTab: "(s’ouvre dans un nouvel onglet)",
    toggleTheme: "Changer de thème",
  },
  nav: {
    services: "Services",
    products: "Produits",
    about: "À propos",
    careers: "Carrières",
    contact: "Contact",
    cta: "Démarrer un projet",
  },
  megaMenu: {
    productsLabel: "Menu des produits",
    servicesLabel: "Menu des services",
    allServices: "Voir tous les services",
    exploreAll: "Voir tous les produits",
    categories: {
      business: "Gestion et finance",
      commerce: "Commerce",
      payments: "Paiements et mobile",
      communication: "Communication",
      community: "Rencontres et communauté",
    },
    visitLive: "Voir le site",
    subProductsLabel: "Produits {name}",
  },
  hero: {
    titleBuild: "Des logiciels pour votre entreprise.",
    titleRun: "Conçus, déployés et maintenus.",
    subtitle: "Revosso est une entreprise technologique qui conçoit des logiciels sur mesure, déploie et héberge des plateformes existantes, puis en assure la maintenance. Nous développons et exploitons également nos propres produits numériques.",
    primaryCta: "Démarrer un projet",
    secondaryCta: "Découvrir nos services",
    showcaseLabel: "Deux produits construits et exploités par Revosso : le tableau de bord de Revofin sur un ordinateur portable et l’application Rechajem sur un téléphone.",
  },
  about: { factsLabel: "Informations sur l’entreprise", facts: { founded: "Création", team: "Équipe" } },
  positioning: {
    title: "Une entreprise technologique pour vos logiciels et ses propres produits.",
    clientsTitle: "Des services logiciels pour votre entreprise",
    clientsBody: "Nous créons des logiciels sur mesure, déployons et hébergeons les plateformes que vous possédez déjà, puis assurons leur maintenance et leur amélioration. Vous pouvez partir d’une idée ou nous confier une plateforme existante.",
    clientsItems: ["Développement sur mesure", "Déploiement et hébergement", "Maintenance et support", "API et intégrations", "Architecture et conseil"],
    clientsLink: "Découvrir nos services",
    clientsWorkLink: "Voir les projets clients",
    productsTitle: "Nos propres produits",
    productsBody: "Nous développons, hébergeons et exploitons aussi nos propres produits numériques, utilisés par de vrais clients et répondant à des besoins concrets.",
    productsLink: "Découvrir nos produits",
    bridge: "Les services aux clients et nos propres produits sont deux activités complémentaires de Revosso. La même équipe d’ingénierie les construit et les exploite ; l’expérience acquise sur nos produits renforce le travail réalisé pour nos clients.",
  },
  services: {
    title: "Construire, déployer et faire fonctionner vos logiciels.",
    intro: "Du développement sur mesure au déploiement, à l’hébergement et à la maintenance d’une plateforme que vous utilisez déjà.",
    features: {
      custom: {
        name: "Développement de logiciels sur mesure",
        description: "Des applications conçues autour de votre façon de travailler, pour que vos équipes n’aient plus à contourner leurs outils.",
      },
      apps: {
        name: "Applications web et mobiles",
        description: "Un même produit, à l’aise au bureau comme dans la main : sur le web, iOS et Android.",
      },
      architecture: {
        name: "Architecture logicielle",
        description: "Une structure qui permet d’ajouter des fonctions, des utilisateurs et des équipes sans repartir de zéro.",
      },
      integrations: {
        name: "Développement d’API et intégrations",
        description: "Vos systèmes échangent leurs données tout seuls, sans recopie d’un écran à l’autre.",
      },
      cloud: {
        name: "Cloud et DevOps",
        description: "Nous déployons et exploitons vos logiciels sur une infrastructure supervisée et sauvegardée, avec des mises en production fiables et un support continu.",
      },
      modernization: {
        name: "Modernisation et conseil technique",
        description: "Un audit honnête de votre système, puis des améliorations par étapes plutôt qu’une réécriture risquée.",
      },
    },
    alsoTitle: "Nous faisons aussi",
    catalog: {
      websites: {
        name: "Sites web et landing pages",
        description: "Sites d’entreprise et pages dédiées à un lancement ou une campagne.",
      },
      platforms: {
        name: "Plateformes web et SaaS",
        description: "Applications web avec comptes, données et logique métier, y compris des logiciels que vous vendez à vos clients.",
      },
      mobile: { name: "Applications mobiles (iOS et Android)", description: "Applications pour iPhone et téléphones Android." },
      apis: {
        name: "API et intégrations",
        description: "Des API pour votre produit et des connexions entre les outils et services que vous utilisez déjà.",
      },
      design: { name: "Design UI/UX", description: "Conception d’interfaces et d’expériences pour sites, plateformes et applications." },
      email: { name: "E-mail marketing", description: "Campagnes e-mail et modèles utilisés pour les envoyer." },
      hosting: {
        name: "Hébergement, déploiement et maintenance de plateformes",
        description: "Nous prenons en charge l’hébergement en production, l’infrastructure, les mises à jour, les corrections et la maintenance continue de plateformes nouvelles ou existantes.",
      },
    },
  },
  products: {
    title: "Des produits conçus pour régler de vrais problèmes.",
    intro: "Découvrez les produits numériques développés et exploités par Revosso.",
    learnMore: "En savoir plus",
    learnMoreAbout: "En savoir plus sur {name}",
    explore: "Découvrir {name}",
    visit: "Visiter {host}",
    demo: "Données de démonstration",
    counter: {
      title: "Du tableau de bord au comptoir.",
      body: "Revo POS est la partie de Revofin que votre caissier utilise. Cherchez ou scannez, composez la vente, encaissez.",
      steps: [
        { title: "Scannez", text: "Ajoutez les articles avec un lecteur de codes-barres de type clavier ou l’appareil photo du téléphone." },
        { title: "Encaissez", text: "En espèces, ou par carte confirmée sur votre propre terminal. Le stock est mis à jour à chaque vente." },
        { title: "Fermez la caisse", text: "Comptez les espèces. Revo POS indique ce que le tiroir doit contenir, et l’écart." },
      ],
      link: "Découvrir Revo POS",
      posAlt: "La caisse Revo POS avec des données de démonstration : un catalogue de produits à côté d’une vente en cours.",
      note: "Matériel montré comme exemple de comptoir de magasin. Revosso conçoit le logiciel, pas le matériel.",
      credit: "Photos du matériel : {till} et {scanner}, {license}, modifiées. L’écran affiche la démo de Revo POS.",
    },
  },
  clientProjects: {
    title: "Projets clients",
    intro: "Des plateformes réalisées pour des clients, distinctes des produits que Revosso développe et exploite.",
    tag: "Projet client",
  },
  servicesPage: {
    scopeTitle: "Des façons concrètes de collaborer",
    scopeIntro: "Choisissez l’accompagnement dont votre entreprise a besoin maintenant. Le périmètre, les responsabilités et le support continu sont définis selon votre plateforme et vos besoins opérationnels.",
    deliverablesLabel: "Livrables habituels",
    scopeNote: "Le périmètre exact, les responsabilités de chacun, l’hébergement, la couverture du support et les délais de réponse attendus sont précisés dans la proposition avant le début des travaux.",
    families: [
      {
        anchors: ["custom", "apps", "integrations"],
        title: "Développement logiciel sur mesure",
        description: "Créer une application métier, une plateforme web, un produit SaaS ou une expérience mobile adaptée au fonctionnement de votre organisation.",
        deliverables: ["Recueil des besoins et définition du périmètre", "Conception UX et architecture technique", "Développement, tests et mise en production", "Documentation et transfert"],
      },
      {
        anchors: ["cloud"],
        title: "Hébergement et exploitation de plateformes",
        description: "Déployer et héberger une plateforme nouvelle ou existante, et accompagner la gestion de son infrastructure et de ses mises en production.",
        deliverables: ["Évaluation de la plateforme et de l’infrastructure", "Configuration des environnements et du déploiement", "Processus de publication et de configuration", "Transfert opérationnel et responsabilités convenues"],
      },
      {
        anchors: [],
        title: "Maintenance et support continu",
        description: "Faire évoluer une plateforme existante grâce aux corrections, mises à jour, améliorations techniques et au support convenu selon vos besoins.",
        deliverables: ["Évaluation initiale de la plateforme", "Carnet de maintenance priorisé", "Corrections, mises à jour et améliorations", "Notes de version et processus de support convenu"],
      },
      {
        anchors: ["architecture", "modernization"],
        title: "Architecture et modernisation",
        description: "Comprendre le système existant, traiter ses contraintes techniques et planifier son évolution sans imposer une réécriture risquée.",
        deliverables: ["Évaluation de l’architecture et de l’état technique", "Analyse des risques et dépendances", "Recommandations d’architecture cible", "Feuille de route de modernisation par étapes"],
      },
    ],
  },
  capabilities: {
    title: "Conçu pour la suite.",
    intro: "Un système ne se résume pas à ses écrans. Choisissez un enjeu pour voir quelles parties du système s’en occupent.",
    concernsLabel: "Enjeux techniques",
    diagramLabel: "Exemple de système que nous concevons",
    securityLink: "Notre approche de la sécurité",
    tiers: {
      people: "Utilisateurs",
      entry: "Porte d’entrée",
      services: "Services",
      data: "Données",
      operations: "Exploitation",
    },
    nodes: {
      web: "Application web",
      mobile: "Application mobile",
      partners: "Systèmes partenaires",
      gateway: "API",
      access: "Contrôle d’accès",
      accounts: "Comptes",
      orders: "Commandes",
      payments: "Paiements",
      notifications: "Notifications",
      queue: "File de tâches",
      cache: "Cache",
      database: "Base de données",
      backups: "Sauvegardes",
      pipeline: "Livraison automatisée",
      monitoring: "Supervision",
    },
    concerns: {
      architecture: {
        name: "Architecture logicielle",
        description: "Chaque partie a un rôle précis : elle peut changer ou grandir sans casser les autres.",
      },
      apis: {
        name: "API et intégrations",
        description: "Vos applications et vos partenaires passent par la même porte d’entrée documentée.",
      },
      security: {
        name: "Sécurité applicative",
        description: "Chaque requête est identifiée et vérifiée avant d’atteindre vos données.",
      },
      reliability: {
        name: "Fiabilité",
        description: "Les tâches sont mises en file, les données sauvegardées et l’équipe alertée en cas de panne.",
      },
      performance: {
        name: "Performance",
        description: "Les réponses fréquentes restent à portée de main et les traitements lents passent en arrière-plan.",
      },
      automation: {
        name: "Cloud et automatisation",
        description: "Chaque changement est testé et déployé de la même façon, puis suivi en production.",
      },
    },
  },
  process: {
    title: "De la première idée à l’exploitation dans la durée.",
    intro: "Vous voyez un logiciel qui fonctionne très tôt, et la même équipe reste après le lancement.",
    youGet: "Vous obtenez",
    steps: [
      {
        title: "Comprendre",
        description: "Nous étudions vos objectifs, vos contraintes et les systèmes que vous avez déjà.",
        deliverable: "Un plan cadré",
      },
      {
        title: "Concevoir",
        description: "Nous définissons l’architecture, l’expérience et la direction technique avant d’écrire le code.",
        deliverable: "Un plan technique et un calendrier",
      },
      {
        title: "Construire",
        description: "Nous développons et testons par courtes itérations, et nous vous montrons chacune d’elles.",
        deliverable: "Un logiciel qui fonctionne, tôt",
      },
      {
        title: "Exploiter",
        description: "Nous déployons, surveillons, maintenons et continuons d’améliorer.",
        deliverable: "Un responsable technique sur la durée",
      },
    ],
  },
  why: {
    title: "Un partenaire technologique au\u2060-\u2060delà de la livraison.",
    items: [
      {
        title: "Nous exploitons nos propres produits",
        description: "Il y en a cinq. Nous vivons avec nos choix techniques bien après le lancement.",
      },
      {
        title: "Nous partons du problème métier",
        description: "Nous demandons ce qui doit changer pour vos clients et votre équipe avant de parler technologie.",
      },
      {
        title: "L’architecture d’abord",
        description: "La structure est décidée avant le code, pour que la croissance n’impose pas une réécriture.",
      },
      {
        title: "Nous restons après le lancement",
        description: "L’hébergement, la supervision et les corrections peuvent rester entre les mains de ceux qui l’ont construit.",
      },
      {
        title: "Un autre ingénieur peut reprendre",
        description: "Un code lisible, et une documentation dès le départ.",
      },
    ],
  },
  engagement: {
    title: "Où en êtes\u2060-\u2060vous aujourd’hui\u00a0?",
    intro: "Quatre points de départ courants, et notre façon de travailler dans chacun.",
    youGet: "Vous obtenez",
    cta: "En parler",
    items: {
      build: {
        situation: "J’ai une idée à concrétiser.",
        name: "Construire une nouvelle solution",
        description: "Nous la concevons autour de votre activité et la construisons correctement dès la première fois.",
        deliverable: "Un plan d’architecture, un logiciel qui fonctionne et sa documentation",
      },
      improve: {
        situation: "Notre système actuel nous freine.",
        name: "Améliorer ou moderniser une plateforme",
        description: "Nous l’auditons et la stabilisons, puis nous la modernisons par étapes.",
        deliverable: "Un audit, un code stabilisé et un plan de modernisation",
      },
      consult: {
        situation: "J’ai besoin d’un deuxième avis expérimenté.",
        name: "Obtenir un conseil technique",
        description: "Nous examinons votre architecture, vous aidons à choisir une direction ou épaulons vos ingénieurs.",
        deliverable: "Des recommandations claires et applicables",
      },
      operate: {
        situation: "J’ai besoin que quelqu’un le fasse tourner.",
        name: "Ingénierie et exploitation continues",
        description: "Nous l’hébergeons, le surveillons, le maintenons et le faisons grandir pendant que vous gérez l’entreprise.",
        deliverable: "Une seule équipe responsable de son bon fonctionnement",
      },
    },
  },
  principles: {
    eyebrow: "Principes",
    title: "Notre façon de construire",
    items: [
      {
        title: "La conception d’abord",
        description: "Nous pensons le système avant d’écrire le code, pour éviter une réécriture plus tard.",
      },
      { title: "Prévu pour grandir", description: "Nous anticipons plus d’utilisateurs et plus de données dès le départ." },
      {
        title: "La sécurité dans la conception",
        description: "La sécurité fait partie de l’architecture, pas d’une liste de contrôle finale.",
      },
      { title: "Un code lisible", description: "Un autre ingénieur doit pouvoir le reprendre et avancer vite." },
      {
        title: "La performance comme exigence",
        description: "Nous mesurons la vitesse et corrigeons les régressions avant la mise en ligne.",
      },
      {
        title: "Prévoir les pannes",
        description: "Supervision, sauvegardes et reprise sont en place avant le lancement.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions",
    items: [
      {
        question: "Combien coûte un projet ?",
        answer:
          "Le prix dépend du périmètre, de la complexité et du niveau d’accompagnement continu nécessaire. Nous discutons du travail attendu et des coûts avant de vous proposer les prochaines étapes.",
      },
      {
        question: "Combien de temps cela prend-il ?",
        answer: "Un projet ciblé prend généralement [durée]. Nous donnons un calendrier réaliste après la découverte.",
      },
      {
        question: "Pouvez-vous reprendre notre code existant ?",
        answer: "Oui. Nous commençons par un audit, puis nous stabilisons et modernisons étape par étape au lieu de tout réécrire.",
      },
      {
        question: "Serons-nous propriétaires du code ?",
        answer: "[À confirmer : vous êtes propriétaire de la PI et du code source de ce que nous construisons pour vous.]",
      },
      {
        question: "Signez-vous des accords de confidentialité ?",
        answer: "Si votre projet nécessite un accord de confidentialité, dites-le-nous avant de partager des informations sensibles afin que nous puissions convenir des modalités appropriées.",
      },
      {
        question: "Assurez-vous un suivi après le lancement ?",
        answer: "Oui. Après le lancement, nous pouvons héberger, surveiller et maintenir le logiciel pour vous.",
      },
      {
        question: "Pouvez-vous travailler avec notre équipe interne ?",
        answer: "Oui. Nous pouvons piloter le travail, épauler vos ingénieurs ou leur passer le relais.",
      },
      {
        question: "Que se passe-t-il pendant l’appel gratuit ?",
        answer: "Nous écoutons, posons des questions et vous disons honnêtement si nous pouvons vous aider, et comment. Sans engagement.",
      },
    ],
  },
  finalCta: {
    title: "Une idée\u00a0? Donnons-lui vie.",
    body: "Parlons de votre prochain produit, de votre plateforme ou de votre défi logiciel.",
    primaryCta: "Réserver un appel gratuit de 30\u00a0min",
    callIntro: "Vous préférez en parler\u00a0?",
    formIntro: "Parlez-nous de votre projet",
    emailIntro: "Ou écrivez à",
  },
  contactForm: {
    name: "Nom",
    email: "E-mail professionnel",
    need: "J’ai besoin d’aide pour",
    needPlaceholder: "Choisissez une option",
    needOptions: {
      newBuild: "Un nouveau projet",
      fixExisting: "Reprise, correction ou maintenance d’une plateforme existante",
      hostingOps: "Hébergement et exploitation",
      notSure: "Je ne sais pas encore",
    },
    message: "Message",
    messagePlaceholder: "Quelques lignes sur votre projet, vos délais et votre configuration actuelle.",
    honeypot: "Laissez ce champ vide",
    submit: "Démarrer la conversation",
    sending: "Envoi…",
    successTitle: "Message envoyé",
    success: "Merci, nous avons bien reçu votre message. Nous vous répondrons par e-mail.",
    sendAnother: "Envoyer un autre message",
    error: "Une erreur s’est produite. Réessayez, ou écrivez-nous à {email}.",
    rateLimited: "Trop de tentatives. Patientez quelques minutes avant de réessayer.",
    validation: {
      name: "Indiquez votre nom (au moins 2 caractères).",
      email: "Indiquez une adresse e-mail valide.",
      need: "Choisissez le type d’aide dont vous avez besoin.",
      message: "Écrivez au moins 10 caractères.",
      messageMax: "Votre message doit faire moins de 2 000 caractères.",
    },
  },
  footer: {
    tagline: "Une entreprise technologique qui développe des logiciels sur mesure, déploie et héberge des plateformes, et assure leur maintenance et leur support. Nous exploitons aussi nos propres produits.",
    productsTitle: "Produits",
    servicesTitle: "Services",
    companyTitle: "Entreprise",
    legalTitle: "Mentions légales",
    links: {
      about: "À propos",
      products: "Produits",
      clientProjects: "Projets clients",
      howWeWork: "Notre méthode",
      faq: "FAQ",
      careers: "Carrières",
      contact: "Contact",
      privacy: "Confidentialité",
      terms: "Conditions",
      security: "Sécurité",
      cookies: "Cookies",
    },
    followUs: "Suivez-nous",
    social: {
      facebook: "Revosso sur Facebook",
      instagram: "Revosso sur Instagram",
      tiktok: "Revosso sur TikTok",
    },
    hiring: "Nous recrutons.",
    hiringLink: "Voir les postes ouverts",
    copyright: "Tous droits réservés.",
  },
  productPage: {
    breadcrumb: "Produits",
    status: "En ligne",
    visitLive: "Voir le site",
    overview: "Présentation",
    whatItDoes: "Ce qu’il fait",
    whoFor: "Pour qui",
    subProducts: "Trois produits",
    builtByTitle: "Construit et exploité par Revosso",
    builtByBody:
      "Revosso conçoit, construit, héberge et maintient {name}, avec la même méthode que pour les projets de nos clients.",
    ctaTitle: "Vous voulez quelque chose de semblable pour votre entreprise ?",
    ctaButton: "Parlons-en",
    otherProducts: "Autres produits",
  },
  productsPage: {
    eyebrow: "Produits",
    title: "Les produits que nous construisons et exploitons",
    intro: "Cinq produits en ligne, construits et exploités par l’équipe Revosso.",
    howTitle: "Comment nous les construisons et les exploitons",
    howBody:
      "La même équipe conçoit, construit, héberge et maintient chaque produit. Ce que nous apprenons en les exploitant nourrit le travail que nous faisons pour nos clients.",
    seo: {
      title: "Produits",
      description: "Revofin, RevoMaket, Rechajem, Revokonek et Relasyonm : des produits en ligne construits et exploités par Revosso.",
    },
  },
  aboutPage: {
    eyebrow: "À propos",
    title: "Nous développons, déployons et maintenons des logiciels pour les entreprises — et exploitons nos propres produits.",
    intro:
      "Revosso aide les entreprises à créer des logiciels sur mesure, à déployer et héberger des plateformes existantes, puis à maintenir les systèmes dont elles dépendent. Nous développons et exploitons également nos propres produits numériques.",
    storyTitle: "Deux facettes d’une même entreprise",
    story: [
      "Pour nos clients, nous concevons et construisons des sites web, des plateformes web, des applications mobiles et des intégrations, et nous pouvons les héberger et les maintenir après le lancement.",
      "Nous exploitons aussi cinq produits à nous : Revofin, RevoMaket, Rechajem, Revokonek et Relasyonm. Nous en sommes responsables chaque jour, de la première maquette aux serveurs qui les font tourner.",
    ],
    sidesTitle: "Comment les deux facettes se nourrissent",
    sides: [
      {
        title: "Nos produits nous gardent honnêtes",
        body: "Exploiter un logiciel en ligne, c’est gérer de vrais utilisateurs, des pannes et des demandes de support. Cette expérience nourrit chaque projet client.",
      },
      {
        title: "Le travail client nous ouvre",
        body: "Les projets clients nous emmènent vers des secteurs et des problèmes que nos produits ne couvrent pas, et ce que nous apprenons revient à nos produits.",
      },
    ],
    identity: {
      eyebrow: "Raison d’être et ambition",
      title: "Pourquoi Revosso existe et où nous voulons aller",
      missionLabel: "Notre mission",
      mission: "Aider les entreprises à transformer leurs besoins concrets en solutions numériques fiables : concevoir les logiciels dont elles ont besoin et les accompagner dans leur évolution.",
      visionLabel: "Notre vision",
      vision: "Devenir un partenaire technologique de confiance pour les organisations qui veulent s’appuyer sereinement sur les logiciels, de la première idée aux systèmes essentiels à leur activité.",
      commitmentsTitle: "Ce qui guide notre travail",
      commitments: [
        { title: "Comprendre avant de construire", body: "Partir des personnes, des objectifs de l’entreprise et du problème réel, pas d’une tendance technologique." },
        { title: "Assumer la responsabilité après le lancement", body: "Considérer le déploiement, la maintenance, le support et l’amélioration continue comme des étapes du cycle de vie logiciel." },
        { title: "Rendre le travail transparent", body: "Expliquer les choix, le périmètre, l’avancement et les risques pour permettre des décisions éclairées." },
        { title: "Construire pour durer", body: "Privilégier des solutions sécurisées, maintenables et fiables, capables d’évoluer avec l’organisation." },
      ],
    },
    factsTitle: "L’entreprise en bref",
    servicesTitle: "Ce que nous construisons",
    careersTitle: "Travailler avec nous",
    careersBody: "Nous recrutons. Découvrez les postes ouverts en ce moment.",
    careersLink: "Voir les postes ouverts",
    contactTitle: "Lancer un projet",
    contactBody: "Dites-nous sur quoi vous travaillez, ou réservez un appel gratuit de 30 minutes.",
    contactLink: "Nous contacter",
    seo: {
      title: "À propos",
      description:
        "Revosso est une entreprise technologique. Nous construisons pour nos clients et exploitons nos propres produits.",
    },
  },
  engineeringSection: {
    eyebrow: "Notre fondation en ingénierie",
    title: "Une ingénierie rigoureuse derrière chaque solution",
    intro: "Notre travail s’appuie sur les fondements des sciences informatiques et les pratiques professionnelles de l’ingénierie logicielle. Nous regardons au-delà de l’interface pour comprendre les systèmes, les décisions et les réalités opérationnelles qui rendent un logiciel fiable.",
    items: [
      { title: "Fondements des sciences informatiques", body: "Une maîtrise des principes qui sous-tendent les logiciels : données, algorithmes, calcul et structures permettant de résoudre des problèmes complexes." },
      { title: "Pratiques d’ingénierie logicielle", body: "Une démarche rigoureuse couvrant les besoins, la conception, le développement, les tests, la sécurité et la maintenabilité sur tout le cycle de vie logiciel." },
      { title: "Architecture des systèmes", body: "La capacité de raisonner sur la façon dont les composants, services, données, intégrations et infrastructures fonctionnent ensemble." },
      { title: "Livraison pensée pour la production", body: "Nous considérons le déploiement, l’observabilité, la fiabilité, la performance et l’évolution continue — pas seulement le fonctionnement d’une fonctionnalité sur le poste d’un développeur." }
    ]
  },
  careers: {
    seo: {
      title: "Carrières",
      description: "Postes ouverts chez Revosso, entreprise technologique. À distance, temps plein ou partiel.",
    },
    eyebrow: "Carrières",
    title: "Construisez des logiciels avec Revosso",
    intro: "Rejoignez l’équipe qui construit des logiciels pour ses clients et exploite Revofin, RevoMaket, Rechajem, Revokonek et Relasyonm.",
    seeRoles: "Voir les postes ouverts",
    why: {
      title: "Pourquoi Revosso",
      items: [
        {
          title: "Travailler sur des produits numériques",
          description: "Aidez à construire et faire grandir Revofin, RevoMaket, Revokonek, Rechajem, Relasyonm et des logiciels sur mesure pour nos clients.",
        },
        {
          title: "Contribuer à de vrais projets technologiques",
          description: "Participez au travail sur les produits, les plateformes et l’infrastructure, du marketing à l’ingénierie.",
        },
        {
          title: "Rejoindre une entreprise en croissance",
          description: "Rejoignez une équipe qui construit des produits et services numériques, et aidez à façonner l’image de Revosso sur le marché.",
        },
        {
          title: "Développer vos compétences",
          description: "Apprenez en livrant un travail qui compte : stratégie, contenu, campagnes et les systèmes qui les soutiennent.",
        },
      ],
    },
    roles: {
      title: "Postes ouverts",
      openRole: "Voir le poste",
      empty: "Aucun poste n’est ouvert pour le moment. Vous pouvez quand même nous écrire à {email}. Nous lisons chaque candidature.",
    },
    general: {
      title: "Vous ne trouvez pas votre poste ?",
      body: "Écrivez-nous à {email} et dites-nous comment vous pourriez aider. Nous lisons chaque candidature.",
    },
    labels: {
      department: "Département",
      location: "Lieu",
      employmentType: "Type de contrat",
      workMode: "Mode de travail",
      posted: "Publié le",
    },
    values: {
      department: {
        sales: "Ventes",
        marketing: "Marketing",
      },
      location: {
        remote: "À distance",
      },
      employmentType: {
        "full-time-or-part-time": "Temps plein ou temps partiel",
      },
      workMode: {
        remote: "À distance",
      },
    },
    details: {
      back: "Carrières",
      overview: "Présentation",
      responsibilities: "Responsabilités",
      requirements: "Ce que nous recherchons",
      niceToHave: "Atouts",
      howToApply: "Comment postuler",
      summary: "Résumé du poste",
      apply: "Postuler par e-mail",
      emailLabel: "Ou écrivez à",
    },
    application: {
      subject: "Candidature : {title}",
      body: "Bonjour l’équipe Revosso,\n\nJe souhaite postuler au poste de {title}.\n\nNom :\nLien vers mon profil ou mon CV :\nPourquoi ce poste :\n\nMerci,",
    },
    notFound: {
      title: "Poste introuvable",
      message: "Ce poste n’est plus ouvert, ou le lien est incorrect.",
      back: "Voir les postes ouverts",
    },
  },
} satisfies LandingLocaleMessages
