<!-- 
  =============================================================================
  SYNC IMPACT REPORT - Constitution 1.0.0
  =============================================================================
  
  Initial Constitution Created: 2026-05-06
  
  NEW CONSTITUTION:
  - Version: 1.0.0 (Initial creation)
  
  PRINCIPLES ESTABLISHED:
  1. Type Safety First (TypeScript strict mode only)
  2. Minimal, Curated Technology Stack (Next.js, Tailwind, Supabase, next-themes, react-hook-form, zod)
  3. Security-First Authentication (Supabase email+password, protected routes)
  4. Form Validation Discipline (react-hook-form + zod, client & server)
  5. Dark/Light Mode Consistency (next-themes + CSS variables)
  6. Clean, Component-Free UI (Tailwind CSS utilities only)
  
  SECTIONS ADDED:
  - Technology Stack & Constraints
  - Development Workflow & Quality Gates
  - Governance rules with amendment versioning
  
  TEMPLATES UPDATED:
  ✅ plan-template.md        - Added TypeScript/Next.js technical defaults, Constitution Check gate
  ✅ spec-template.md         - Updated edge cases for auth/theming, updated FR examples
  ✅ tasks-template.md        - Rewrote phases for Next.js + Supabase + auth + theming
  
  TEMPLATES PENDING REVIEW:
  ⓘ copilot-instructions.md  - Minimal (references plan in SPECKIT block) - no changes needed
  
  NO BREAKING CHANGES - This is the initial constitution.
  
  =============================================================================
-->

# Auth-Dark-Demo Constitution

## Core Principles

### I. Type Safety First (NON-NEGOTIABLE)
All code MUST be written in TypeScript with strict compiler settings. No JavaScript files permitted. Every function signature, return type, and variable MUST have explicit type annotations. Type inference is permitted only where the compiler can definitively narrow types. All form inputs and API responses MUST be validated and typed. External libraries MUST expose complete type definitions; untyped dependencies require explicit decision documentation with tech lead approval.

### II. Minimal, Curated Technology Stack
Only approved dependencies permitted: Next.js (latest, App Router), Tailwind CSS, Supabase, next-themes, react-hook-form, zod, **framer-motion** (scoped to theme toggle animation only), and TypeScript tooling. No UI component libraries (shadcn, MUI, etc.). Any new dependency requires explicit written justification and tech lead approval. Dependencies MUST solve a specific, documented problem; exploratory or "nice-to-have" packages are prohibited.

### III. Security-First Authentication
All authentication MUST route through Supabase with email + password credentials only. Protected API routes MUST validate session middleware. Client-side protected routes MUST use Next.js middleware. Session tokens MUST be httpOnly cookies. Sensitive operations require re-authentication. Password reset and account recovery MUST follow Supabase best practices. All auth changes MUST include security-focused code review.

### IV. Form Validation Discipline
All user-facing forms MUST use react-hook-form with zod schema validation. Validation MUST occur at client (zod) and server (zod) layers—never trust client-side input. Form error messages MUST reflect actual validation failure reasons. Custom validators for domain logic MUST be schema-encapsulated. All form submission MUST handle loading, error, and success states explicitly. Form field changes MUST not trigger full-page requests unless user-initiated.

### V. Dark/Light Mode Consistency
next-themes MUST manage all theme state. Theme preference MUST persist to localStorage. All UI color tokens MUST use CSS variables defined in Tailwind config. No hardcoded colors in components; use Tailwind semantic classes (bg-slate-50, dark:bg-slate-900, etc.). Color systems MUST support both light and dark modes without custom conditionals. Theme switching MUST not cause page flicker or layout shift. All design specs MUST include both light and dark preview.

### VI. Clean, Component-Free UI
All UI MUST use Tailwind CSS utility classes only. No custom CSS files except Tailwind config. Components MUST be server components by default; client interactivity MUST be minimal and isolated. Reusable UI patterns MUST be abstracted as composable functions, not component libraries. Layout and styling MUST prioritize clarity and maintainability over brevity. Custom classes (if any) MUST be defined in Tailwind configuration, not inline or in separate stylesheets.

## Technology Stack & Constraints

- **Frontend Framework**: Next.js (latest version, App Router, TypeScript)
- **Styling**: Tailwind CSS with CSS variables for theming
- **Authentication**: Supabase (email + password only)
- **Theme Management**: next-themes with localStorage persistence
- **Theme Toggle Animation**: framer-motion (scoped to sun/moon icon transition only)
- **Form Handling**: react-hook-form + zod
- **Language**: TypeScript (strict mode), no JavaScript files
- **Component Libraries**: None—Tailwind CSS utilities only
- **Protected Routes**: Next.js middleware + Supabase session validation

All dependencies MUST be approved before addition. Internal documentation MUST justify each external library's role.

## Development Workflow & Quality Gates

- **Code Language**: TypeScript with explicit types—all files must have `.ts` or `.tsx` extensions
- **Form Implementation**: Every form MUST follow react-hook-form + zod pattern with schema validation
- **Authentication Checks**: Protected routes MUST validate Supabase session via middleware
- **Style Consistency**: All colors MUST be defined in Tailwind config; no hardcoded values and NO inline styles beyond Tailwind utilities
- **Theme Testing**: All UI changes MUST be visually verified in both light and dark modes
- **Dependency Review**: Any new package MUST have explicit written approval documented in commit message
- **API Security**: All server-side auth checks MUST use Supabase Admin API or validated tokens

## Governance

This constitution is the authoritative source for project practices. All pull requests MUST verify compliance with these principles before merge. Amendments to this constitution require documented justification, tech lead review, and version bump:
- **MAJOR** bump: Principle removal or fundamental restatement (e.g., allowing JavaScript files)
- **MINOR** bump: New principle or significant constraint addition (e.g., adding testing requirement)
- **PATCH** bump: Clarifications, wording refinements, or examples (non-semantic changes)

All code reviews MUST explicitly reference which principles are satisfied by the change. If a principle cannot be met, the decision and rationale MUST be documented as a formal exception.

**Version**: 1.1.0 | **Ratified**: 2026-05-06 | **Last Amended**: 2026-05-06
