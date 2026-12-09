# 🎓 Portfolio DIO — Adam

Portfolio pessoal desenvolvido como resultado da jornada na **Digital Innovation One (DIO)**, integrando um catálogo automatizado de **365 certificados** com um site moderno em Next.js.

---

## 📁 Estrutura do Projeto

```
portfolio/
├── certificates/              # local, ignorado pelo Git (PDFs hospedados no portfolio-completo)
├── projects/                  # Projetos desenvolvidos nos cursos DIO
│   ├── angular-blog/
│   ├── angular-buzzfeed-quizz-clone/
│   ├── barber-shop-api/       # Java + Spring Boot
│   ├── barber-shop-ui/        # Angular
│   ├── board/                 # Java + Liquibase
│   ├── champions-league-api/  # Node.js + Express
│   ├── cpf-validator/         # Node.js + Docker
│   ├── f1-api/                # TypeScript + Express
│   ├── js-developer-pokedex/  # JavaScript puro
│   ├── mario-kart/            # Node.js (simulação)
│   ├── music-recommendation-graph/  # Neo4j Cypher
│   ├── node-react-chatgpt-clone/    # React + Node.js + OpenAI
│   ├── podcast-manager/       # TypeScript
│   ├── santander-dev-week-2023/     # Java + Spring Boot
│   ├── qrcode-generator/      # Node.js
│   └── ...e mais 20+ projetos
├── scripts/                   # Ferramentas Python para o catálogo
│   ├── gerar_catalogo.py      # Script principal de extração
│   ├── certificados_dio.db    # Banco SQLite com metadados
│   └── certificados_dio.json  # JSON gerado (cópia de referência)
└── site/                      # Site portfolio em Next.js
    ├── public/
    │   └── data/
    │       └── certificados_dio.json  # Dados consumidos pelo site
    └── src/
        ├── app/               # App Router (Next.js 16)
        │   ├── certificados/  # Catálogo interativo de certificados
        │   ├── projetos/      # Galeria de projetos
        │   ├── trilhas/       # Trilhas de aprendizado
        │   ├── sobre/         # Sobre mim
        │   └── contato/       # Formulário de contato
        ├── components/
        │   ├── portfolio/     # Componentes específicos do portfolio
        │   └── ui/            # shadcn/ui (Radix UI + Tailwind)
        ├── lib/
        │   ├── certificados.server.ts  # Leitura do JSON (server-only)
        │   ├── certificados.ts         # Funções puras (client-safe)
        │   └── portfolio.ts            # Dados de projetos e trilhas
        └── types/
            └── certificado.ts          # Interface TypeScript
```

---

## 🚀 Rodando o Site

### Pré-requisitos

