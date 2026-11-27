# Site Portfólio DIO

Site de portfólio profissional em Next.js 16 + TypeScript + Tailwind CSS 4 + shadcn/ui.

## Como rodar

```bash
npm install
npm run dev
```

Acesse http://localhost:3000

## Como fazer deploy na Vercel

```bash
npm install -g vercel
vercel --prod
```

## Estrutura

- `src/app/` — páginas (App Router)
- `src/components/` — componentes reutilizáveis
- `src/data/` — dados dos 47 projetos e 11 trilhas
- `src/lib/` — utilitários

## Personalização

- **Dados dos projetos**: edite `src/data/projects.ts` (gerado por `scripts_analise/gen_projects_ts.py`)
- **Dados das trilhas**: edite `src/data/trails.ts`
- **Links sociais**: já configurados para Adam Gabriel (GitHub, LinkedIn, e-mail)

## Stack

- Next.js 16 (App Router, SSG)
- React 19
- TypeScript estrito
- Tailwind CSS 4
- shadcn/ui
- lucide-react (ícones)
- next-themes (dark mode)
