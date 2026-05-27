## 1. Project Bootstrap

- [x] 1.1 Create Next.js project with TypeScript strict mode and App Router (`npx create-next-app@latest`)
- [x] 1.2 Install all dependencies: `@supabase/supabase-js`, `@supabase/ssr`, `next-themes`, `react-hook-form`, `@hookform/resolvers`, `zod`, `framer-motion`
- [x] 1.3 Configure `tailwind.config.ts` — set `darkMode: "class"` and extend colors with CSS variable references (`--background`, `--foreground`, `--card`, `--input`, `--border`, `--primary`, `--primary-foreground`, `--error`)
- [x] 1.4 Write `app/globals.css` — define all CSS variables in `:root` (light values) and `.dark` (dark values), add Tailwind base/components/utilities directives
- [x] 1.5 Create `.env.local` with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` placeholders
- [x] 1.6 Update `tsconfig.json` to ensure `strict: true` and path aliases (`@/*`)

## 2. Supabase Client Utilities

- [x] 2.1 Create `lib/supabase/client.ts` — browser client using `createBrowserClient` from `@supabase/ssr` (for use in `"use client"` components only)
- [x] 2.2 Create `lib/supabase/server.ts` — server client using `createServerClient` from `@supabase/ssr` with `cookies()` from `next/headers` (for Server Components)
- [x] 2.3 Create `lib/supabase/middleware.ts` — middleware client factory using `createServerClient` that reads from `request.cookies` and writes to `response.cookies`

## 3. Validation Schemas

- [x] 3.1 Create `lib/validations/auth.ts` — Zod schema for sign-in: email (valid format, required), password (required, min 6 chars)
- [x] 3.2 Add sign-up schema to `lib/validations/auth.ts` — adds fullName (required, min 2 chars), confirmPassword, and `.refine()` check that passwords match

## 4. Middleware

- [x] 4.1 Create `middleware.ts` at project root — instantiate middleware Supabase client, call `getUser()` to refresh session and write updated cookies to response
- [x] 4.2 Add redirect logic: unauthenticated user on `/dashboard` → redirect to `/sign-in`; authenticated user on `/sign-in` or `/sign-up` → redirect to `/dashboard`
- [x] 4.3 Add `config.matcher` to exclude `/_next/static`, `/_next/image`, `/favicon.ico`, and other static assets from middleware execution

## 5. Root Layout and Theme Provider

- [x] 5.1 Update `app/layout.tsx` — add `suppressHydrationWarning` to `<html>`, wrap children in `ThemeProvider` from `next-themes` with `attribute="class"` and `defaultTheme="system"`
- [x] 5.2 Ensure `app/layout.tsx` imports `globals.css`
- [x] 5.3 Create `app/page.tsx` — redirect root path to `/sign-in` using `redirect()` from `next/navigation`

## 6. Reusable UI Components

- [x] 6.1 Create `components/ui/Button.tsx` — accepts `variant`, `isLoading`, `disabled` props; renders loading spinner (framer-motion or CSS) when `isLoading=true`; full dark/light Tailwind styles
- [x] 6.2 Create `components/ui/Input.tsx` — accepts `label`, `error`, `type` props; renders label, input, and inline error message with fade-in animation (framer-motion); full dark/light Tailwind styles
- [x] 6.3 Create `components/ui/ThemeToggle.tsx` — `"use client"` component using `useTheme()` from `next-themes`; framer-motion animated sun/moon icon swap on click
- [x] 6.4 Create `components/ui/Navbar.tsx` — renders app name and `ThemeToggle`; accepts optional sign-out slot for dashboard usage

## 7. Auth Forms

- [x] 7.1 Create `components/auth/SignInForm.tsx` — `"use client"`; `useForm` with `zodResolver(signInSchema)`; email field, password field with show/hide toggle; submit calls browser Supabase client `signInWithPassword()`; on success `router.push("/dashboard")`; on error display generic message; `Button` shows loading state during submission
- [x] 7.2 Create `components/auth/SignUpForm.tsx` — `"use client"`; `useForm` with `zodResolver(signUpSchema)`; full name, email, password, confirm password fields; submit calls `signUp()`; on success redirect to `/sign-in`; on error display generic message; `Button` shows loading state during submission
- [x] 7.3 Create `components/auth/AuthCard.tsx` — centered card wrapper with fade-in framer-motion animation on mount; accepts `title`, `subtitle`, and `children`; full dark/light styles

## 8. Auth Pages

- [x] 8.1 Create `app/(auth)/sign-in/page.tsx` — Server Component; full-page centered layout; renders `ThemeToggle` and `AuthCard` wrapping `SignInForm`; link to `/sign-up`
- [x] 8.2 Create `app/(auth)/sign-up/page.tsx` — Server Component; full-page centered layout; renders `ThemeToggle` and `AuthCard` wrapping `SignUpForm`; link to `/sign-in`

## 9. Dashboard Page

- [x] 9.1 Create `app/dashboard/page.tsx` — Server Component; call `createServerClient` + `supabase.auth.getUser()`; if no user redirect to `/sign-in`; render `Navbar` and user email display
- [x] 9.2 Create `components/auth/SignOutButton.tsx` — `"use client"`; calls browser Supabase client `signOut()` then `router.push("/sign-in")`; styled using `Button` component
- [x] 9.3 Create `app/dashboard/loading.tsx` — loading skeleton for dashboard using Tailwind animate-pulse
- [x] 9.4 Create `app/dashboard/error.tsx` — `"use client"` error boundary with retry button

## 10. Verification

- [x] 10.1 Verify sign-up → redirect to `/sign-in` flow end-to-end
- [x] 10.2 Verify sign-in → redirect to `/dashboard` flow end-to-end
- [x] 10.3 Verify unauthenticated access to `/dashboard` redirects to `/sign-in`
- [x] 10.4 Verify authenticated user visiting `/sign-in` redirects to `/dashboard`
- [x] 10.5 Verify sign-out clears session and redirects to `/sign-in`
- [x] 10.6 Verify dark/light toggle works, persists on refresh, and no FOWT on load
- [x] 10.7 Verify all `dark:` classes are present on every component
- [x] 10.8 Verify TypeScript build passes with no `any` types (`tsc --noEmit`)
- [x] 10.9 Verify all pages are mobile responsive at 375px viewport
