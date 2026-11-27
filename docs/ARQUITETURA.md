# Cursos Telegram Hub (`cursos-telegram-hub`) — Arquitetura

> Documento em Markdown (compatível com Obsidian e agentes de IA).

## 1. Visão Geral
- **Nome:** Cursos Telegram Hub (`cursos-telegram-hub`)
- **Stack:** Página estática (`index.html`, Vercel `vercel.json`) + Componente React/TypeScript (`CoursesTelegramHub.tsx`).

## 2. Estrutura do Projeto
- `index.html`: Página publicada na Vercel com catálogo e cards de canais do Telegram.
- `CoursesTelegramHub.tsx`: Componente React com filtro de categorias (`ia & automação`, `programação`, `marketing & vendas`, `design`) e interface `TelegramChannelItem`.
- `privacidade.html`, `termos.html`, `robots.txt`, `sitemap.xml`, `vercel.json`.

## 3. Regras para IA
1. **Sincronia entre Catálogo e UI:** Se atualizar canais ou categorias em `CoursesTelegramHub.tsx`, manter consistência com `index.html` e vice-versa.
2. **Tipagem:** Preservar a interface `TelegramChannelItem` em `CoursesTelegramHub.tsx`.
