# DESIGN.md — Kelvin Benzali Portfolio

Design and front-end architecture specification for **kelvinbenzali.com**, the personal
portfolio of Kelvin Benzali (Senior Software Engineer, Tokopedia / ByteDance).

This document covers architecture and points to the design system. Checked against the live
site on 30 December 2026: production and this repository render the same markup and styles.

> Visual rules live in [`design-system/project/README.md`](../design-system/project/README.md)
> (brand book) and [`tokens.json`](../design-system/project/tokens.json) (values with usage notes).
> Browse them with live previews at https://claude.ai/artifact/8ktuAxC9hPGJaXeUAAwZ3m (private).
> The app never imports from `design-system/`. When the two disagree, the shipped code wins:
> update the design system.

---

## 1. Product overview

A one-person personal brand with a deliberately small surface:

| Route | Type | Purpose |
| --- | --- | --- |
| `/` | Public, async RSC | Hero → About (+ live analytics) → Work → Lumin Novel (freelance) → Contact → Footer |
| `/project` | Public, async RSC | Vertical timeline of major projects (2019–2026) |
| `/login` | Client | Supabase email/password + Google/GitHub OAuth — **bare, unbranded** |
| `/private` | RSC (guarded) | Authenticated landing; redirects to `/login` if signed out |
| `/auth/callback`, `/auth/signout`, `/api/session` | Route handlers | OAuth exchange, signout, session-cookie priming |

