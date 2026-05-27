# Data Model: Authentication and Dark/Light Mode Theming System

**Feature**: `001-auth-dark-mode`
**Date**: 2026-05-06

---

## Overview

This feature uses Supabase's managed `auth` schema exclusively. No custom database tables are required. User data lives in `auth.users` (managed by Supabase). Theme preference lives in browser `localStorage` (managed by next-themes). The application never writes to a custom PostgreSQL table.

---

## Entity: User

**Storage**: Supabase `auth.users` table (managed — not directly writable via anon key)
**Access**: Via `supabase.auth.getUser()` which returns a `User` object

### Fields

| Field | Source | Type | Notes |
|-------|--------|------|-------|
| `id` | Supabase | `string` (UUID) | Auto-generated; primary key |
| `email` | User input at sign-up | `string` | Unique; validated as email format |
| `encrypted_password` | Supabase | `string` | bcrypt hash; never exposed to client |
| `user_metadata.full_name` | User input at sign-up | `string` | Stored in `raw_user_meta_data` JSONB; min 2 chars |
| `created_at` | Supabase | `string` (ISO 8601) | Auto-set at account creation |
| `updated_at` | Supabase | `string` (ISO 8601) | Auto-updated by Supabase |

### Application Type (TypeScript)

```ts
// src/types/auth.ts
export interface AuthUser {
  id:        string
  email:     string
  fullName:  string   // mapped from user_metadata.full_name
  createdAt: string   // mapped from created_at
}
```

### Validation Rules (from `signUpSchema`)

| Field | Rule | Error Message |
|-------|------|---------------|
| `fullName` | required, min 2 chars | "Full name must be at least 2 characters" |
| `email` | valid email format | "Invalid email format" |
| `password` | min 6 chars | "Password must be at least 6 characters" |
| `password` | contains ≥1 uppercase letter | "Password must contain at least 1 uppercase letter" |
| `password` | contains ≥1 number | "Password must contain at least 1 number" |
| `confirmPassword` | must equal `password` | "Passwords do not match" |

---

## Entity: Session

**Storage**: Supabase-managed httpOnly cookie (`sb-<project>-auth-token`)
**Access**: Read automatically by `@supabase/ssr` server client via Next.js cookies API

### Fields

| Field | Type | Notes |
|-------|------|-------|
| `access_token` | `string` (JWT) | Short-lived; refreshed automatically by Supabase client |
| `refresh_token` | `string` | Long-lived; stored in httpOnly cookie |
| `expires_at` | `number` (Unix timestamp) | Access token expiry |
| `user` | `User` object | Embedded in session payload |

### Lifecycle

```
Sign-up / Sign-in
    │  supabase sets httpOnly cookie automatically
    ▼
Active Session
    │  @supabase/ssr auto-refreshes access_token using refresh_token
    ▼
Sign-out or Token Expiry
    │  supabase.auth.signOut() clears cookie
    ▼
No Session → middleware redirects to /sign-in
```

**Note**: Session validity is always verified server-side by calling `supabase.auth.getUser()` in middleware. The client never trusts its own session state without server confirmation.

---

## Entity: Theme Preference

**Storage**: `localStorage` key `theme` (managed by next-themes)
**Access**: Via `useTheme()` hook (`resolvedTheme`, `setTheme`) from next-themes

### Values

| Value | Meaning |
|-------|---------|
| `'light'` | Light mode explicitly chosen by user |
| `'dark'` | Dark mode explicitly chosen by user |
| `'system'` | (default) Follows OS preference via `prefers-color-scheme` media query |

### Persistence Rules
- Preference is read from localStorage on every page load *before* React hydrates (via next-themes inline script)
- If localStorage is unavailable: next-themes falls back to `system` preference
- If `system` media query unavailable: falls back to `light`
- Theme class (`dark` or nothing) is applied to `<html>` element

---

## Entity: Sign-Up Form Data

**Storage**: In-memory only (react-hook-form state); never persisted except by signing up

```ts
// src/lib/validations/sign-up.schema.ts
interface SignUpFormData {
  fullName:        string   // min 2 chars
  email:           string   // valid email
  password:        string   // min 6 chars, 1 uppercase, 1 number
  confirmPassword: string   // must equal password
}
```

---

## Entity: Sign-In Form Data

**Storage**: In-memory only (react-hook-form state)

```ts
// src/lib/validations/sign-in.schema.ts
interface SignInFormData {
  email:    string   // valid email
  password: string   // min 8 chars (sign-in is stricter than sign-up)
}
```

---

## Data Flow Summary

```
Browser (client)                    Server (API routes / RSC)         Supabase
─────────────────────               ──────────────────────────         ────────
SignUpForm collects data
    │ POST /api/auth/sign-up
    │ { fullName, email, password }
    │                               zod.safeParse() validates
    │                               signUpSchema
    │                                   │ valid
    │                                   ▼
    │                               supabase.auth.signUp(
    │                                 { email, password,
    │                                   options.data.full_name }
    │                               )                         ──────▶ Creates auth.users row
    │                                                                  Sets cookie in response
    │◀── { success: true } ─────────────────────────────────────────
    │
    ▼ router.push('/sign-in?success=1')

SignInForm collects data
    │ POST /api/auth/sign-in
    │ { email, password }
    │                               zod.safeParse() validates
    │                               signInSchema
    │                                   │ valid
    │                                   ▼
    │                               supabase.auth.
    │                               signInWithPassword(...)   ──────▶ Verifies credentials
    │                                                                  Returns session tokens
    │                                                                  Sets httpOnly cookie
    │◀── { success: true } ─────────────────────────────────────────
    │
    ▼ router.push('/dashboard')

GET /dashboard
    │           middleware.ts intercepts
    │           createServerClient reads cookie
    │           supabase.auth.getUser()            ──────────────▶ Validates token
    │           ◀─ { user: {...} }
    │           Allow through
    │
    ▼ dashboard/page.tsx (RSC)
        createClient() reads cookie
        supabase.auth.getUser()
        user.user_metadata.full_name
        Renders page with fullName
```
