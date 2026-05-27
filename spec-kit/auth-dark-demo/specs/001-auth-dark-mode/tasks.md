---

description: "Task list for Authentication and Dark/Light Mode Theming System"
---

# Tasks: Authentication and Dark/Light Mode Theming System

**Input**: Design documents from `specs/001-auth-dark-mode/`
**Prerequisites**: plan.md ✅ | spec.md ✅ | research.md ✅ | data-model.md ✅ | contracts/ ✅ | quickstart.md ✅
**Branch**: `001-auth-dark-mode`

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no shared dependencies)
- **[Story]**: User story this task belongs to ([US1] Sign Up, [US2] Sign In, [US3] Dashboard, [US4] Theme Toggle)
- Exact file paths included in every task description

---

## Phase 1: Project Setup

**Purpose**: Initialize Next.js project with TypeScript, install all approved dependencies, configure folder structure and tooling.

- [X] T001 Scaffold Next.js app WITHOUT `--tailwind` flag (avoids v4): `npx create-next-app@latest . --typescript --app --src-dir --import-alias "@/*"` (run at repo root) — omitting `--tailwind` is intentional; v3 installed separately in T002
- [X] T002 Install Tailwind CSS v3 (pinned) and Supabase: `npm install tailwindcss@3 postcss autoprefixer && npx tailwindcss init -p && npm install @supabase/ssr @supabase/supabase-js` — Tailwind v4 uses CSS-first config incompatible with `tailwind.config.ts` patterns in this plan
- [X] T003 [P] Install auth and form packages: `npm install react-hook-form @hookform/resolvers zod`
- [X] T004 [P] Install theme and animation packages: `npm install next-themes framer-motion`
- [X] T005 Enable TypeScript strict mode — set `"strict": true` and `"noUncheckedIndexedAccess": true` in `tsconfig.json`
- [X] T006 [P] Create all required directories: `src/app/(auth)/sign-in/`, `src/app/(auth)/sign-up/`, `src/app/dashboard/`, `src/app/api/auth/sign-up/`, `src/app/api/auth/sign-in/`, `src/app/api/auth/sign-out/`, `src/components/auth/`, `src/components/ui/`, `src/lib/supabase/`, `src/lib/validations/`, `src/types/`
- [X] T007 [P] Create `.env.local` at project root with placeholder values: `NEXT_PUBLIC_SUPABASE_URL=` and `NEXT_PUBLIC_SUPABASE_ANON_KEY=`
- [X] T008 [P] Update `tailwind.config.ts` — set `darkMode: 'class'` and extend `theme.colors` with CSS variable tokens: `background`, `foreground`, `card`, `card-border`, `input`, `input-border`, `primary`, `primary-hover`, `error`

**Checkpoint**: `npm run dev` starts without errors; TypeScript strict mode active; all directories exist.

---

## Phase 2: Foundational Infrastructure

**Purpose**: Supabase clients, CSS variables, root layout with ThemeProvider, and middleware — all components that every user story depends on.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T009 Define all CSS custom properties in `src/app/globals.css` — add `:root` block with light mode hex values and `.dark` block with dark mode hex values for all **10** tokens: background, foreground, card, card-border, input, input-border, primary, primary-hover, error, and **button-text** (`--button-text: #ffffff` in both modes) — per plan.md §1.4 and H3 fix
- [X] T010 [P] Create Supabase browser client factory in `src/lib/supabase/client.ts` — export `createClient()` using `createBrowserClient` from `@supabase/ssr` with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [X] T011 [P] Create Supabase server client factory in `src/lib/supabase/server.ts` — export async `createClient()` using `createServerClient` from `@supabase/ssr` with `cookies()` from `next/headers` implementing `get`, `set`, `remove` handlers
- [X] T012 Create root layout in `src/app/layout.tsx` — server component importing `ThemeProvider` from `next-themes`; wrap `<body>` children with `<ThemeProvider attribute="class" defaultTheme="system" enableSystem>`; add `suppressHydrationWarning` on `<html>` element; set `bg-background text-foreground` on `<body>`
- [X] T013 [P] Create `src/types/auth.ts` — export `AuthUser` interface (`id`, `email`, `fullName`, `createdAt`) and `AuthFormState` interface (`isLoading`, `error`)
- [X] T014 Create `src/middleware.ts` — bidirectional route protection using `createServerClient` from `@supabase/ssr`; define `PROTECTED_ROUTES = ['/dashboard']` and `AUTH_ROUTES = ['/sign-in', '/sign-up']`; call `supabase.auth.getUser()` (NOT `getSession()`); redirect unauthenticated users from protected routes to `/sign-in`; redirect authenticated users from auth routes to `/dashboard`; return the modified `response` object to preserve cookie mutations; add `config.matcher` excluding `_next/static`, `_next/image`, `favicon.ico`, and static file extensions

