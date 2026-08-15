export type Locale = 'pt' | 'en'

type LocalizedText = Record<Locale, string>

export type Project = {
  id: string
  name: string
  eyebrow: LocalizedText
  problem: LocalizedText
  solution: LocalizedText
  contribution: LocalizedText
  stack: string[]
  github?: string
  live?: string
  featured?: boolean
  image?: {
    src: string
    alt: LocalizedText
    caption: LocalizedText
  }
}

export type Experience = {
  role: LocalizedText
  company: string
  period: LocalizedText
  description: LocalizedText
  highlights: LocalizedText[]
}

export type StackGroup = {
  label: LocalizedText
  index: string
  items: string[]
}

export const projects: Project[] = [
  {
    id: 'albion-profit',
    name: 'Albion Profit',
    eyebrow: { pt: 'Inteligência de mercado · Self-hosted', en: 'Market intelligence · Self-hosted' },
    problem: {
      pt: 'Preços isolados não revelam se uma oportunidade no Albion continua lucrativa após taxas, retorno de recursos, transporte, liquidez e dados desatualizados.',
      en: 'Isolated prices do not show whether an Albion opportunity remains profitable after fees, resource returns, transport, liquidity, and stale data.',
    },
    solution: {
      pt: 'Uma plataforma que transforma observações públicas do mercado em análises de craft, refino, transporte, arbitragem e volume negociado entre cidades.',
      en: 'A platform that turns public market observations into crafting, refining, transport, arbitrage, and cross-city trading-volume analysis.',
    },
    contribution: {
      pt: 'Projetei coletores e API em Go, pipeline com PostgreSQL, Redis e NATS e uma interface React com cálculos explicáveis, fallback e indicadores de qualidade dos dados.',
      en: 'I designed Go collectors and APIs, a PostgreSQL, Redis, and NATS pipeline, and a React interface with explainable calculations, fallbacks, and data-quality indicators.',
    },
    stack: ['Go', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'NATS', 'Docker'],
    github: 'https://github.com/GustavoSRodriguess/albion-profit',
    featured: true,
    image: {
      src: 'albion-profit-market-activity.png',
      alt: {
        pt: 'Tela do Albion Profit com ranking de itens por volume negociado, valor de mercado e cobertura dos dados',
        en: 'Albion Profit screen ranking items by traded volume, market value, and data coverage',
      },
      caption: {
        pt: 'EVIDÊNCIA / Ranking de atividade calculado sobre dados reais coletados',
        en: 'EVIDENCE / Activity ranking calculated from real collected data',
      },
    },
  },
  {
    id: 'flowsentry',
    name: 'FlowSentry',
    eyebrow: { pt: 'Segurança de APIs · Self-hosted', en: 'API security · Self-hosted' },
    problem: {
      pt: 'Rate limits simples não reconhecem credential stuffing distribuído, scraping com rotação de identidade nem abuso de fluxos sensíveis como reserva de estoque e checkout.',
      en: 'Simple rate limits miss distributed credential stuffing, identity-rotating scraping, and abuse of sensitive flows such as stock holds and checkout.',
    },
    solution: {
      pt: 'Um reverse proxy em Go que cruza sinais comportamentais nomeados, calcula decisões explicáveis e começa em shadow mode antes de aplicar throttle, tarpit ou block.',
      en: 'A Go reverse proxy that combines named behavioral signals, produces explainable decisions, and starts in shadow mode before enforcing throttle, tarpit, or block.',
    },
    contribution: {
      pt: 'Projetei políticas YAML versionadas, janelas atômicas no Redis, identidades com HMAC, agentes Ed25519 com anti-replay RFC 9421, persistência PostgreSQL em lote, telemetria e um laboratório defensivo reproduzível.',
      en: 'I designed versioned YAML policies, atomic Redis windows, HMAC identities, RFC 9421 Ed25519 agents with replay protection, batched PostgreSQL persistence, telemetry, and a reproducible defensive lab.',
    },
    stack: ['Go', 'React', 'TypeScript', 'Redis', 'PostgreSQL', 'OpenTelemetry', 'Docker'],
    github: 'https://github.com/GustavoSRodriguess/flowsentry',
    featured: true,
    image: {
      src: 'flowsentry-dashboard.png',
      alt: {
        pt: 'Dashboard do FlowSentry mostrando score de risco, saúde das dependências e recomendações explicáveis em shadow mode',
        en: 'FlowSentry dashboard showing risk scores, dependency health, and explainable recommendations in shadow mode',
      },
      caption: {
        pt: 'EVIDÊNCIA / 454 decisões correlacionadas, 95,8% de detecção sintética e sinais auditáveis',
        en: 'EVIDENCE / 454 correlated decisions, 95.8% synthetic detection, and auditable signals',
      },
    },
  },
  {
    id: 'vibecheck',
    name: 'Vibecheck',
    eyebrow: { pt: 'Segurança de IA · Open source', en: 'AI security · Open source' },
    problem: {
      pt: 'Aplicações com LLMs criam fluxos de risco que scanners tradicionais não conseguem modelar bem.',
      en: 'LLM applications introduce risky data flows that traditional scanners struggle to model.',
    },
    solution: {
      pt: 'Um scanner SAST com 12 regras próprias, cobertura OWASP LLM Top 10 e saída SARIF pronta para pipelines.',
      en: 'A SAST scanner with 12 custom rules, OWASP LLM Top 10 coverage, and pipeline-ready SARIF output.',
    },
    contribution: {
      pt: 'Modelei análise de fluxo com Semgrep, normalizei findings e desenhei exit codes fail-closed para CI.',
      en: 'I modeled data-flow analysis with Semgrep, normalized findings, and designed fail-closed CI exit codes.',
    },
    stack: ['Python', 'Semgrep', 'SARIF', 'OWASP', 'GitHub Actions'],
    github: 'https://github.com/GustavoSRodriguess/vibe-check',
    featured: true,
  },
  {
    id: 'taverna',
    name: 'Taverna do Mestre',
    eyebrow: { pt: 'SaaS full-stack · TCC', en: 'Full-stack SaaS · Capstone' },
    problem: {
      pt: 'Mestres de RPG gastam horas preparando personagens, encontros e material narrativo para cada sessão.',
      en: 'Game masters spend hours preparing characters, encounters, and narrative material for every session.',
    },
    solution: {
      pt: 'Uma plataforma para criar e gerenciar campanhas, com geração assistida por IA e salas em tempo real.',
      en: 'A campaign management platform with AI-assisted generation and real-time rooms.',
    },
    contribution: {
      pt: 'Construí a arquitetura distribuída, autenticação, experiências React e integração de IA em produção.',
      en: 'I built the distributed architecture, authentication, React experiences, and production AI integration.',
    },
    stack: ['Go', 'Python', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/GustavoSRodriguess/taverna-do-mestre',
    live: 'https://taverna-do-mestre.vercel.app',
    featured: true,
  },
  {
    id: 'db-mapper',
    name: 'Database Mapper',
    eyebrow: { pt: 'Ferramenta de dados', en: 'Data tooling' },
    problem: {
      pt: 'Navegar por milhares de tabelas e descobrir caminhos entre chaves estrangeiras torna diagnósticos lentos.',
      en: 'Navigating thousands of tables and finding foreign-key paths makes diagnostics painfully slow.',
    },
    solution: {
      pt: 'Mapeamento focado, visualização interativa e cache duplo para explorar apenas relações relevantes.',
      en: 'Focused mapping, interactive visualization, and two-layer caching to explore only relevant relations.',
    },
    contribution: {
      pt: 'Projetei busca de caminhos e cache que reduz consultas repetidas de segundos para milissegundos.',
      en: 'I designed pathfinding and caching that brings repeated queries down from seconds to milliseconds.',
    },
    stack: ['Python', 'Streamlit', 'Plotly', 'PostgreSQL', 'Oracle'],
    github: 'https://github.com/GustavoSRodriguess/db_mapper',
  },
  {
    id: 'log-viewer',
    name: 'Log Viewer V2',
    eyebrow: { pt: 'Ferramenta interna', en: 'Internal tooling' },
    problem: {
      pt: 'Ler grandes volumes de logs brutos durante investigações desperdiçava tempo e escondia padrões.',
      en: 'Reading large volumes of raw logs during investigations wasted time and obscured patterns.',
    },
    solution: {
      pt: 'Uma interface Dockerizada para filtrar, estruturar e acompanhar logs com mais clareza.',
      en: 'A Dockerized interface to filter, structure, and inspect logs with far more clarity.',
    },
    contribution: {
      pt: 'Transformei uma necessidade diária de trabalho em uma ferramenta simples, portátil e reutilizável.',
      en: 'I turned a daily work pain point into a simple, portable, reusable tool.',
    },
    stack: ['JavaScript', 'Node.js', 'Docker', 'Observability'],
    github: 'https://github.com/GustavoSRodriguess/log-viewer-v2',
  },
]

export const experience: Experience[] = [
  {
    role: { pt: 'Engenheiro de Software Full Stack', en: 'Full-stack Software Engineer' },
    company: 'SoftExpert',
    period: { pt: 'ago 2024 — presente', en: 'Aug 2024 — present' },
    description: {
      pt: 'Evolução de uma suíte enterprise de BPM utilizada por mais de 3.000 organizações.',
      en: 'Building and evolving an enterprise BPM suite used by more than 3,000 organizations.',
    },
    highlights: [
      {
        pt: '370+ merge requests em PHP, React/TypeScript, Java e SQL.',
        en: '370+ merge requests across PHP, React/TypeScript, Java, and SQL.',
      },
      {
        pt: 'Integração entre chatbot de IA e workflows BPMN, reduzindo intervenções manuais em 40%.',
        en: 'Connected an AI chatbot to BPMN workflows, reducing manual interventions by 40%.',
      },
      {
        pt: 'Hardening contra XSS e LFI e mentoria técnica de 11 estagiários.',
        en: 'Led XSS/LFI hardening and mentored a team of 11 interns.',
      },
    ],
  },
  {
    role: { pt: 'Estagiário de Engenharia de Software', en: 'Software Engineering Intern' },
    company: 'SoftExpert',
    period: { pt: 'fev 2024 — ago 2024', en: 'Feb 2024 — Aug 2024' },
    description: {
      pt: 'Desenvolvimento de produto, correções de segurança e componentes reutilizáveis.',
      en: 'Product development, security fixes, and reusable component work.',
    },
    highlights: [
      {
        pt: 'Identificação e correção de vulnerabilidades LFI em código legado.',
        en: 'Identified and fixed LFI vulnerabilities in legacy code.',
      },
      {
        pt: 'Participação no MVP de um componente de tabelas adotado por múltiplos módulos.',
        en: 'Contributed to an MVP table component adopted across multiple modules.',
      },
    ],
  },
  {
    role: { pt: 'Analista de Suporte Técnico', en: 'Technical Support Analyst' },
    company: 'Neomind',
    period: { pt: 'ago 2023 — out 2023', en: 'Aug 2023 — Oct 2023' },
    description: {
      pt: 'Diagnóstico técnico para clientes nacionais e internacionais com consultas SQL Server.',
      en: 'Technical troubleshooting for Brazilian and international customers using SQL Server queries.',
    },
    highlights: [],
  },
]

export const stackGroups: StackGroup[] = [
  { index: '01', label: { pt: 'Back-end', en: 'Back-end' }, items: ['Go', 'PHP / Laravel', 'Node.js', 'Java / Spring', 'REST APIs', 'WebSockets'] },
  { index: '02', label: { pt: 'Front-end', en: 'Front-end' }, items: ['React', 'TypeScript', 'JavaScript', 'Angular', 'Responsive UI', 'Redux'] },
  { index: '03', label: { pt: 'Dados', en: 'Data' }, items: ['PostgreSQL', 'MySQL', 'SQL Server', 'Oracle', 'MongoDB', 'Redis'] },
  { index: '04', label: { pt: 'Infra & entrega', en: 'Infra & delivery' }, items: ['Docker', 'Linux', 'CI/CD', 'GitHub Actions', 'AWS', 'Azure'] },
  { index: '05', label: { pt: 'Segurança & IA', en: 'Security & AI' }, items: ['SAST', 'OWASP', 'XSS / SQLi / LFI', 'OpenAI API', 'LLM Security', 'Semgrep'] },
  { index: '06', label: { pt: 'Engenharia', en: 'Engineering' }, items: ['Automated Testing', 'Clean Code', 'Design Patterns', 'Code Review', 'SCRUM', 'Kanban'] },
]

export const ui = {
  pt: {
    nav: { work: 'Projetos', experience: 'Experiência', stack: 'Stack', about: 'Sobre', contact: 'Contato' },
    cv: 'Baixar CV',
    cvLabel: 'Baixar currículo em PDF',
    localeLabel: 'Mudar idioma para inglês',
    available: 'Disponível para boas conversas',
    role: 'Engenheiro de Software · SoftExpert',
    heroTitleA: 'Sistemas confiáveis',
    heroTitleB: 'entre produto, dados',
    heroTitleC: 'e segurança.',
    heroBody: 'Eu transformo problemas complexos em software que funciona no mundo real — do back-end e arquitetura à experiência final do produto.',
    seeWork: 'Ver projetos',
    letsTalk: 'Vamos conversar',
    location: 'Joinville, SC · Brasil',
    systemCard: {
      label: 'SISTEMA / STATUS',
      title: 'Gustavo S. Rodrigues',
      subtitle: 'Back-end first. Product minded.',
      input: 'problema complexo',
      process: 'engenharia + contexto',
      output: 'produto confiável',
      status: 'operacional',
    },
    stats: [
      { value: '2+', label: 'anos construindo software' },
      { value: '370+', label: 'merge requests entregues' },
      { value: '82–91%', label: 'cobertura de testes' },
      { value: '3', label: 'idiomas profissionais' },
    ],
    projectsKicker: 'TRABALHO SELECIONADO',
    projectsTitle: 'Projetos com intenção, não só implementação.',
    projectsBody: 'Uma seleção de problemas que me fizeram atravessar produto, arquitetura, dados e segurança.',
    problem: 'Problema',
    solution: 'Solução',
    contribution: 'Minha contribuição',
    source: 'Código-fonte',
    live: 'Abrir projeto',
    experienceKicker: 'EXPERIÊNCIA',
    experienceTitle: 'Código é só uma parte da entrega.',
    experienceBody: 'Gosto do trabalho que acontece entre entender o problema, fazer boas escolhas técnicas e acompanhar o resultado até produção.',
    stackKicker: 'FERRAMENTAS & PRÁTICA',
    stackTitle: 'Amplitude para conectar. Profundidade para entregar.',
    aboutKicker: 'SOBRE MIM',
    aboutTitle: 'Curioso por natureza. Pragmático por experiência.',
    aboutBodyA: 'Sou engenheiro de software formado pela Católica de Santa Catarina. Trabalho principalmente com sistemas empresariais, APIs, bancos relacionais e segurança de aplicações.',
    aboutBodyB: 'Fora do código de produto, costumo explorar homelab, IA aplicada, segurança ofensiva e ferramentas que resolvem pequenos atritos do cotidiano de desenvolvimento.',
    educationLabel: 'Formação',
    education: 'Bacharelado em Engenharia de Software',
    educationMeta: 'Católica de Santa Catarina · 2022–2025',
    languageLabel: 'Idiomas',
    languages: 'Português nativo · Inglês fluente · Espanhol avançado · Alemão básico',
    contactKicker: 'PRÓXIMO PASSO',
    contactTitle: 'Tem um problema interessante para resolver?',
    contactBody: 'Estou sempre aberto a conversar sobre engenharia, produto, segurança e oportunidades em que software bem construído realmente faça diferença.',
    email: 'Enviar e-mail',
    copy: 'Copiar e-mail',
    copied: 'E-mail copiado',
    social: 'Ou me encontre por aqui',
    footer: 'Projetado e construído por Gustavo S. Rodrigues.',
    footerNote: 'React, TypeScript e café.',
  },
  en: {
    nav: { work: 'Work', experience: 'Experience', stack: 'Stack', about: 'About', contact: 'Contact' },
    cv: 'CV (Portuguese)',
    cvLabel: 'Download résumé in Portuguese as PDF',
    localeLabel: 'Mudar idioma para português',
    available: 'Open to meaningful conversations',
    role: 'Software Engineer · SoftExpert',
    heroTitleA: 'Reliable systems',
    heroTitleB: 'across product, data',
    heroTitleC: 'and security.',
    heroBody: 'I turn complex problems into software that works in the real world — from back-end systems and architecture to the final product experience.',
    seeWork: 'See selected work',
    letsTalk: "Let's talk",
    location: 'Joinville, SC · Brazil',
    systemCard: {
      label: 'SYSTEM / STATUS',
      title: 'Gustavo S. Rodrigues',
      subtitle: 'Back-end first. Product minded.',
      input: 'complex problem',
      process: 'engineering + context',
      output: 'reliable product',
      status: 'operational',
    },
    stats: [
      { value: '2+', label: 'years building software' },
      { value: '370+', label: 'merge requests shipped' },
      { value: '82–91%', label: 'automated test coverage' },
      { value: '3', label: 'professional languages' },
    ],
    projectsKicker: 'SELECTED WORK',
    projectsTitle: 'Projects built with intent, not just implementation.',
    projectsBody: 'A selection of problems that took me across product, architecture, data, and security.',
    problem: 'Problem',
    solution: 'Solution',
    contribution: 'My contribution',
    source: 'Source code',
    live: 'Open project',
    experienceKicker: 'EXPERIENCE',
    experienceTitle: 'Code is only one part of shipping.',
    experienceBody: 'I enjoy the work between understanding the problem, making sound technical choices, and following the outcome all the way to production.',
    stackKicker: 'TOOLS & PRACTICE',
    stackTitle: 'Breadth to connect. Depth to deliver.',
    aboutKicker: 'ABOUT ME',
    aboutTitle: 'Curious by nature. Pragmatic by experience.',
    aboutBodyA: 'I am a software engineer with a degree from Católica de Santa Catarina. My work centers on enterprise systems, APIs, relational databases, and application security.',
    aboutBodyB: 'Outside product work, I explore homelabs, applied AI, offensive security, and tools that remove everyday friction from software development.',
    educationLabel: 'Education',
    education: "Bachelor's degree in Software Engineering",
    educationMeta: 'Católica de Santa Catarina · 2022–2025',
    languageLabel: 'Languages',
    languages: 'Portuguese native · English fluent · Spanish advanced · German basic',
    contactKicker: 'NEXT STEP',
    contactTitle: 'Have an interesting problem to solve?',
    contactBody: 'I am always open to conversations about engineering, product, security, and opportunities where well-built software can make a real difference.',
    email: 'Send an email',
    copy: 'Copy email',
    copied: 'Email copied',
    social: 'Or find me here',
    footer: 'Designed and built by Gustavo S. Rodrigues.',
    footerNote: 'React, TypeScript, and coffee.',
  },
} as const
