# CLAUDE.md — Agent Protocol

Personal portfolio site for **Kelvin Benzali** (Senior Software Engineer at Grab; before that Tokopedia / ByteDance).
Single-person personal brand, one product surface: the site itself. Live at `www.kelvinbenzali.com`.

## Stack

- **Framework:** Next.js 14.2 (App Router, React Server Components)
- **Language:** TypeScript 5.5 (`strict: true`)
- **UI:** React 18.3, Tailwind CSS 3.4, Plus Jakarta Sans (`next/font/google`)
- **Data / auth:** Supabase (`@supabase/ssr`) — analytics events + email/OAuth auth
- **Icons:** `lucide-react` (UI glyphs), `react-icons/si` + `/fa` + `/bi` (brand marks)
- **Animation:** GSAP (hero typewriter only)
- **Hosting / telemetry:** Vercel, `@vercel/analytics`, `@vercel/speed-insights`

> The frontend is **Next.js, not plain React** — server components are the default; reach for `'use client'` only when a component needs browser APIs, state, or effects.

## Layout

```
app/            App Router routes + layout + globals.css
  page.tsx        Home (hero, about, work, contact, footer) — async RSC
  project/        Projects timeline page — async RSC
  login/ private/ Supabase-auth utility pages (bare, unbranded — intentionally so)
  auth/ api/      OAuth callback, signout, session-cookie route handlers
components/      Section + primitive components (About, Contact, Header, WorkCard, ...)
utils/lib/       Analytics + request helpers (event, req, country, user-agent, icon, ...)
utils/supabase/  SSR/client/route Supabase factories
middleware.ts    Issues sticky `sid` session cookie on every request
public/          Images, favicons, project media
```

## Key docs & agents

- **[specs/DESIGN.md](specs/DESIGN.md)** — architecture, component inventory, known issues.
- **[design-system/project/README.md](design-system/project/README.md)** — brand book. Read it before any UI work; exact values are in `tokens.json` beside it.
- **`.claude/agents/coder.md`** — the frontend coder agent (persona, rules, best-practice protocol for this stack). Use it for feature/component implementation.

## `./design-system` is reference, not app code

Generated from the site's own components, so it matches what ships. Never import from it in `app/` or `components/`. After changing a component, colour or size, follow [design-system/README.md](design-system/README.md) to rebuild it. The older Claude Design handover is in `design-system/archive/` and is out of date; do not design from it.

## Commands

```bash
npm run dev               # local dev server → http://localhost:3000
npm run build             # production build
npm start                 # serve production build
npm run lint              # next lint (eslint-config-next)
npm run generate:favicons # regenerate favicon assets
```

Requires `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in the environment. Analytics writes are skipped on `localhost` / non-production, so the About dashboard shows empty data locally — this is expected.

## Working conventions

- **Server-first:** fetch data in async server components (see `app/page.tsx` → `AboutSection`). Keep client components small and leaf-level.
- **Style with Tailwind utilities**, not custom CSS. The only bespoke CSS lives in `app/globals.css` (`.container-max`, typing-dot keyframes).
- **Accent is emerald** (`emerald-400/500`), not the `brand` sky-blue in `tailwind.config.js` (declared but unused). See the brand book.
- **Never commit secrets.** Supabase keys come from env, never hard-coded.
- Match the surrounding file's idiom, spacing, and comment density when editing.
