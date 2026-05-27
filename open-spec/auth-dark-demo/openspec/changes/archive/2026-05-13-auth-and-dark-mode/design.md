## Context

Greenfield Next.js application. No existing auth or theming infrastructure exists. The app will be built entirely with the App Router paradigm. The primary constraints are: TypeScript strict mode, no UI component libraries (Tailwind only), and Supabase as the sole auth provider.

Supabase Auth with App Router requires three distinct client instances because cookies are the session transport and each rendering context has different cookie access rules:

- **Browser client** — reads/writes cookies via the browser in Client Components
- **Server client** — reads cookies from request headers in Server Components
- **Middleware client** — reads and writes cookies on both request and response at the edge

## Goals / Non-Goals

**Goals:**
- Complete sign-up, sign-in, sign-out flows backed by Supabase
- Edge middleware protecting `/dashboard`, with session token refresh on every request
- Persistent system-default dark/light mode with no hydration flash
- All UI built with Tailwind CSS + CSS variables only
- TypeScript strict compliance throughout

**Non-Goals:**
- OAuth / social login providers
- Email confirmation flow (disabled in Supabase dashboard)
- Magic link or OTP authentication
- Role-based access control
- User profile editing
- Password reset / forgot password flow

## Decisions

### Decision 1: `@supabase/ssr` for all Supabase client creation

**Choice:** Use `@supabase/ssr` exclusively rather than `@supabase/supabase-js` directly.

**Rationale:** `@supabase/ssr` provides `createBrowserClient`, `createServerClient`, and a middleware factory that handle cookie-based session storage correctly for each rendering context. Using the raw `supabase-js` client in Server Components would result in missing or stale sessions because it defaults to localStorage, which is unavailable server-side.

**Alternatives considered:**
- `@supabase/auth-helpers-nextjs` — deprecated, replaced by `@supabase/ssr`
- `@supabase/supabase-js` directly — requires manual cookie handling, error-prone

---

### Decision 2: Session refresh in middleware (not Server Components)

**Choice:** `middleware.ts` calls `supabase.auth.getUser()` on every request, which triggers token refresh and writes updated cookies back to the response.

**Rationale:** If refresh only happened in Server Components, a user with an expired access token but valid refresh token would hit the middleware guard before any Server Component could refresh it, causing a phantom logout. The middleware is the only place that can both read cookies from the request AND write updated cookies to the response before the route handler runs.

**Alternatives considered:**
- Refresh only in Server Components — would cause phantom logouts on token expiry
- No refresh (rely on Supabase auto-refresh) — auto-refresh only works in browser context, not SSR

---

### Decision 3: `next-themes` with `attribute="class"` for dark mode

**Choice:** `next-themes` ThemeProvider with `attribute="class"` and `defaultTheme="system"`, injecting the `dark` class on `<html>`.

**Rationale:** Tailwind's `dark:` variant requires the `dark` class on a parent element. Setting it on `<html>` means every component in the tree can use `dark:` prefixes without additional context. `next-themes` handles localStorage persistence and system preference detection automatically.

**FOWT mitigation:** `suppressHydrationWarning` on `<html>` is required. Without it, React will warn (and sometimes mismatch) because the server renders without knowing the user's stored theme preference. `next-themes` injects the correct class via a blocking script before React hydrates.

**Alternatives considered:**
- CSS media query approach — doesn't support user override without JS
- Manual localStorage read in `_document` — not available in App Router, requires custom solution

---

### Decision 4: Generic error messages for auth failures

**Choice:** All Supabase auth errors surface as a single message: "Invalid credentials. Please try again."

**Rationale:** Specific error messages ("no account found with this email", "wrong password") enable account enumeration attacks. A generic message prevents an attacker from confirming whether an email address has a registered account.

---

### Decision 5: CSS variables in `globals.css` for all theme colors

**Choice:** Define `--background`, `--foreground`, `--card`, `--input`, `--border`, `--primary`, `--primary-foreground`, `--error` as CSS variables in `:root` (light) and `.dark` (dark) selectors. Reference them in Tailwind config via `extend.colors`.

**Rationale:** Centralising theme colors as CSS variables means a single source of truth for both themes. Components use semantic names (`bg-background`, `text-foreground`) rather than raw Tailwind color values, making theme changes a one-file edit.

---

### Decision 6: Form state in Client Components, data fetching in Server Components

**Choice:** `SignInForm` and `SignUpForm` are `"use client"` components (react-hook-form requires DOM access). The dashboard `page.tsx` is a Server Component — it calls `supabase.auth.getUser()` server-side with no client JS.

**Rationale:** Keeps the client bundle small. The dashboard only needs to read user data once on load; there's no interactivity that requires a client component at the page level. The sign-out button on the dashboard is isolated in a small `SignOutButton` client component that calls `supabase.auth.signOut()`.

## Risks / Trade-offs

**[Risk] Middleware runs on every request including static assets** → Mitigation: Scope the middleware matcher to exclude `/_next/`, `/favicon.ico`, and other static paths using the `config.matcher` export.

**[Risk] `suppressHydrationWarning` suppresses all hydration warnings on `<html>`, potentially masking real issues** → Mitigation: This is the standard next-themes pattern and accepted practice. Keep it scoped only to `<html>`.

**[Risk] `getUser()` in middleware makes a Supabase network call on every navigated request** → Mitigation: Supabase's `@supabase/ssr` uses the cached session from cookies when the token is still valid; a network call only occurs on token refresh. Acceptable for this scale.

**[Risk] Email confirmation disabled means any valid email format can create an account** → Mitigation: Zod validates email format client-side. This is an accepted trade-off for the scope of this project. Can be re-enabled in Supabase dashboard at any time.

## Open Questions

_(none — all decisions made during explore phase)_
