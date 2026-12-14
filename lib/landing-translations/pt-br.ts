/** Brazilian Portuguese: landing page marketing copy */

import type { LandingLocaleMessages } from "./types"

export const landingPtBR = {
  a11y: {
    skipToContent: "Pular para o conteúdo",
    home: "Página inicial da Revosso",
    primaryNav: "Principal",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    menuTitle: "Menu",
    language: "Idioma",
    changeLanguage: "Mudar idioma",
    opensInNewTab: "(abre em uma nova aba)",
    toggleTheme: "Alternar tema",
  },
  nav: {
    services: "Serviços",
    products: "Produtos",
    about: "Sobre",
    careers: "Carreiras",
    contact: "Contato",
    cta: "Iniciar um projeto",
  },
  megaMenu: {
    productsLabel: "Menu de produtos",
    servicesLabel: "Menu de serviços",
    allServices: "Ver todos os serviços",
    exploreAll: "Ver todos os produtos",
    categories: {
      business: "Gestão e finanças",
      commerce: "Comércio",
      payments: "Pagamentos e celular",
      communication: "Comunicação",
      community: "Namoro e comunidade",
    },
    visitLive: "Visitar o site",
    subProductsLabel: "Produtos {name}",
  },
  hero: {
    titleBuild: "Software para o seu negócio.",
    titleRun: "Desenvolvido, implantado e mantido.",
    subtitle: "A Revosso é uma empresa de tecnologia que desenvolve software sob medida, implanta e hospeda plataformas existentes e mantém esses sistemas ao longo do tempo. Também desenvolvemos e operamos nossos próprios produtos digitais.",
    primaryCta: "Iniciar um projeto",
    secondaryCta: "Conhecer nossos serviços",
    showcaseLabel: "Dois produtos construídos e operados pela Revosso: o painel do Revofin em um notebook e o aplicativo Rechajem em um celular.",
  },
  about: { factsLabel: "Dados da empresa", facts: { founded: "Fundação", team: "Equipe" } },
  positioning: {
    title: "Uma empresa de tecnologia para o software que seu negócio precisa — e para os produtos que criamos.",
    clientsTitle: "Serviços de software para o seu negócio",
    clientsBody: "Desenvolvemos software sob medida, implantamos e hospedamos plataformas que você já possui e fazemos a manutenção e a evolução dos sistemas essenciais para o seu negócio. Você pode começar com uma ideia ou trazer uma plataforma existente.",
    clientsItems: ["Desenvolvimento sob medida", "Implantação e hospedagem", "Manutenção e suporte", "APIs e integrações", "Arquitetura e consultoria"],
    clientsLink: "Conheça nossos serviços",
    clientsWorkLink: "Ver projetos de clientes",
    productsTitle: "Nossos próprios produtos",
    productsBody: "Também desenvolvemos, hospedamos e operamos nossos próprios produtos digitais, atendendo usuários reais e necessidades do mercado.",
    productsLink: "Conheça nossos produtos",
    bridge: "Os serviços para clientes e nossos próprios produtos são duas frentes distintas da Revosso. A mesma equipe de engenharia constrói e opera ambos; a experiência com produtos reais fortalece o trabalho que fazemos para os clientes.",
  },
  services: {
    title: "Desenvolvemos, implantamos e mantemos seu software.",
    intro: "De um novo software sob medida à implantação, hospedagem e manutenção de uma plataforma que sua empresa já utiliza.",
    features: {
      custom: {
        name: "Desenvolvimento de software sob medida",
        description: "Aplicações desenhadas em torno de como a sua empresa trabalha, para a equipe parar de contornar as próprias ferramentas.",
      },
      apps: {
        name: "Aplicações web e mobile",
        description: "Um só produto, confortável na mesa e na mão: na web, no iOS e no Android.",
      },
      architecture: {
        name: "Arquitetura de software",
        description: "Uma estrutura que permite adicionar funções, usuários e equipes sem começar de novo.",
      },
      integrations: {
        name: "Desenvolvimento de APIs e integrações",
        description: "Seus sistemas trocam dados sozinhos, e ninguém precisa copiar de uma tela para outra.",
      },
      cloud: {
        name: "Nuvem e DevOps",
        description: "Implantamos e operamos seu software em uma infraestrutura monitorada e com backups, com publicações confiáveis e suporte contínuo.",
      },
      modernization: {
        name: "Modernização e consultoria técnica",
        description: "Uma auditoria honesta do sistema que você tem e melhorias passo a passo, em vez de uma reescrita arriscada.",
      },
    },
    alsoTitle: "Também fazemos",
    catalog: {
      websites: { name: "Sites e landing pages", description: "Sites institucionais e páginas focadas em um lançamento ou campanha." },
      platforms: {
        name: "Plataformas web e SaaS",
        description: "Aplicações web com contas, dados e regras de negócio, incluindo software que você vende para os seus clientes.",
      },
      mobile: { name: "Apps (iOS e Android)", description: "Aplicativos para iPhone e celulares Android." },
      apis: {
        name: "APIs e integrações",
        description: "APIs para o seu produto e conexões entre as ferramentas e serviços que você já usa.",
      },
      design: { name: "Design UI/UX", description: "Design de interface e de experiência para sites, plataformas e apps." },
      email: { name: "E-mail marketing", description: "Campanhas de e-mail e os modelos usados para enviá-las." },
      hosting: {
        name: "Hospedagem, implantação e manutenção de plataformas",
        description: "Cuidamos da hospedagem em produção, infraestrutura, atualizações, correções e manutenção contínua de plataformas novas ou existentes.",
      },
    },
  },
  products: {
    title: "Produtos criados para resolver problemas reais.",
    intro: "Conheça os produtos digitais desenvolvidos e operados pela Revosso.",
    learnMore: "Saiba mais",
    learnMoreAbout: "Saiba mais sobre {name}",
    explore: "Conhecer {name}",
    visit: "Visitar {host}",
    demo: "Dados de demonstração",
    counter: {
      title: "Do painel ao balcão.",
      body: "O Revo POS é a parte do Revofin que o seu caixa usa. Busque ou escaneie, monte a venda, receba o pagamento.",
      steps: [
        { title: "Escaneie", text: "Adicione itens com um leitor de código de barras do tipo teclado ou com a câmera do celular." },
        { title: "Receba", text: "Em dinheiro, ou no cartão confirmado na sua própria maquininha. O estoque é atualizado a cada venda." },
        { title: "Feche o caixa", text: "Conte o dinheiro. O Revo POS mostra quanto deveria haver na gaveta, e a diferença." },
      ],
      link: "Conhecer o Revo POS",
      posAlt: "O caixa Revo POS com dados de demonstração: um catálogo de produtos ao lado de uma venda aberta.",
      note: "Equipamentos mostrados como exemplo de balcão de loja. A Revosso faz o software, não o hardware.",
      credit: "Fotos dos equipamentos: {till} e {scanner}, {license}, editadas. A tela mostra a demonstração do Revo POS.",
    },
  },
  clientProjects: {
    title: "Projetos de clientes",
    intro: "Plataformas desenvolvidas para clientes, distintas dos produtos que a Revosso cria e opera.",
    tag: "Projeto de cliente",
  },
  servicesPage: {
    scopeTitle: "Formas de trabalharmos juntos",
    scopeIntro: "Escolha o apoio de que sua empresa precisa agora. O escopo, as responsabilidades e o suporte contínuo são definidos de acordo com sua plataforma e suas necessidades operacionais.",
    deliverablesLabel: "Entregas típicas",
    scopeNote: "O escopo exato, os limites de responsabilidade, as atribuições de hospedagem, a cobertura do suporte e as expectativas de resposta são definidos na proposta antes do início do trabalho.",
    families: [
      {
        anchors: ["custom", "apps", "integrations"],
        title: "Desenvolvimento de software sob medida",
        description: "Criar uma aplicação de negócio, plataforma web, produto SaaS ou experiência mobile alinhada à forma como sua organização trabalha.",
        deliverables: ["Levantamento de requisitos e definição do escopo", "UX e arquitetura técnica", "Implementação, testes e publicação", "Documentação e transferência"],
      },
      {
        anchors: ["cloud"],
        title: "Hospedagem e operação de plataformas",
        description: "Implantar e hospedar uma plataforma nova ou existente e ajudar a administrar a infraestrutura e o processo de publicação.",
        deliverables: ["Avaliação da plataforma e infraestrutura", "Configuração de ambientes e implantação", "Processo de publicação e configuração", "Transferência operacional e responsabilidades acordadas"],
      },
      {
        anchors: [],
        title: "Manutenção e suporte contínuo",
        description: "Manter uma plataforma existente saudável com correções, atualizações, melhorias técnicas e suporte acordado conforme sua necessidade.",
        deliverables: ["Avaliação inicial da plataforma", "Backlog de manutenção priorizado", "Correções, atualizações e melhorias", "Notas de versão e processo de suporte acordado"],
      },
      {
        anchors: ["architecture", "modernization"],
        title: "Arquitetura e modernização",
        description: "Entender o sistema atual, tratar limitações técnicas e planejar melhorias sem partir automaticamente para uma reescrita arriscada.",
        deliverables: ["Avaliação técnica e de arquitetura", "Análise de riscos e dependências", "Recomendações de arquitetura futura", "Roteiro de modernização em etapas"],
      },
    ],
  },
  capabilities: {
    title: "Feito para o que vem depois.",
    intro: "Um sistema é mais do que as telas. Escolha um tema para ver quais partes do sistema cuidam dele.",
    concernsLabel: "Temas de engenharia",
    diagramLabel: "Exemplo de sistema que desenhamos",
    securityLink: "Como tratamos a segurança",
    tiers: {
      people: "Quem usa",
      entry: "Porta de entrada",
      services: "Serviços",
      data: "Dados",
      operations: "Operação",
    },
    nodes: {
      web: "App web",
      mobile: "App mobile",
      partners: "Sistemas parceiros",
      gateway: "API",
      access: "Controle de acesso",
      accounts: "Contas",
      orders: "Pedidos",
      payments: "Pagamentos",
      notifications: "Notificações",
      queue: "Fila de tarefas",
      cache: "Cache",
      database: "Banco de dados",
      backups: "Backups",
      pipeline: "Entrega automatizada",
      monitoring: "Monitoramento",
    },
    concerns: {
      architecture: {
        name: "Arquitetura de software",
        description: "Cada parte tem uma função clara e pode mudar ou crescer sem quebrar as outras.",
      },
      apis: {
        name: "APIs e integrações",
        description: "Seus apps e seus parceiros usam a mesma porta de entrada documentada.",
      },
      security: {
        name: "Segurança de aplicações",
        description: "Cada requisição é identificada e verificada antes de chegar aos seus dados.",
      },
      reliability: {
        name: "Confiabilidade",
        description: "As tarefas entram em fila, os dados têm backup e a equipe é avisada quando algo falha.",
      },
      performance: {
        name: "Desempenho",
        description: "As respostas frequentes ficam à mão e o trabalho lento vai para segundo plano.",
      },
      automation: {
        name: "Nuvem e automação",
        description: "Cada mudança é testada e publicada do mesmo jeito e depois acompanhada em produção.",
      },
    },
  },
  process: {
    title: "Da primeira ideia à operação de longo prazo.",
    intro: "Você vê software funcionando cedo, e a mesma equipe continua depois do lançamento.",
    youGet: "Você recebe",
    steps: [
      {
        title: "Entender",
        description: "Conhecemos seus objetivos, suas restrições e os sistemas que você já tem.",
        deliverable: "Um plano com escopo definido",
      },
      {
        title: "Desenhar",
        description: "Definimos a arquitetura, a experiência e a direção técnica antes de escrever código.",
        deliverable: "Um plano técnico e um cronograma",
      },
      {
        title: "Construir",
        description: "Desenvolvemos e testamos em ciclos curtos, e mostramos cada um a você.",
        deliverable: "Software funcionando, cedo",
      },
      {
        title: "Operar",
        description: "Publicamos, monitoramos, mantemos e seguimos melhorando.",
        deliverable: "Um responsável técnico de longo prazo",
      },
    ],
  },
  why: {
    title: "Um parceiro de tecnologia além da entrega.",
    items: [
      {
        title: "Operamos nossos próprios produtos",
        description: "São cinco. Convivemos com nossas decisões técnicas muito depois do lançamento.",
      },
      {
        title: "Partimos do problema de negócio",
        description: "Perguntamos o que precisa mudar para seus clientes e sua equipe antes de falar de tecnologia.",
      },
      {
        title: "A arquitetura vem primeiro",
        description: "A estrutura é decidida antes do código, para que crescer não exija reescrever.",
      },
      {
        title: "Ficamos depois do lançamento",
        description: "Hospedagem, monitoramento e correções podem continuar com quem construiu.",
      },
      {
        title: "Outro engenheiro consegue assumir",
        description: "Código legível e documentação desde o início.",
      },
    ],
  },
  engagement: {
    title: "Em que ponto você está hoje?",
    intro: "Quatro pontos de partida comuns e como trabalhamos em cada um.",
    youGet: "Você recebe",
    cta: "Falar sobre isso",
    items: {
      build: {
        situation: "Tenho uma ideia para algo novo.",
        name: "Construir uma nova solução",
        description: "Desenhamos em torno de como a sua empresa funciona e construímos direito desde a primeira vez.",
        deliverable: "Um plano de arquitetura, software funcionando e documentação",
      },
      improve: {
        situation: "Nosso sistema atual está nos travando.",
        name: "Melhorar ou modernizar uma plataforma",
        description: "Auditamos e estabilizamos o sistema e depois o modernizamos passo a passo.",
        deliverable: "Uma auditoria, um código estável e um plano de modernização",
      },
      consult: {
        situation: "Preciso de uma segunda opinião experiente.",
        name: "Contratar consultoria técnica",
        description: "Revisamos a sua arquitetura, ajudamos a escolher um caminho ou apoiamos seus engenheiros.",
        deliverable: "Recomendações claras que você pode aplicar",
      },
      operate: {
        situation: "Preciso de alguém para manter funcionando.",
        name: "Engenharia e operação contínuas",
        description: "Hospedamos, monitoramos, mantemos e escalamos enquanto você cuida do negócio.",
        deliverable: "Uma equipe responsável por manter tudo funcionando",
      },
    },
  },
  principles: {
    eyebrow: "Princípios",
    title: "Como construímos",
    items: [
      {
        title: "Desenho primeiro",
        description: "Pensamos o sistema antes de escrever código, para não precisar reescrevê-lo depois.",
      },
      { title: "Feito para crescer", description: "Planejamos mais usuários e mais dados desde o início." },
      {
        title: "Segurança no desenho",
        description: "Segurança faz parte da arquitetura, não de uma checklist no final.",
      },
      { title: "Código legível", description: "Outro engenheiro precisa conseguir assumir e avançar rápido." },
      {
        title: "Desempenho é requisito",
        description: "Medimos a velocidade e corrigimos regressões antes de publicar.",
      },
      {
        title: "Planejar para falhas",
        description: "Monitoramento, backups e recuperação ficam prontos antes do lançamento.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Perguntas",
    items: [
      {
        question: "Quanto custa um projeto?",
        answer:
          "O preço depende do escopo, da complexidade e do nível de suporte contínuo necessário. Conversamos sobre o trabalho esperado e os custos antes de propor os próximos passos.",
      },
      {
        question: "Quanto tempo leva?",
        answer: "Projetos focados costumam levar [prazo]. Damos um cronograma realista depois da descoberta.",
      },
      {
        question: "Vocês podem assumir nosso código existente?",
        answer: "Sim. Começamos com uma auditoria e depois estabilizamos e modernizamos passo a passo, em vez de reescrever tudo.",
      },
      {
        question: "O código será nosso?",
        answer: "[Confirmar: vocês são donos da PI e do código-fonte do que construímos.]",
      },
      {
        question: "Vocês assinam NDA?",
        answer: "Se o seu projeto exigir um NDA, avise antes de compartilhar informações confidenciais para que possamos combinar os procedimentos adequados.",
      },
      {
        question: "Vocês oferecem suporte contínuo?",
        answer: "Sim. Depois do lançamento, podemos hospedar, monitorar e manter o software para você.",
      },
      {
        question: "Vocês trabalham com a nossa equipe interna?",
        answer: "Sim. Podemos liderar o trabalho, apoiar seus engenheiros ou passar o bastão para eles.",
      },
      {
        question: "O que acontece na conversa gratuita?",
        answer: "Ouvimos, fazemos perguntas e dizemos com honestidade se podemos ajudar, e como. Sem compromisso.",
      },
    ],
  },
  finalCta: {
    title: "Tem uma ideia? Vamos torná-la real.",
    body: "Vamos conversar sobre o seu próximo produto, plataforma ou desafio de software.",
    primaryCta: "Agende uma conversa grátis de 30\u00a0min",
    callIntro: "Prefere conversar?",
    formIntro: "Conte sobre o seu projeto",
    emailIntro: "Ou escreva para",
  },
  contactForm: {
    name: "Nome",
    email: "E-mail profissional",
    need: "Preciso de ajuda com",
    needPlaceholder: "Selecione uma opção",
    needOptions: {
      newBuild: "Um projeto novo",
      fixExisting: "Assumir, corrigir ou manter uma plataforma existente",
      hostingOps: "Hospedagem e operação",
      notSure: "Ainda não sei",
    },
    message: "Mensagem",
    messagePlaceholder: "Algumas linhas sobre o seu projeto, prazos e estrutura atual.",
    honeypot: "Deixe este campo vazio",
    submit: "Iniciar uma conversa",
    sending: "Enviando…",
    successTitle: "Mensagem enviada",
    success: "Obrigado, recebemos sua mensagem. Vamos responder por e-mail.",
    sendAnother: "Enviar outra mensagem",
    error: "Algo deu errado. Tente novamente ou escreva para {email}.",
    rateLimited: "Muitas tentativas. Aguarde alguns minutos e tente de novo.",
    validation: {
      name: "Informe seu nome (pelo menos 2 caracteres).",
      email: "Informe um e-mail válido.",
      need: "Escolha com o que você precisa de ajuda.",
      message: "Escreva pelo menos 10 caracteres.",
      messageMax: "Sua mensagem deve ter menos de 2.000 caracteres.",
    },
  },
  footer: {
    tagline: "Uma empresa de tecnologia que desenvolve software sob medida, implanta e hospeda plataformas e oferece manutenção e suporte contínuos. Também operamos nossos próprios produtos.",
    productsTitle: "Produtos",
    servicesTitle: "Serviços",
    companyTitle: "Empresa",
    legalTitle: "Jurídico",
    links: {
      about: "Sobre",
      products: "Produtos",
      clientProjects: "Projetos de clientes",
      howWeWork: "Como trabalhamos",
      faq: "Perguntas frequentes",
      careers: "Carreiras",
      contact: "Contato",
      privacy: "Privacidade",
      terms: "Termos",
      security: "Segurança",
      cookies: "Cookies",
    },
    followUs: "Siga a gente",
    social: {
      facebook: "Revosso no Facebook",
      instagram: "Revosso no Instagram",
      tiktok: "Revosso no TikTok",
    },
    hiring: "Estamos contratando.",
    hiringLink: "Ver vagas abertas",
    copyright: "Todos os direitos reservados.",
  },
  productPage: {
    breadcrumb: "Produtos",
    status: "No ar",
    visitLive: "Visitar o site",
    overview: "Visão geral",
    whatItDoes: "O que faz",
    whoFor: "Para quem",
    subProducts: "Três produtos",
    builtByTitle: "Construído e operado pela Revosso",
    builtByBody:
      "A Revosso desenha, constrói, hospeda e mantém o {name}, com o mesmo processo que usamos nos projetos de clientes.",
    ctaTitle: "Quer algo assim para a sua empresa?",
    ctaButton: "Fale com a gente",
    otherProducts: "Outros produtos",
  },
  productsPage: {
    eyebrow: "Produtos",
    title: "Produtos que construímos e operamos",
    intro: "Cinco produtos no ar, construídos e operados pela equipe da Revosso.",
    howTitle: "Como construímos e operamos",
    howBody:
      "A mesma equipe desenha, constrói, hospeda e mantém cada produto. O que aprendemos operando-os vai para o trabalho que fazemos para os clientes.",
    seo: {
      title: "Produtos",
      description: "Revofin, RevoMaket, Rechajem, Revokonek e Relasyonm: produtos no ar, construídos e operados pela Revosso.",
    },
  },
  aboutPage: {
    eyebrow: "Sobre",
    title: "Desenvolvemos, implantamos e mantemos software para empresas — e operamos nossos próprios produtos.",
    intro:
      "A Revosso ajuda empresas a desenvolver software sob medida, implantar e hospedar plataformas existentes e manter os sistemas dos quais dependem. Também desenvolvemos e operamos nossos próprios produtos digitais.",
    storyTitle: "Dois lados de uma mesma empresa",
    story: [
      "Para clientes, desenhamos e construímos sites, plataformas web, apps e integrações, e podemos hospedá-los e mantê-los depois do lançamento.",
      "Também operamos cinco produtos nossos: Revofin, RevoMaket, Rechajem, Revokonek e Relasyonm. Somos responsáveis por eles todos os dias, do primeiro desenho aos servidores onde rodam.",
    ],
    sidesTitle: "Como os dois lados se alimentam",
    sides: [
      {
        title: "Nossos produtos nos mantêm honestos",
        body: "Operar software no ar significa lidar com usuários reais, quedas e pedidos de suporte. Essa experiência vai para cada projeto de cliente.",
      },
      {
        title: "O trabalho com clientes nos amplia",
        body: "Projetos de clientes nos levam a setores e problemas que nossos produtos não cobrem, e o que aprendemos volta para os nossos produtos.",
      },
    ],
    identity: {
      eyebrow: "Propósito e direção",
      title: "Por que a Revosso existe e aonde queremos chegar",
      missionLabel: "Nossa missão",
      mission: "Ajudar empresas a transformar necessidades reais em soluções digitais confiáveis — desenvolvendo o software de que precisam e cuidando dele à medida que evolui.",
      visionLabel: "Nossa visão",
      vision: "Ser uma parceira de tecnologia confiável para organizações que querem usar software com segurança e confiança, da primeira ideia aos sistemas essenciais do dia a dia.",
      commitmentsTitle: "O que orienta nosso trabalho",
      commitments: [
        { title: "Entender antes de construir", body: "Começar pelas pessoas, pelos objetivos do negócio e pelo problema real — não por uma tendência tecnológica." },
        { title: "Assumir responsabilidade depois do lançamento", body: "Tratar implantação, manutenção, suporte e melhoria contínua como parte do ciclo de vida do software." },
        { title: "Trabalhar com transparência", body: "Explicar decisões, escopo, andamento e riscos para que os clientes possam decidir com clareza." },
        { title: "Construir para o longo prazo", body: "Priorizar soluções seguras, sustentáveis e confiáveis, que possam evoluir junto com a organização." },
      ],
    },
    factsTitle: "Dados da empresa",
    servicesTitle: "O que construímos",
    careersTitle: "Trabalhe com a gente",
    careersBody: "Estamos contratando. Veja as vagas abertas agora.",
    careersLink: "Ver vagas abertas",
    contactTitle: "Comece um projeto",
    contactBody: "Conte no que você está trabalhando, ou agende uma conversa grátis de 30 minutos.",
    contactLink: "Fale com a gente",
    seo: {
      title: "Sobre",
      description:
        "A Revosso é uma empresa de tecnologia. Construímos para clientes e operamos nossos próprios produtos.",
    },
  },
  engineeringSection: {
    eyebrow: "Nossa base em engenharia",
    title: "Engenharia sólida por trás de cada solução",
    intro: "Nosso trabalho é orientado pelos fundamentos da ciência da computação e pelas práticas profissionais de engenharia de software. Olhamos além da interface para compreender os sistemas, as decisões e as realidades operacionais que tornam um software confiável.",
    items: [
      { title: "Fundamentos da ciência da computação", body: "Conhecimento dos princípios por trás do software: dados, algoritmos, computação e estruturas usadas para resolver problemas complexos." },
      { title: "Práticas de engenharia de software", body: "Uma abordagem disciplinada de requisitos, design, implementação, testes, segurança e manutenibilidade durante todo o ciclo de vida do software." },
      { title: "Arquitetura de sistemas", body: "A capacidade de entender como componentes, serviços, dados, integrações e infraestrutura funcionam juntos como um sistema." },
      { title: "Entrega orientada à produção", body: "Consideramos implantação, observabilidade, confiabilidade, desempenho e evolução contínua — não apenas se uma funcionalidade funciona na máquina de desenvolvimento." }
    ]
  },
  careers: {
    seo: {
      title: "Carreiras",
      description: "Vagas abertas na Revosso, empresa de tecnologia. Remoto, tempo integral ou parcial.",
    },
    eyebrow: "Carreiras",
    title: "Construa software com a Revosso",
    intro: "Faça parte da equipe que constrói software para clientes e opera Revofin, RevoMaket, Rechajem, Revokonek e Relasyonm.",
    seeRoles: "Ver vagas abertas",
    why: {
      title: "Por que a Revosso",
      items: [
        {
          title: "Trabalhe em produtos digitais",
          description: "Ajude a construir e fazer crescer Revofin, RevoMaket, Revokonek, Rechajem, Relasyonm e software sob medida para clientes.",
        },
        {
          title: "Contribua com projetos reais de tecnologia",
          description: "Participe do trabalho em produtos, plataformas e infraestrutura, do marketing à engenharia.",
        },
        {
          title: "Trabalhe em uma empresa em crescimento",
          description: "Faça parte de uma equipe que constrói produtos e serviços digitais e ajude a definir como a Revosso aparece no mercado.",
        },
        {
          title: "Desenvolva suas habilidades",
          description: "Aprenda entregando trabalho que importa: estratégia, conteúdo, campanhas e os sistemas por trás deles.",
        },
      ],
    },
    roles: {
      title: "Vagas abertas",
      openRole: "Ver vaga",
      empty: "Não há vagas abertas no momento. Mesmo assim, você pode escrever para {email}. Lemos todas as candidaturas.",
    },
    general: {
      title: "Não encontrou sua vaga?",
      body: "Escreva para {email} e conte como você poderia ajudar. Lemos todas as candidaturas.",
    },
    labels: {
      department: "Departamento",
      location: "Local",
      employmentType: "Tipo de contrato",
      workMode: "Modelo de trabalho",
      posted: "Publicada em",
    },
    values: {
      department: {
        sales: "Vendas",
        marketing: "Marketing",
      },
      location: {
        remote: "Remoto",
      },
      employmentType: {
        "full-time-or-part-time": "Tempo integral ou parcial",
      },
      workMode: {
        remote: "Remoto",
      },
    },
    details: {
      back: "Carreiras",
      overview: "Visão geral",
      responsibilities: "Responsabilidades",
      requirements: "O que buscamos",
      niceToHave: "Diferenciais",
      howToApply: "Como se candidatar",
      summary: "Resumo da vaga",
      apply: "Candidatar-se por e-mail",
      emailLabel: "Ou escreva para",
    },
    application: {
      subject: "Candidatura: {title}",
      body: "Olá, equipe Revosso,\n\nGostaria de me candidatar à vaga de {title}.\n\nNome:\nLink para meu perfil ou currículo:\nPor que esta vaga:\n\nObrigado,",
    },
    notFound: {
      title: "Vaga não encontrada",
      message: "Esta vaga não está mais aberta ou o link está incorreto.",
      back: "Ver vagas abertas",
    },
  },
} satisfies LandingLocaleMessages
