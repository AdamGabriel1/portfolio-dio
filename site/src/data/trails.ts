import { projects } from "./projects";

export interface Trail {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  iconName: string; // lucide icon name (mapped in component)
  accent: string; // tailwind gradient classes
  projectNames: string[];
}

const T = (slug: string, name: string, tagline: string, description: string, iconName: string, accent: string, projectNames: string[]): Trail => ({
  slug, name, tagline, description, iconName, accent, projectNames,
});

export const trails: Trail[] = [
  T(
    "backend-apis-rest",
    "Backend APIs REST",
    "Node.js, Java & TypeScript no seu estado mais puro",
    "Trilha de APIs REST construídas do zero — arquitetura em camadas, controllers/services/repositories, middlewares, tratamento de erros e documentação OpenAPI. Cobertura de Node/Express, Spring Boot e TypeScript nativo.",
    "Server",
    "from-amber-500/20 to-amber-500/5",
    [
      "champions-league-api",
      "f1-api",
      "podcast-manager",
      "shopee-cart",
      "qrcode-generator",
      "barber-shop-api",
      "santander-dev-week-2023",
      "cpf-validator",
    ],
  ),
  T(
    "sistemas-java-backend",
    "Sistemas Java/Backend",
    "Spring Boot, JPA, Liquibase & migrations",
    "Sistemas Java enterprise com Spring Boot, persistência via JPA/Liquibase, arquitetura hexagonal, exceptions customizadas e Swagger. Board API e Santander Dev Week 2023.",
    "Boxes",
    "from-emerald-500/20 to-emerald-500/5",
    ["board", "santander-dev-week-2023", "barber-shop-api"],
  ),
  T(
    "frontend-spas",
    "Frontend & SPAs",
    "Angular, React, TypeScript e componentização",
    "Aplicações SPA com Angular (componentes, rotas, data binding) e React + TypeScript (hooks, context, rotas). Inclui Pokédex, blog Angular e clones de BuzzFeed.",
    "LayoutDashboard",
    "from-rose-500/20 to-rose-500/5",
    [
      "angular-blog",
      "angular-buzzfeed-quizz-clone",
      "js-developer-pokedex",
      "barber-shop-ui",
      "desafio02-ts",
      "desafio03-ts",
    ],
  ),
  T(
    "fullstack-com-ia",
    "Fullstack com IA",
    "Node + React + OpenAI end-to-end",
    "Aplicação fullstack real com backend Node + OpenAI SDK, frontend React consumindo a API, chat ao vivo e design moderno. Projeto-síntese de Fullstack + IA.",
    "Bot",
    "from-violet-500/20 to-violet-500/5",
    ["node-react-chatgpt-clone"],
  ),
  T(
    "ia-machine-learning",
    "IA & Machine Learning",
    "Copilots, GPT-4, Azure ML e pipelines",
    "Projetos de IA aplicada: copiloto de desenvolvimento (AST + LLM), pipeline Azure ML (train/evaluate/deploy) e engenharia de prompts estruturada.",
    "BrainCircuit",
    "from-sky-500/20 to-sky-500/5",
    ["ai-copilot-project", "azure-ai-project"],
  ),
  T(
    "grafos-neo4j",
    "Grafos & Neo4j",
    "Cypher, modelagem de grafos e analytics",
    "Modelagem e análise de grafos com Neo4j: schema com constraints, relações, queries de recomendação, detecção de comunidades e análise de influenciadores.",
    "Share2",
    "from-teal-500/20 to-teal-500/5",
    [
      "music-recommendation-graph",
      "social-network-analysis",
      "streaming-graph-model",
    ],
  ),
  T(
    "seguranca-ofensiva",
    "Segurança Ofensiva",
    "Malware, bruteforce, cripto e phishing",
    "Trilha de cibersegurança ofensiva: simulador de malware (keylogger/ransomware), bruteforce com Medusa, criptografia simétrica e análise de phishing. Sempre com mitigações documentadas.",
    "ShieldAlert",
    "from-red-500/20 to-red-500/5",
    [
      "malware-simulator",
      "medusa-bruteforce",
      "desafio-modulo2-cibersecurity",
      "cibersecurity-desafio-phishing",
    ],
  ),
  T(
    "devops-iac",
    "DevOps & IaC",
    "Terraform, Azure Pipelines e shell IaC",
    "Infraestrutura como código com Terraform (VMs, rede, banco), Azure Pipelines CI/CD e scripts shell Linux para provisionamento automatizado de servidores.",
    "GitBranch",
    "from-orange-500/20 to-orange-500/5",
    ["auladevopsfundamentals", "linux-projeto1-iac", "linux-projeto2-iac"],
  ),
  T(
    "blockchain-solidity",
    "Blockchain & Solidity",
    "ERC-20, ERC-721, DAO e Remix",
    "Smart contracts em Solidity: token ERC-20 completo (mint/burn), conceito de NFT (ERC-721), governança DAO e uso do Remix IDE.",
    "Coins",
    "from-yellow-500/20 to-yellow-500/5",
    ["Token", "DAO", "NFT"],
  ),
  T(
    "prompt-engineering",
    "Prompt Engineering",
    "Ebooks, podcasts, artigos e labs com IA",
    "Engenharia de prompts para criação de conteúdo: ebooks, podcasts sintetizados, artigos gerados via IA, NotebookLM e labs de detecção de conteúdo sintético.",
    "Sparkles",
    "from-fuchsia-500/20 to-fuchsia-500/5",
    [
      "prompts-recipe-to-create-a-ebook",
      "prompts-for-podcast-generate-by-ia",
      "prompts-for-article-generate-by-ia",
      "notebooklm",
      "lab-natty-or-not",
      "projeto_vendas",
    ],
  ),
  T(
    "desafios-net",
    "Desafios .NET",
    "Fundamentos, POO, testes e Minimal API",
    "Trilha .NET da DIO: fundamentos (estacionamento), POO (Smartphone/Iphone/Nokia), testes unitários com xUnit e Minimal API .NET 9 com Cosmos DB + Blob Storage.",
    "FileCode2",
    "from-cyan-500/20 to-cyan-500/5",
    [
      "trilha-net-fundamentos-desafio",
      "trilha-net-poo-desafio",
      "trilha-net-testes-unitarios-desafio",
      "NetflixCatalogManager",
    ],
  ),
];

export const trailBySlug = (slug: string) => trails.find((t) => t.slug === slug);

export const projectsForTrail = (trail: Trail) => {
  const set = new Set(trail.projectNames);
  return projects.filter((p) => set.has(p.name));
};

export const trailSlugs = trails.map((t) => t.slug);
