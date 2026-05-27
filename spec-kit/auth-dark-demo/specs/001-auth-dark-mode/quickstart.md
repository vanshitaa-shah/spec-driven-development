# Quickstart: Authentication and Dark/Light Mode Theming System

**Feature**: `001-auth-dark-mode`
**Date**: 2026-05-06
**Branch**: `001-auth-dark-mode`

This guide gets a developer from zero to a running local environment in under 10 minutes.

---

## Prerequisites

- Node.js 20+ installed
- A Supabase account (free tier is sufficient)
- A Supabase project created with **Email authentication enabled** and **email confirmation disabled**

---

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) → New Project
2. Note your **Project URL** and **anon public key** from Project Settings → API
3. Go to **Authentication → Providers → Email**
   - Enable: ✅ Email provider
   - Disable: ☐ Confirm email (leave unchecked — email confirmation is disabled per spec)
   - Save

---

## Step 2: Clone and Install

```bash
# Clone the repo
git clone <repo-url>
cd auth-dark-demo

# Install dependencies
npm install
```

---

## Step 3: Environment Variables

Create `.env.local` in the project root:

```
NEXT_PUBLIC_SUPABASE_URL=https://<your-project-id>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-public-key>
```

> ⚠️ Never commit `.env.local`. It is already in `.gitignore`.

---

## Step 4: Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you will be redirected to `/sign-in` (middleware active).

---

## Step 5: Verify the Flow

### Sign-up flow
1. Navigate to `/sign-up`
2. Fill in: Full Name, Email, Password (≥6 chars, 1 uppercase, 1 number), Confirm Password
3. Submit → redirected to `/sign-in` with success toast
4. Verify user exists in Supabase Dashboard → Authentication → Users

### Sign-in flow
1. On `/sign-in`, enter the credentials you just created
2. Submit → redirected to `/dashboard`
3. Dashboard shows "Welcome, [Full Name]" and the navbar shows your full name

### Theme toggle
1. On the dashboard, click the sun/moon icon in the navbar (top-right)
2. Theme switches with animation
3. Refresh the page — theme persists

### Sign-out
1. Click Sign Out in the navbar
2. Redirected to `/sign-in`
3. Navigating back to `/dashboard` redirects to `/sign-in`

### Auth guard — reverse direction
1. While signed in, navigate to `/sign-in` or `/sign-up`
2. Middleware immediately redirects to `/dashboard`

---

## Key File Reference

| Purpose | File |
|---------|------|
| Root layout + ThemeProvider | `src/app/layout.tsx` |
| CSS variables (light/dark) | `src/app/globals.css` |
| Tailwind dark mode config | `tailwind.config.ts` |
| Supabase browser client | `src/lib/supabase/client.ts` |
| Supabase server client | `src/lib/supabase/server.ts` |
| Route protection middleware | `src/middleware.ts` |
| Sign-up zod schema | `src/lib/validations/sign-up.schema.ts` |
| Sign-in zod schema | `src/lib/validations/sign-in.schema.ts` |
| Auth API routes | `src/app/api/auth/*/route.ts` |
| Sign-up form (client) | `src/components/auth/SignUpForm.tsx` |
| Sign-in form (client) | `src/components/auth/SignInForm.tsx` |
| Theme toggle (framer-motion) | `src/components/ThemeToggle.tsx` |
| Navbar | `src/components/Navbar.tsx` |
| Dashboard page | `src/app/dashboard/page.tsx` |

---

## Common Issues

**Q: I get a Supabase "Invalid API key" error**
→ Check `.env.local` — ensure there are no extra spaces around the `=` sign. Restart `npm run dev` after editing `.env.local`.

**Q: Theme flashes on page load**
→ Ensure `suppressHydrationWarning` is on `<html>` in `src/app/layout.tsx` and `ThemeProvider` wraps all children.

**Q: Middleware redirects to `/sign-in` even when I'm logged in**
→ Check that `src/middleware.ts` returns the modified `response` object (not `NextResponse.next()`), so Supabase can refresh cookies properly.

**Q: Full name is empty/undefined on dashboard**
→ Ensure `options.data.full_name` is passed to `supabase.auth.signUp()` in the sign-up API route. Check Supabase dashboard → Authentication → Users → select user → `raw_user_meta_data`.