- [X] T014b [P] Create `src/app/page.tsx` — **[H2 fix]** server component; import `redirect` from `next/navigation`; call `redirect('/sign-in')` as the only action — prevents 404 on root URL `/`; middleware will redirect authenticated users from `/sign-in` to `/dashboard` automatically

**Checkpoint**: `npm run dev` runs; visiting `/dashboard` redirects to `/sign-in`; visiting `/sign-in` while authenticated redirects to `/dashboard`; visiting `/` redirects to `/sign-in`; theme CSS variables visible in browser DevTools under `:root`.

---

## Phase 3: User Story 1 — User Sign Up (Priority: P1) 🎯

**Goal**: New user can create an account with full name, email, and password. Validation feedback shown on blur. On success, redirected to sign-in with success toast.

**Independent Test**: Visit `/sign-up` → fill valid credentials → submit → verify user appears in Supabase dashboard → verify redirect to `/sign-in?success=1`.

### Validation Schema

- [X] T015 Create `src/lib/validations/sign-up.schema.ts` — export `signUpSchema` zod object with fields: `fullName` (string, min 2, message "Full name must be at least 2 characters"), `email` (string.email, message "Invalid email format"), `password` (string, min 6, regex `/[A-Z]/` message "Password must contain at least 1 uppercase letter", regex `/[0-9]/` message "Password must contain at least 1 number"), `confirmPassword` (string); add `.refine()` for password match with message "Passwords do not match" on path `['confirmPassword']`; export `SignUpFormData` as `z.infer<typeof signUpSchema>`

### API Route

- [X] T016 Create `src/app/api/auth/sign-up/route.ts` — export async `POST` handler; parse request body with `signUpSchema.safeParse()`; return `NextResponse.json({ error: ... }, { status: 400 })` if invalid; call server `createClient()` from `src/lib/supabase/server.ts`; call `supabase.auth.signUp({ email, password, options: { data: { full_name: fullName } } })`; **[C2 fix] immediately call `await supabase.auth.signOut()` after a successful signUp** — required because Supabase auto-creates a session when email confirmation is disabled; without this, middleware redirects the user to `/dashboard` instead of `/sign-in?success=1`; map Supabase "User already registered" error to "Email is already registered"; return `{ success: true }` on success or `{ error: message }` with status 422 on Supabase error

### UI Components (Sign-Up specific)

