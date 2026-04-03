# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server (requires build first)
npm run lint     # Run ESLint
```

No test runner is configured yet.

## Architecture

This is a **Next.js 16.2.2** app using the **App Router** with TypeScript and Tailwind CSS v4.

- `app/` — App Router pages and layouts. `layout.tsx` is the root layout; `page.tsx` is the home route.
- `app/globals.css` — Global styles; imports Tailwind and defines CSS variables for light/dark theming.
- `public/` — Static assets served at the root path.
- Path alias `@/*` resolves to the project root.

**Styling:** Tailwind CSS v4 via `@tailwindcss/postcss`. No `tailwind.config.*` file — v4 uses CSS-first configuration.

**Fonts:** Geist Sans and Geist Mono loaded via Next.js font optimization in `app/layout.tsx`.

TypeScript is in strict mode. ESLint uses the flat config format (`eslint.config.mjs`).
