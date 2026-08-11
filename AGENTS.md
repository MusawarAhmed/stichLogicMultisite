# AGENTS.md — Stitch Logic Multisite

Guidance for AI coding agents working in this repository. Keep this file concise and link to detailed docs rather than duplicating them.

## Project Overview

**Stitch Logic** is a Next.js 15 (App Router) multisite platform combining an e-commerce hub, an education/LMS (Virtual University handouts, past papers, quizzes), SaaS controls, promo landings, and user management. It has two top-level route groups:

- `app/(frontend)/` — public marketing + learner-facing pages (white theme, orange `#F27D26` accents)
- `app/admin/` — admin console (dark default, toggleable light/dark via `AdminThemeContext`)

Auxiliary: `grab-link/` (Chrome MV3 extension for link extraction) and `parse_papers.js` (Node script that parses `papers.txt` → `lib/current_papers.json`).

## Commands

```bash
npm run dev      # next dev -p 3000
npm run build    # next build
npm run start    # next start -p 3000
npm run lint     # eslint .
npm run clean    # next clean
```

## Tech Stack

- **Next.js 15.4.9** (App Router, `reactStrictMode: true`), **React 19.2.1**, **TypeScript 5.9.3** (strict, `target: ES2017`, `moduleResolution: bundler`)
- **Tailwind CSS v4** via `@import "tailwindcss"` in `app/globals.css`; PostCSS plugin `@tailwindcss/postcss` + autoprefixer
- **lucide-react** icons, **recharts** charts, **papaparse** CSV parsing
- **clsx** + **tailwind-merge** via `cn()` in `lib/utils.ts`
- **@supabase/supabase-js** — used **only** for the e-commerce cart (see `lib/supabase.ts`); all other data is client-side localStorage
- Path alias: `@/*` → `./*`

## Architecture & Conventions

### Route groups
- `app/(frontend)/layout.tsx` — public nav (Commerce/Learning/SaaS/Promo/VU Handouts/Past Papers/Quizzes) + `UserMenu`. White theme.
- `app/admin/layout.tsx` — wraps children in `AdminThemeProvider` + `Suspense` + `AdminLayoutClient`. Dark default.
- `app/layout.tsx` — root layout, `suppressHydrationWarning` on `<body>`, title "Stitch Logic".

### Client components
Nearly every page/component starts with `'use client'` because they use hooks, router, or `lib/db.ts`. Add `'use client'` at the top of any file using `useState`/`useEffect`/`useSearchParams`/`localStorage`/`db*` functions.

### Data layer (`lib/db.ts`)
- `'use client'` hybrid storage: localStorage-backed with seed defaults. Storage keys prefixed `stitch_db_*`.
- Helpers: `getStoredData`/`setStoredData`. Async CRUD: `dbGet*`, `dbSave*`, `dbDelete*`, `dbAddLog`, `dbClearLogs`, `dbFlushCache`, `dbGetQuizQuestions`.
- Entities: products, courses, materials, campaigns, users, logs, quizzes, past_papers.
- Imports seed data from `./current_papers.json` (VU past papers; course-code regex `[A-Za-z]{2,5}\s*\d{3}[A-Za-z]?`).
- **Auth** is a stub: `localStorage.getItem('currentUser')` + `auth-change` window event (see `UserMenu.tsx`).

### Supabase (`lib/supabase.ts`)
- Hardcoded URL `https://vtramlsozmehimgqzvva.supabase.co`; anon key from `NEXT_PUBLIC_SUPABASE_ANON_KEY` (with fallback).
- Schema in `supabase-schema.sql`: `products`, `cart_sessions`, `cart_items`, `wishlists`, `wishlist_items`, plus `merge_guest_cart` function and RLS policies.

### UI conventions
- **`cn()`** (`lib/utils.ts`) for className merging — always use it, never concatenate conditionals by hand.
- **`ActionButton`** (`components/UIFeedback.tsx`): `variant` prop is one of `primary` | `secondary` | `purple` | `teal` | `danger` (there is **no** `orange` variant — `primary` is the orange brand button). Supports `loading` prop.
- **`notify(message, type)`** for toasts (`type`: `success` | `error` | `info`; auto-dismiss 3.5s). Render `<ToastContainer />` once per layout.
- **`setGlobalLoading(true/false)`** + `<PreloaderBar />` for top loading bar.
- **Admin theme**: `useAdminTheme()` from `AdminThemeContext`; persisted to localStorage key `stitch_admin_theme`. Provider wraps children in `admin-light-mode`/`admin-dark-mode` div.
- **Brand color**: `#F27D26` (orange). Module accent colors: commerce orange, education purple `#A855F7`, SaaS blue `#60A5FA`, promo yellow `#EAB308`, users green `#4ADE80`, handouts teal `#14B8A6`.
- **`useIsMobile()`** (`hooks/use-mobile.ts`): breakpoint 768px.

### Admin nav structure (`AdminLayoutClient.tsx`)
01 E-COMMERCE (`/admin/ecommerce`) · 02 EDUCATION & LMS (`/admin/education`, with `?tab=` subItems: courses/materials/past_papers/quizzes) · 03 SAAS CONTROLS (`/admin/dashboard`) · 04 PROMO LANDINGS (`/admin/promo`) · 05 USER MANAGEMENT (`/admin/users`).

## Pitfalls & Notes

- **Documentation drift**: `project-documentation.md` and `README.md` reference deps/configs not in `package.json` (e.g. `GEMINI_API_KEY`, `@google/genai`, `motion`, `firebase-tools`). **Trust `package.json` as the source of truth.** `metadata.json` references a server-side Gemini capability that is not wired into the app.
- **Build config**: `eslint.ignoreDuringBuilds = true` (lint errors won't fail builds), but `typescript.ignoreBuildErrors = false` (TS errors **will** fail builds — keep types clean).
- `PDFViewer.tsx` is a stub with implementation notes (react-pdf/react-pdf-highlighter not installed).
- `grab-link/` is a standalone Chrome extension — do not import it from the Next.js app.

## Further Reading

- `project-documentation.md` — comprehensive master doc (executive summary, changelog, full supabase schema, annotated source). Note its package.json snippet is outdated.
- `supabase-schema.sql` — DDL + RLS for the cart/wishlist tables.
- `parse_papers.js` — how `lib/current_papers.json` is generated from `papers.txt`.