- [X] T017 [P] Create `src/components/ui/Input.tsx` — client component; accept props `id: string`, `label: string`, `error?: string`, plus all standard `input` HTML attributes via `React.InputHTMLAttributes<HTMLInputElement>`; render `<label>` + `<input>` with Tailwind classes for `bg-input border border-input-border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primary`; when `error` prop present, add `border-error focus:ring-error` classes and render `<p className="text-error text-sm mt-1">{error}</p>` below input
- [X] T018 [P] Create `src/components/ui/Button.tsx` — client component; accept props `isLoading?: boolean`, `children: React.ReactNode`, plus all standard `button` HTML attributes; render full-width button with `bg-primary hover:bg-primary-hover text-[var(--button-text)] font-medium py-2 px-4 rounded-lg w-full transition-colors` — **[H3 fix] use `text-[var(--button-text)]` not `text-white`** (`--button-text` defined as `#ffffff` in T009; constitution Principle VI prohibits hardcoded colors); when `isLoading` is true, show inline SVG spinner (animate-spin) and set `disabled` + `opacity-70 cursor-not-allowed`
- [X] T019 [P] Create `src/components/ui/Toast.tsx` — client component; accept props `message: string`, `type: 'success' | 'error'`, `onDismiss: () => void`; use `useEffect` to auto-call `onDismiss` after 4000ms; render fixed-position toast with Tailwind classes; success: `bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300`; error: `bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300`
- [X] T020 [P] Create `src/components/ThemeToggle.tsx` — client component using `'use client'`; import `useTheme` from `next-themes`; import `AnimatePresence`, `motion` from `framer-motion`; render button that calls `setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')`; use `AnimatePresence mode="wait"` wrapping `motion.span` keyed by `"sun"` or `"moon"`; animation: `initial={{ opacity: 0, rotate: -90, scale: 0.5 }}`, `animate={{ opacity: 1, rotate: 0, scale: 1 }}`, `exit={{ opacity: 0, rotate: 90, scale: 0.5 }}`, `transition={{ duration: 0.2, ease: 'easeInOut' }}`; icons as inline SVG (sun: filled circle with rays, moon: crescent); use `mounted` state to avoid hydration mismatch — render placeholder until mounted
- [X] T021 Create `src/components/auth/SignUpForm.tsx` — client component (`'use client'`); import `useForm` from `react-hook-form`, `zodResolver` from `@hookform/resolvers/zod`, `signUpSchema`, `SignUpFormData`; initialize with `mode: 'onTouched'` and `zodResolver(signUpSchema)`; render form with four `<Input>` components for `fullName`, `email`, `password`, `confirmPassword`; add show/hide password toggle button on password field using `useState<boolean>` for `showPassword`; `onSubmit` handler: POST to `/api/auth/sign-up`; on success call `router.push('/sign-in?success=1')`; on API error set root-level error message via `useState`; show root-level error in red `<p>` above submit button; render `<Button isLoading={isSubmitting}>Create Account</Button>`; add "Already have an account? Sign in" link at bottom

### Page

- [X] T022 Create `src/app/(auth)/sign-up/page.tsx` — server component; render centered card with `bg-card border border-card-border rounded-2xl shadow-md p-8 w-full max-w-md`; display "Create an account" heading; render `<SignUpForm />`; include "Already have an account?" link to `/sign-in`
- [X] T023 Create `src/app/(auth)/layout.tsx` — server component; render `<main className="min-h-screen flex items-center justify-center bg-background px-4">`; include `<ThemeToggle />` positioned absolute top-4 right-4; wrap children in layout

**Checkpoint**: `/sign-up` renders correctly in light and dark mode; validation errors appear on blur; successful submission creates user in Supabase and redirects to `/sign-in?success=1`.

---

## Phase 4: User Story 2 — User Sign In (Priority: P1)

**Goal**: Existing user signs in with email and password. Show/hide password toggle. On success, redirect to `/dashboard`. On failure, show inline error. Authenticated users visiting `/sign-in` are redirected to `/dashboard`.

**Independent Test**: Create a user account, sign out, visit `/sign-in`, enter credentials, verify redirect to `/dashboard` with active session.

### Validation Schema

- [X] T024 Create `src/lib/validations/sign-in.schema.ts` — export `signInSchema` zod object with fields: `email` (string.email, message "Invalid email format"), `password` (string, min 8, message "Password must be at least 8 characters"); export `SignInFormData` as `z.infer<typeof signInSchema>`

### API Route

- [X] T025 Create `src/app/api/auth/sign-in/route.ts` — export async `POST` handler; parse body with `signInSchema.safeParse()`; return 400 on validation failure; call server `createClient()` from `src/lib/supabase/server.ts`; call `supabase.auth.signInWithPassword({ email, password })`; normalize ALL Supabase auth errors to `{ error: 'Invalid email or password' }` with status 422 (prevents user enumeration); return `{ success: true }` on success

### UI Component

- [X] T026 Create `src/components/auth/SignInForm.tsx` — client component (`'use client'`); import `useForm`, `zodResolver`, `signInSchema`, `SignInFormData`; initialize with `mode: 'onTouched'`; render form with `<Input>` for `email` and `password`; add show/hide password toggle on password field using `useState<boolean>`; `onSubmit`: POST to `/api/auth/sign-in`; on success call `router.push('/dashboard')`; on error set root-level error state; display root error in `<p className="text-error text-sm text-center">` above submit button; render `<Button isLoading={isSubmitting}>Sign In</Button>`