- [Node.js](https://nodejs.org/) 20+
- [pnpm](https://pnpm.io/) 9+

### Instalação e execução

```bash
cd site
pnpm install
pnpm run dev
```

O site estará disponível em **http://localhost:3000**.

### Build para produção

```bash
cd site
pnpm run build
pnpm start
```

---

## 🐍 Catálogo de Certificados (Script Python)

O script `gerar_catalogo.py` extrai automaticamente os dados de cada PDF usando **PyMuPDF** e gera o `certificados_dio.json`.

### Pré-requisitos

```bash
pip install pymupdf
# Tesseract (opcional, para PDFs escaneados):
# sudo apt install tesseract-ocr tesseract-ocr-por
```

### Como regenerar o catálogo

```bash
cd scripts

# Gera o JSON a partir do banco SQLite + PDFs
python gerar_catalogo.py

# Copia o JSON atualizado para o site
cp certificados_dio.json ../site/public/data/
```

### O que o script extrai de cada certificado

| Campo | Descrição |
|---|---|
| `arquivo` | Nome do arquivo PDF |
| `tipo` | `"Curso"` ou `"Bootcamp/Formação"` |
| `titulo` | Título do conteúdo certificado |
| `carga_horaria` | Horas do curso (número) |
| `data_emissao` | Data de emissão (`YYYY-MM-DD`) |
| `codigo_validacao` | Código único de validação DIO |

---

## 🛠️ Stack Tecnológica

### Site (Next.js)

| Tecnologia | Versão | Uso |
|---|---|---|
| Next.js | 16 | Framework React (App Router) |
| React | 19 | UI |
| TypeScript | 5.9 | Tipagem |
| Tailwind CSS | 4 | Estilização |
| shadcn/ui | — | Componentes (Radix UI) |
| Prisma | 6 | ORM |
| Framer Motion | 12 | Animações |
| Recharts | 2 | Gráficos |
| next-intl | 4 | Internacionalização |
| next-themes | — | Dark/Light mode |

### Scripts Python

| Tecnologia | Uso |
|---|---|
| PyMuPDF (fitz) | Extração de texto dos PDFs |
| SQLite3 | Banco de dados local dos certificados |
| Tesseract OCR | Fallback para PDFs escaneados |
| re (regex) | Limpeza de títulos com OCR garbage |

---

## 📊 Certificados em Números

- **365 certificados** extraídos e catalogados
- **81 títulos** corrigidos manualmente via OVERRIDES (OCR irrecuperável)
- **284 títulos** extraídos automaticamente via regex
- **0 títulos** com lixo de OCR no catálogo final

### Categorias cobertas

`Frontend` · `React / Next.js` · `Angular` · `Node.js / APIs` · `Java / Spring` · `.NET / C#` · `Python` · `TypeScript` · `DevOps / IaC` · `Cloud` · `Banco de Dados` · `IA / LLMs` · `Segurança` · `Blockchain` · `Linux` · `Git / GitHub`

---

## 🗺️ Arquitetura da Página de Certificados

```
/certificados (Server Component)
│
├── fetchCertificados()           ← lê o JSON via fs.readFile (server-only)
├── calcularStats()               ← totais, carga horária, áreas, anos
│
└── <CertificadosExplorer>        ← Client Component
    ├── Busca por título (texto livre)
    ├── Filtro por ano
    ├── Filtro por categoria
    ├── Filtro por tipo (Curso / Bootcamp)
    └── Paginação (50 por página)
```

A separação entre `certificados.server.ts` (usa `fs`, marcado com `import "server-only"`) e `certificados.ts` (funções puras, safe para o browser) evita o erro `Can't resolve 'fs'` no bundle do cliente.

---

## 📂 Projetos Destacados

| Projeto | Stack | Descrição |
|---|---|---|
| `barber-shop-api` | Java + Spring Boot | API REST de agendamento de barbearia |
| `champions-league-api` | Node.js + Express | API da Champions League com dados reais |
| `f1-api` | TypeScript + Express | API de Fórmula 1 com tipagem completa |
| `node-react-chatgpt-clone` | React + Node.js + OpenAI | Clone do ChatGPT com streaming |
| `board` | Java + Liquibase | Sistema de board Kanban com migrações |
| `santander-dev-week-2023` | Java + Spring Boot | Projeto do Santander Dev Week 2023 |
| `angular-blog` | Angular | Blog com roteamento e componentes reutilizáveis |
| `music-recommendation-graph` | Neo4j Cypher | Grafo de recomendação de músicas |
| `social-network-analysis` | Neo4j Cypher | Análise de redes sociais em grafo |
| `cpf-validator` | Node.js + Docker | Validador de CPF containerizado |

---

## 🔄 Fluxo de Atualização

Quando novos certificados chegarem:

```
1. Baixar o novo PDF → colocar em certificates/ (local) e publicar no portfolio-completo, que é o único repositório que hospeda os PDFs
2. cd scripts && python gerar_catalogo.py
3. cp certificados_dio.json ../site/public/data/
4. cd ../site && pnpm run build  (ou o site recarrega em dev)
```

---

## 📝 Licença

Projetos desenvolvidos como parte da trilha de aprendizado na [DIO — Digital Innovation One](https://www.dio.me/).
