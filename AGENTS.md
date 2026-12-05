<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This project uses Next.js `16.2.7`. APIs, conventions, routing behavior, and build defaults may differ from older Next.js versions. Before writing or changing Next.js code, read the relevant local guide in `node_modules/next/dist/docs/` and heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Agent Guide

## Project Snapshot

- Product: `Devforcode Ecommere`, a Thai-language premium scripts/source-code ecommerce landing page.
- Stack: Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, `lucide-react`.
- Source root: `src/`.
- UI sections live in `src/components/`.
- Client-side scroll reveal behavior lives in `src/hooks/useScrollReveal.ts`.
- Static assets live in `public/`.

## Design Aesthetics & Theme

**Theme**: Premium Monochrome (White/Charcoal)
The project recently moved from a dark gradient theme to a clean white/dark-gray monochrome theme.

**Design Tokens (defined in `src/app/globals.css` via Tailwind v4 `@theme inline`)**:
- Background primary: `#FFFFFF`
- Background secondary: `#F5F5F7`
- Background card: `#F9F9FB`
- Text primary: `#1A1A2E` (Charcoal)
- Text secondary: `#5A5A72`
- Accent primary: `#1A1A2E`
- Accent secondary: `#3A3A52`
- Shadow base: `rgba(0, 0, 0, 0.08)` to `rgba(0, 0, 0, 0.15)`

**Key Rules for UI Components**:
1. **NO Purple/Blue Gradients**: Never use `#667EEA` or `#764BA2`. If a gradient is needed, use subtle dark gradients (e.g., `#1A1A2E` to `#3A3A52`).
2. **Typography**: Use Google Fonts `Space Grotesk` (for headings/display) and `Noto Sans Thai` (for body text). These are configured in `layout.tsx` and available as `--font-display` and `--font-body`.
3. **Icons**: Use `lucide-react`. Do NOT use emojis.
4. **Interactions**: Maintain existing 3D card tilt effects, infinite marquees, and scroll-triggered reveal animations.

## Next.js 16 & Tech Stack Rules

- `next dev` and `next build` use Turbopack by default in Next 16. Do not add `--turbopack`.
- Use App Router conventions under `src/app`.
- Keep `layout.tsx` and other non-interactive route files as Server Components.
- Add `'use client'` only at the smallest practical interactive boundary.
- Do not import Node-only modules from code that can enter the client bundle.
- TypeScript is strict. Prefer explicit prop types for components.

## Development Commands

```bash
npm run dev
npm run lint
npm run build
```

Run `npm run build` when changing routing, metadata, fonts, config, global CSS, or anything likely to affect production output.
