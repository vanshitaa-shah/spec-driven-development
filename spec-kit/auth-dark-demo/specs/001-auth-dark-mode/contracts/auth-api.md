# API Contract: Authentication Routes

**Feature**: `001-auth-dark-mode`
**Date**: 2026-05-06
**Base Path**: `/api/auth`

All request bodies are JSON. All responses are JSON. All routes run server-side in Next.js Route Handlers.

---

## POST /api/auth/sign-up

Creates a new user account in Supabase with email/password and stores full name in user metadata.

### Request

```
POST /api/auth/sign-up
Content-Type: application/json
```

```json
{
  "fullName":        "string (required, min 2 chars)",
  "email":           "string (required, valid email format)",
  "password":        "string (required, min 6 chars, ≥1 uppercase, ≥1 number)",
  "confirmPassword": "string (required, must equal password)"
}
```

### Validation
Server validates with `signUpSchema.safeParse()` before calling Supabase. Validation is identical to client-side schema.

### Responses

**200 OK — Success**
```json
{ "success": true }
```
Side effect: Supabase session cookie is NOT set at sign-up (user must sign in separately).

**400 Bad Request — Validation failure**
```json
{ "error": "Full name must be at least 2 characters" }
```
Returns the first zod validation error message.

**422 Unprocessable Entity — Supabase error**
```json
{ "error": "Email is already registered" }
```
Mapped Supabase error messages:
- "User already registered" → "Email is already registered"
- Any other Supabase error → pass `.message` through directly

**500 Internal Server Error — Unexpected failure**
```json
{ "error": "Unable to create account. Please try again." }
```

---

## POST /api/auth/sign-in

Authenticates a user with email/password and establishes a session via httpOnly cookie.

### Request

```
POST /api/auth/sign-in
Content-Type: application/json
```

```json
{
  "email":    "string (required, valid email format)",
  "password": "string (required, min 8 chars)"
}
```

### Validation
Server validates with `signInSchema.safeParse()` before calling Supabase.

### Responses

**200 OK — Success**
```json
{ "success": true }
```
Side effect: Supabase sets `sb-<project>-auth-token` httpOnly cookie on the response. The client's next navigation to `/dashboard` will carry this cookie and pass middleware authentication.

**400 Bad Request — Validation failure**
```json
{ "error": "Invalid email format" }
```

**422 Unprocessable Entity — Invalid credentials**
```json
{ "error": "Invalid email or password" }
```
All Supabase authentication failures (wrong password, user not found) are normalized to this single message to prevent user enumeration.

**500 Internal Server Error — Unexpected failure**
```json
{ "error": "Unable to sign in. Please try again." }
```

---

## POST /api/auth/sign-out

Clears the user's session cookie and invalidates the Supabase session.

### Request

```
POST /api/auth/sign-out
(no body required)
```

### Authentication
This route reads the existing session cookie. If no session exists, it still returns success (idempotent).

### Responses

**200 OK — Success**
```json
{ "success": true }
```
Side effect: Supabase clears the `sb-<project>-auth-token` httpOnly cookie. Client redirects to `/sign-in`.

**500 Internal Server Error — Unexpected failure**
```json
{ "error": "Unable to sign out. Please try again." }
```

---

## Error Response Shape

All error responses follow the same shape:
```ts
interface ApiError {
  error: string   // human-readable, safe to display directly in UI
}
```

All success responses follow the same shape:
```ts
interface ApiSuccess {
  success: true
}
```
