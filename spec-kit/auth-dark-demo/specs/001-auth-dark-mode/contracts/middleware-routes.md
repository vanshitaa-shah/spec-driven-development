# Contract: Middleware Route Protection Rules

**Feature**: `001-auth-dark-mode`
**Date**: 2026-05-06
**File**: `src/middleware.ts`

---

## Route Classification

| Route Pattern | Type | Unauthenticated | Authenticated |
|---------------|------|-----------------|---------------|
| `/dashboard` (and any sub-paths) | Protected | Redirect → `/sign-in` | Allow through |
| `/sign-in` | Auth-only | Allow through | Redirect → `/dashboard` |
| `/sign-up` | Auth-only | Allow through | Redirect → `/dashboard` |
| `/` (root) | Public | Allow through | Allow through |
| `/_next/*`, `/favicon.ico`, static assets | Static | Skip (not matched) | Skip (not matched) |

---

## Matcher

The middleware `config.matcher` must exclude static asset paths to avoid unnecessary auth checks:

```ts
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|gif|webp|ico)).*)'],
}
```

---

## Session Validation Contract

The middleware MUST call `supabase.auth.getUser()` (not `getSession()`).

**Reason**: `getUser()` sends the JWT to Supabase to verify it server-side. `getSession()` only reads the local cookie without re-validation — a forged/stale cookie could pass a `getSession()` check but fail `getUser()`.

```ts
const { data: { user }, error } = await supabase.auth.getUser()
// user === null means: no session, invalid session, or Supabase error
// In all these cases, treat as unauthenticated
```

---

## Cookie Forwarding Contract

The middleware **must** forward cookie mutations from the Supabase client back to the response. This is how Supabase SSR refreshes access tokens transparently:

```ts
// middleware must use both request AND response cookies:
const response = NextResponse.next({ request })

const supabase = createServerClient(url, key, {
  cookies: {
    get:    (name) => request.cookies.get(name)?.value,
    set:    (name, value, opts) => response.cookies.set({ name, value, ...opts }),
    remove: (name, opts)        => response.cookies.set({ name, value: '', ...opts }),
  },
})
// ... auth check ...
return response   // MUST return the same response object to preserve cookie mutations
```

Failing to return the modified `response` object will cause silent session refresh failures.

---

## Redirect Behavior

All redirects use `NextResponse.redirect()` with an absolute URL:
```ts
NextResponse.redirect(new URL('/sign-in', request.url))
```

The `request.url` base ensures the redirect works in all environments (localhost, Vercel, custom domain) without hardcoding the origin.
