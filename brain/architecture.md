---
slug: architecture
title: System architecture
role: system architecture
updated: "2026-07-02T09:00:11"
---

# System architecture

React 18 + TypeScript + Vite + Tailwind. Contenido centralizado principalmente en `src/data/constants.ts`; secciones en `src/components/sections`; componentes UI en `src/components/ui`.

```mermaid
graph TD
  App[App.tsx] --> Sections[src/components/sections]
  Sections --> Data[src/data/constants.ts]
  Sections --> UI[src/components/ui]
  UI --> AI[src/lib/ai + api/minimax-lead.js]
  Build[Vite build] --> Docs[docs/ deploy gh-pages]
```
