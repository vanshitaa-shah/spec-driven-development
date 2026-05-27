## Why

This is a greenfield Next.js application that needs a complete authentication system and theming layer before any other features can be built. Without auth, there is no protected surface; without theming, the visual contract is undefined.

## What Changes

- **NEW** `/sign-up` page — full-name, email, password, confirm-password form with Zod validation and Supabase `signUp()`
- **NEW** `/sign-in` page — email, password form with show/hide toggle, Supabase `signInWithPassword()`
- **NEW** `/dashboard` page — protected Server Component showing user email and sign-out button
- **NEW** `middleware.ts` — edge route guard: refreshes Supabase session tokens, redirects unauthenticated users away from `/dashboard`, redirects authenticated users away from auth pages
- **NEW** Supabase client utilities — browser client, server client, middleware client (all via `@supabase/ssr`)
- **NEW** Zod validation schemas for sign-up and sign-in forms
- **NEW** `ThemeProvider` root layout wrapping the app with `next-themes` (system default, class attribute)
- **NEW** `ThemeToggle` component — animated sun/moon icon using framer-motion, persists preference in localStorage
- **NEW** Global CSS variables for all theme colors (`--background`, `--foreground`, `--card`, `--input`, `--border`, `--primary`, `--primary-foreground`, `--error`)
- **NEW** Reusable `Button` and `Input` UI components, fully dark-mode aware
- **NEW** `Navbar` component on dashboard with theme toggle and sign-out

## Capabilities

### New Capabilities

- `user-authentication`: Sign-up, sign-in, sign-out flows backed by Supabase Auth (email + password, email confirmation disabled). Route protection via middleware with session refresh.
- `theme-switching`: System-preference-aware dark/light mode via next-themes. Animated toggle. No flash on load. All components carry `dark:` Tailwind classes.

### Modified Capabilities

_(none — greenfield project)_

## Impact

**Dependencies added:** `next`, `@supabase/supabase-js`, `@supabase/ssr`, `next-themes`, `react-hook-form`, `@hookform/resolvers`, `zod`, `framer-motion`

**Environment variables required:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`

**Supabase project config:** Email confirmation must be disabled in the Supabase dashboard for the sign-up→dashboard direct flow to work.

**No existing code is modified** — this is a complete greenfield build on top of the empty scaffold.