### Page

- [X] T026b [P] [US2] Create `src/components/auth/SignInSuccessToast.tsx` — **[H1 fix] required `'use client'` wrapper** (sign-in page is a server component; `Toast` uses `useState`/`useEffect` and cannot be rendered directly from a server component); accept prop `show: boolean`; if `show` is false render `null`; otherwise render `<Toast message="Account created! Please sign in." type="success" onDismiss={...} />` with a local `useState` for dismiss state
- [X] T027 Create `src/app/(auth)/sign-in/page.tsx` — **[C3 fix]** mark page `async`; type `searchParams: Promise<{ success?: string }>`; add `const { success } = await searchParams` before any use (Next.js 15 requires `searchParams` to be awaited); render `<SignInSuccessToast show={success === '1'} />`; render card with "Welcome back" heading; render `<SignInForm />`; include "New account? Sign up" link to `/sign-up`

**Checkpoint**: `/sign-in` validates on blur; wrong credentials show "Invalid email or password"; correct credentials redirect to `/dashboard`; authenticated users visiting `/sign-in` are redirected to `/dashboard`; success toast shows after sign-up.

---

## Phase 5: User Story 3 — Protected Dashboard (Priority: P2)

**Goal**: Authenticated user sees welcome message with their full name, navbar with theme toggle, and sign-out button that clears session and redirects to `/sign-in`.

**Independent Test**: Sign in → verify `/dashboard` loads with correct full name → click sign out → verify redirect to `/sign-in` → attempt to navigate back to `/dashboard` → verify redirect to `/sign-in`.

### API Route

- [X] T028 Create `src/app/api/auth/sign-out/route.ts` — export async `POST` handler; call server `createClient()` from `src/lib/supabase/server.ts`; call `supabase.auth.signOut()`; return `{ success: true }` (cookie cleared by Supabase SSR client automatically)

### UI Component

- [X] T029 Create `src/components/Navbar.tsx` — client component (`'use client'`); accept `fullName: string` prop; render `<nav className="w-full flex items-center justify-between px-6 py-4 bg-card border-b border-card-border">`; left: app name text in `font-semibold text-foreground`; center: `<span className="text-foreground">{fullName}</span>`; right: flex row containing `<ThemeToggle />` and sign-out button; sign-out button: on click POST to `/api/auth/sign-out` then `router.push('/sign-in')`; show loading state on sign-out button during request

### Page

- [X] T030 Create `src/app/dashboard/page.tsx` — server component; call `createClient()` from `src/lib/supabase/server.ts`; call `supabase.auth.getUser()`; extract `fullName = user?.user_metadata?.full_name ?? user?.email ?? 'User'`; render `<Navbar fullName={fullName} />`; render main content: `<main className="flex-1 flex items-center justify-center p-8">`; inside: welcome card with `<h1>Welcome, {fullName}</h1>` and user email as subtitle; apply `bg-background min-h-screen flex flex-col` on page wrapper

**Checkpoint**: Dashboard shows correct full name from Supabase metadata; sign-out clears session and redirects; unauthenticated access to `/dashboard` redirects to `/sign-in`.

---

## Phase 6: User Story 4 — Dark/Light Mode Toggle with Persistence (Priority: P2)

**Goal**: Theme toggle on all pages; persists across page refreshes via localStorage; no flash on load; all components render correctly in both modes.

**Independent Test**: Toggle to dark mode on any page → refresh → verify dark mode persists; check DevTools localStorage key `theme` = `"dark"`; check `:root` CSS variables resolve to dark values; verify no FOUC (flash of unstyled content) on first load.