**Voice:** first person, understated, competence-first. Kelvin states what he *did* and what it
*achieved* — backed by specific numbers ("~20% infrastructure cost", "40–50% faster regression
tests"), never superlatives. Sentence case for copy, title case for project titles, metric labels
and status pills, uppercase only for the eyebrow line and date chips. No emoji; country flags in
the dashboard are images from flagcdn.com. The footer is an
engineer-to-engineer colophon crediting the actual build tools.

---

## 2. Tech stack & architecture

### 2.1 Stack

- **Next.js 14.2 App Router** — React Server Components by default.
- **TypeScript 5.5**, `strict: true`, `moduleResolution: "bundler"`, path style is relative imports (no `@/` alias configured).
- **Tailwind CSS 3.4** — utility-first; content globs cover `app/` and `components/`.
- **Plus Jakarta Sans** via `next/font/google` (weights 400/500/600/700), exposed as `--font-jakarta`.
- **Supabase** (`@supabase/ssr`) — traffic analytics + auth.
- **GSAP** — used in exactly one place (the hero typewriter cursor blink / timing in `TextType`).
- **Vercel Analytics + Speed Insights** mounted in the root layout.

### 2.2 Rendering model

Server-first. The two content pages are `async` server components that `await insertEvent(path)`
(fire-and-forget analytics) and, for the home page, `await` Supabase RPCs for the About dashboard.

`'use client'` is used only where the browser is genuinely required:

| Client component | Why it's a client |
| --- | --- |
| `components/DashboardPanel.tsx` | Tab state (`useState`), `useMemo` totals |
| `components/DonutChart.tsx`, `components/TrafficLineChart.tsx` | Hover state |
| `components/LuminNovel.tsx` | Self-advancing screens, pause on hover |
| `components/ProjectImageGallery.tsx` | Lightbox state, Escape key |
| `components/TextType.tsx` | GSAP, `useEffect`, `IntersectionObserver` |
| `components/InitSession.tsx` | `useEffect` fetch to prime the session cookie |
| `app/login/page.tsx` | Form state + Supabase browser client |

**Rule:** keep client components leaf-level and small. Data fetching stays in server components;
pass plain serializable props down to client leaves (see `AboutSection` → `DashboardPanel`).

### 2.3 Data & analytics flow

```
request → middleware.ts (sets httpOnly `sid` cookie, injects x-session-id header)
        → RSC page renders → insertEvent(path)
             → reads headers (country, UA, referrer, IP), hashes IP (sha256),
               detects OS/browser, filters bots + non-navigations + localhost,
               inserts a row into Supabase `traffic_events`
        → AboutSection runs 10 Supabase RPCs in Promise.all
             (page views, unique visitors, by country/device/browser/os/referrer, daily traffic)
        → DashboardPanel renders metric cards, a line chart, donuts and ranked bars
```

- `utils/supabase/` provides three client factories: `server.ts` (RSC, cookie-read-only),
  `client.ts` (browser), `route.ts` (route handlers).
- `utils/lib/` holds pure helpers: `event.ts` (insert), `req.ts` (header readers), `country.ts`
  (ISO→name via `Intl.DisplayNames`), `user-agent.ts` (OS/browser detection), `encode.ts`
  (sha256), `date.ts`, `icon.tsx` (`getTechIcon` tech→glyph map).
- **Analytics is skipped on localhost / non-production** — the dashboard renders empty locally by design.

### 2.4 Auth

Supabase auth with email/password + Google/GitHub OAuth. `/private` is a server-guarded page
(`supabase.auth.getUser()` → `redirect('/login')`). These utility pages use bare unstyled form
elements and are **intentionally excluded from the design system** — they carry no branding.

---

## 3. Visual design

Read the [brand book](../design-system/project/README.md). The points most often missed:

- **Emerald is the only accent.** `emerald-500` for large figures, dots and punctuation;
  `emerald-700` for small text on light grounds. The `brand` sky-blue in `tailwind.config.js` and
  `--bg` / `--fg` in `globals.css` are declared but unused.
- **Radii:** `rounded-2xl` cards, photos, frames; `rounded-xl` tiles inside a card; `rounded-lg`
  dashboard bars; `rounded-md` tech tags; `rounded-full` chips and dots. Full-width blocks are square.
- **Grounds:** white, `#0f1b2a` (About), `#faf7f2` (Lumin Novel only), `#f3f3f3` (`/project`),
  `slate-800` (contact panel).
- **`font-extrabold` renders at 700**, because `app/layout.tsx` loads weights 400 to 700.
- **Header:** centred, 16px semibold. Scrolls away on `/`; `sticky` on `/project`.

---

## 4. Component inventory

Components live flat in `components/*.tsx`.

| Component | Kind | Notes |
| --- | --- | --- |
| `Header.tsx` | Server | Centred links, no logo. Props: `links[]`, `sticky`. Hides the `/` link below 640px. |
| `SocialLink.tsx` (`SocialLinks`) | Server | Gray to emerald icon row, `scale-110` on hover, opens in a new tab. |
| `About.tsx` (`AboutSection`) | **Async server** | Navy section; fetches 10 Supabase RPCs; prose plus `DashboardPanel`. |
| `DashboardPanel.tsx` | **Client** | Six tabs: Visitors, Countries, Devices, Browsers, OS, Referrers. |
| `MetricCard.tsx` | Used in client | Stat tile with a coloured delta. |
| `TrafficLineChart.tsx` | **Client** | Visitors and page views by day, hover tooltip. |
| `DonutChart.tsx` | **Client** | Devices and browsers; ring and legend hover together. |
| `StatBarRow.tsx` | Used in client | Countries, OS, referrers; gradient fill shows the share. |
| `WorkCard.tsx` | Server | Tinted full-width panel with a reveal bar on hover. |
| `LuminNovel.tsx` | **Client** | Freelance showcase: copy plus a rotating storefront mock-up. |
| `Contact.tsx` (`ContactSection`) | Server | "Say hi." heading, slate panel, portrait. |
| `ProjectTimelineCard.tsx` | Server | White project card: metrics, bullets, grouped tech tags, images. |
| `ProjectImageGallery.tsx` | **Client** | Card images with a full-screen lightbox. |
| `TextType.tsx` | **Client** | GSAP typewriter; the hero uses `loop={false}`. |
| `Button.tsx` | Server | Outlined button. Not used on public pages. |
| `InitSession.tsx` | **Client** | Primes the session cookie through `/api/session`. |

The hero, Work heading, footer and `/project` timeline rail are written inline in their pages.

---

## 5. Assets

- `public/`: shipped assets. Hero and contact photos, employer logos, `projects/`, `luminnovel/`,
  favicons, `manifest.json`.
- `design-system/`: reference only. See its [README](../design-system/README.md) for how to rebuild it.

---

## 6. Known issues on the live site

1. `public/Tokopedia_Logo.png` is 16 MB and is served as is (`images.unoptimized: true`).
2. The contact email breaks mid-word ("gmail.co / m") at a 1440px window.
3. The "View Project" link on Work panels shows only on hover: hidden from phones until tapped, and
   unseen when focused by keyboard.
4. `MetricCard.tsx` uses `text-m`, which is not a Tailwind class; labels fall back to 16px.
5. Small-text contrast is below 4.5:1 in the footer, the Lumin Novel eyebrow, the `/project` intro
   and the dashboard's faint captions.
6. The typewriter, live dot and slideshow ignore `prefers-reduced-motion`.
