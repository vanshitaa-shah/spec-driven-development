# Research: Authentication and Dark/Light Mode Theming System

**Feature**: `001-auth-dark-mode`
**Date**: 2026-05-06
**Status**: Complete — all NEEDS CLARIFICATION resolved

---

## 1. Supabase SSR Package for Next.js App Router

### Decision
Use `@supabase/ssr` (not `@supabase/auth-helpers-nextjs`).

### Rationale
`@supabase/auth-helpers-nextjs` is deprecated as of late 2024. `@supabase/ssr` is the official replacement designed specifically for server-side rendering frameworks including Next.js App Router. It provides `createBrowserClient` and `createServerClient` with cookie-based session management that works correctly with Next.js middleware.

### Key Pattern
Two separate client factory functions are required:
- `createBrowserClient` — for React client components; reads/writes cookies via document
- `createServerClient` — for server components, route handlers, and middleware; reads/writes cookies via the `next/headers` cookie store or `NextRequest`/`NextResponse` objects

Both take the same Supabase URL + anon key. The distinction is in *how* they access cookies.

### Alternatives Considered
- `@supabase/auth-helpers-nextjs` — deprecated; still functional but no longer maintained
- JWT stored in localStorage — rejected per constitution (session tokens MUST be httpOnly cookies)

---

## 2. Tailwind Dark Mode Strategy

### Decision
`darkMode: 'class'` in `tailwind.config.ts` + CSS variables defined in `globals.css` under `:root` and `.dark`.

### Rationale
- next-themes applies dark mode by toggling a `class` on the `<html>` element (`<html class="dark">`). The Tailwind `darkMode: 'class'` setting makes `dark:` prefix utilities respond to this class.
- CSS variables allow a single Tailwind token (e.g., `bg-background`) to resolve to different hex values in light vs dark — no conditional logic needed in component JSX.
- Defining variables in `globals.css` ensures they're always available without Tailwind JIT purge issues.

### CSS Variable Token Map

| Token | Light | Dark |
|-------|-------|------|
| `--background` | `#f8fafc` (slate-50) | `#0f172a` (slate-900) |
| `--foreground` | `#0f172a` (slate-900) | `#f1f5f9` (slate-100) |
| `--card` | `#ffffff` | `#1e293b` (slate-800) |
| `--card-border` | `#e2e8f0` (slate-200) | `#334155` (slate-700) |
| `--input` | `#ffffff` | `#1e293b` (slate-800) |
| `--input-border` | `#cbd5e1` (slate-300) | `#475569` (slate-600) |
| `--primary` | `#4f46e5` (indigo-600) | `#6366f1` (indigo-500) |
| `--primary-hover` | `#4338ca` (indigo-700) | `#4f46e5` (indigo-600) |
| `--error` | `#ef4444` (red-500) | `#ef4444` (red-500) |

### Alternatives Considered
- `darkMode: 'media'` — would ignore next-themes' class toggle; user couldn't override OS preference
- Separate light/dark Tailwind token files — unnecessary complexity for a small project

---

## 3. Preventing Theme Flash on Load

### Decision
Add `suppressHydrationWarning` on `<html>` in the root layout + configure next-themes with `attribute="class"`.

### Rationale
next-themes injects a small inline script that reads localStorage and applies the correct class *before* React hydrates. Without `suppressHydrationWarning`, React logs a false-positive hydration mismatch warning because the class is set server-side (no class) vs client-side (has class). The attribute is safe to suppress here — it's not a real mismatch, it's the intended behavior.

### Implementation
```tsx
<html lang="en" suppressHydrationWarning>
  <body>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  </body>
</html>
```

---

## 4. Full Name in Supabase User Metadata

### Decision
Store full name in `user_metadata` via `signUp()` options. Retrieve via `user.user_metadata.full_name`.

### Rationale
Supabase `auth.users` has a `raw_user_meta_data` JSONB column accessible via `user.user_metadata`. No custom database tables or RLS policies are needed for this feature. The anon key can read the authenticated user's own metadata via `supabase.auth.getUser()`.

### Pattern
```ts
// At sign-up:
await supabase.auth.signUp({
  email,
  password,
  options: { data: { full_name: fullName } }
})

// At retrieval:
const { data: { user } } = await supabase.auth.getUser()
const fullName = user?.user_metadata?.full_name ?? ''
```

### Type Safety
Access via optional chaining + fallback. Full type definition in `src/types/auth.ts`.

---

## 5. Bidirectional Route Protection via Middleware

### Decision
Single `middleware.ts` at project root handles both directions:
- Unauthenticated → protected route: redirect to `/sign-in`
- Authenticated → auth routes: redirect to `/dashboard`

### Rationale
Middleware runs on every matching request *before* the page renders server-side HTML. This is the only place that prevents the browser from ever receiving protected page content without a valid session. Client-side guards (`useEffect` redirects) are insufficient because SSR can leak content before the redirect fires.

### Key Implementation Detail
The middleware must use `createServerClient` from `@supabase/ssr` with `request.cookies` and `response.cookies`. It must call `supabase.auth.getUser()` (not `getSession()`) because `getUser()` re-validates the token with the Supabase server on every call — preventing use of stale/forged session cookies.

### Matcher Pattern
```ts
matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg)).*)']
```
Excludes static assets to avoid unnecessary auth checks on every image/style fetch.

---

## 6. framer-motion Icon Animation Pattern

### Decision
Use `AnimatePresence` + `motion.span` with unique `key` props for sun/moon icon swap.

### Rationale
framer-motion's `AnimatePresence` detects when a child with a given `key` is removed from the render tree and plays an exit animation before unmounting. Combined with an enter animation, this produces a smooth crossfade-rotate effect when switching between sun and moon SVGs.

### Animation Values
```ts
initial:  { opacity: 0, rotate: -90, scale: 0.5 }
animate:  { opacity: 1, rotate:   0, scale: 1.0 }
exit:     { opacity: 0, rotate:  90, scale: 0.5 }
transition: { duration: 0.2, ease: 'easeInOut' }
```

Duration 200ms keeps it under the 200ms SC-003 threshold while remaining perceptible.

---

## 7. Server-Side Form Validation Pattern

### Decision
Import the same zod schema used by the client form and call `.safeParse()` at the top of each API route handler.

### Rationale
Per constitution Principle IV: validation MUST occur at both client and server layers. Using the same schema file prevents drift. `safeParse` (vs `parse`) allows returning a structured 400 response without try/catch.

### Pattern
```ts
const result = signInSchema.safeParse(await request.json())
if (!result.success) {
  return NextResponse.json(
    { error: result.error.issues[0]?.message ?? 'Invalid input' },
    { status: 400 }
  )
}
// proceed with result.data
```

---

## 8. Toast Without a Library

### Decision
Custom `Toast.tsx` component using `useState` + `useEffect` for auto-dismiss.

### Rationale
The only toast needed is a single success message on the sign-in page after successful sign-up (via `?success=1` query param). Introducing a toast library (react-hot-toast, sonner) for one message violates the minimal dependencies principle.

### Pattern
Sign-up success → redirect to `/sign-in?success=1` → sign-in page reads `searchParams.success`, renders `<Toast message="Account created! Please sign in." />` which auto-dismisses after 4s.