- [X] T031 [P] Audit `src/app/globals.css` — verify all 9 CSS variable tokens are defined in both `:root` and `.dark` blocks; confirm Tailwind directives (`@tailwind base`, `@tailwind components`, `@tailwind utilities`) are present in correct order
- [X] T032 [P] Audit `tailwind.config.ts` — verify `darkMode: 'class'` is set; verify all 9 color tokens are mapped to `var(--token-name)` in `theme.extend.colors`; verify `content` array includes `./src/**/*.{ts,tsx}`
- [X] T033 [P] Audit `src/app/layout.tsx` — verify `suppressHydrationWarning` is on `<html>`; verify `ThemeProvider` has `attribute="class"`, `defaultTheme="system"`, `enableSystem`; verify `bg-background text-foreground` on `<body>`
- [X] T034 [P] Audit `src/components/ThemeToggle.tsx` — verify `mounted` guard prevents hydration mismatch; verify `AnimatePresence` wraps icon swap; verify animation values match plan.md §1.12; manually test in browser that icon visually animates on click
- [X] T035 Audit all pages and components for hardcoded colors — search for any hex values, `text-black`, `text-white`, `bg-white`, `bg-black` not using CSS variable tokens; replace with semantic Tailwind classes from `tailwind.config.ts` (`text-foreground`, `bg-background`, `bg-card`, etc.)
- [ ] T036 [P] Visual test in dark mode — start dev server, toggle to dark, navigate through `/sign-up`, `/sign-in`, `/dashboard`; verify: card backgrounds, input fields, buttons, error messages, navbar, toast all render correctly with no invisible text or broken contrast

**Checkpoint**: Theme persists on refresh; no flash on load; all pages fully styled in both light and dark modes; ThemeToggle animation smooth in both directions.

---

## Phase 7: Polish and Cross-Cutting Concerns

**Purpose**: Mobile responsiveness, error edge cases, loading states, final accessibility pass.

- [ ] T037 [P] Test mobile responsiveness — check all pages at 375px (iPhone SE), 768px (tablet), 1440px (desktop); auth cards should be full-width on mobile (`w-full max-w-md mx-auto`); navbar should not overflow on mobile; inputs and buttons should be full-width and tappable (min 44px height)
- [ ] T038 [P] Verify error states — test all failure scenarios: Supabase offline (mock), wrong credentials, duplicate email, network failure in sign-out; confirm user sees appropriate error messages for each case; no unhandled promise rejections in console
- [ ] T039 [P] Verify loading states — confirm submit button shows spinner and is disabled during all async operations: sign-up submit, sign-in submit, sign-out button; confirm inputs are disabled during submission to prevent double-submit
- [ ] T040 [P] Verify form validation edge cases — test: submit empty sign-up form (all required errors shown); test password exactly 6 chars with 1 upper + 1 number (should pass); test sign-in password exactly 8 chars (should pass); test password 5 chars (should fail); test confirm password mismatch after correcting password (error should clear)
- [ ] T041 [P] Verify middleware edge cases — test expired/invalid session cookie by manually clearing cookies and navigating to `/dashboard`; test direct URL navigation to `/sign-in` while authenticated; confirm no redirect loops occur
- [X] T042 Final type check — run `npx tsc --noEmit`; fix all TypeScript errors; confirm zero type errors before marking implementation complete

**Checkpoint**: Zero TypeScript errors; all error states display correctly; all loading states prevent double-submission; application fully responsive from 320px to 1440px.

---

## Implementation Strategy

**MVP Scope** (deliver first): Phases 1 + 2 + 3 = T001–T023
After Phase 3, a user can sign up → see confirmation → sign in → access dashboard. All authentication and validation is functional.

**Story Dependency Order**
```
Phase 1 (Setup)
    │
    ▼
Phase 2 (Foundation)
    ├──▶ Phase 3: US1 Sign Up (P1) ──▶ Phase 4: US2 Sign In (P1)
    │                                          │
    │                                          ▼
    │                                   Phase 5: US3 Dashboard (P2)
    │                                          │
    └──▶ Phase 6: US4 Theme Toggle (P2) ◀──────┘
              (can start after Phase 2, run in parallel with US1–US3)
    │
    ▼
Phase 7 (Polish — after all stories)
```

**Parallel Opportunities Per Story**
- Phase 3 (US1): T015 + T017 + T018 + T019 + T020 can all start in parallel after T010–T014 complete
- Phase 4 (US2): T024 + T025 can run in parallel; T026 can start after T024
- Phase 5 (US3): T028 + T029 can run in parallel after Phase 4 completes
- Phase 6 (US4): T031 + T032 + T033 + T034 + T035 + T036 can all run in parallel
- Phase 7 (Polish): T037 + T038 + T039 + T040 + T041 can all run in parallel
