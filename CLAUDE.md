# Dratenkko Portfolio — CLAUDE.md

## Project Overview

This is the personal portfolio website of **Sebastian Vargas B.** (GitHub: Dratenkko, sebavb.dev). Built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion. Features a MiniMax-powered AI assistant in an interactive terminal UI.

## Tech Stack

- **Frontend:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **AI:** MiniMax API (via /api/chat endpoint)
- **Icons:** Lucide React
- **Fonts:** Google Fonts (custom)

## Key Files

- `src/pages/api/chat.ts` — MiniMax API proxy endpoint
- `src/components/ui/InteractiveTerminal.tsx` — AI chat terminal UI
- `src/data/constants.ts` — All portfolio content (skills, projects, experience)
- `src/components/sections/` — Page sections (Hero, Experience, Skills, Projects, etc.)
- `.env` — Contains `VITE_MINIMAX_API_KEY` (NEVER commit this)

## Commands

```bash
pnpm install    # Install deps
pnpm dev        # Start dev server (http://localhost:5173)
pnpm build      # Production build
pnpm preview    # Preview production build
```

## Design Principles (UI/UX Pro Max)

- **Minimalism + Dark Mode first** — clean, professional aesthetic
- **Responsive** — works on mobile, tablet, desktop
- **Performance** — lazy loading, optimized images, minimal JS
- **Accessibility** — semantic HTML, keyboard navigation, proper contrast
- **Typography** — clear hierarchy with Google Fonts

## API

### POST /api/chat

Body:
```json
{ "message": "string", "history": [{ "role": "user|assistant", "content": "string" }] }
```

Response:
```json
{ "response": "string" }
```

MiniMax API key must be set in `VITE_MINIMAX_API_KEY`.

## Workflow

1. Make surgical changes — touch only what you must
2. Test after each change
3. Keep it simple — no over-engineering
4. Define success criteria before starting

<!-- BEGIN brain.md -->
## Project Brain

This project keeps a **Project Brain**: a persistent memory layer of its durable decisions, requirements, and constraints. Read `./BRAIN.md` for the full read/write contract.
@import ./BRAIN.md

Use it actively:
- Before any task or discussion, load the relevant brain context with the `brain` CLI's read commands.
- Whenever a decision, requirement, constraint, or durable insight surfaces — in discussion or in code — record it with the `brain` CLI before moving on; don't wait to be asked.
- All reads and writes go through the `brain` CLI — never hand-edit brain files.

The brain skills (`brain-setup`, `brain-page`, `brain-ingest`, `brain-bootstrap`) are installed in your global skills directory.
<!-- END brain.md -->
