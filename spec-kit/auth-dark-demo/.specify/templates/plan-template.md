# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript (strict mode)  
**Primary Dependencies**: Next.js (latest, App Router), Tailwind CSS, Supabase, next-themes, react-hook-form, zod  
**Storage**: Supabase PostgreSQL  
**Testing**: Vitest / Jest (TypeScript)  
**Target Platform**: Web browser (modern ES2020+)
**Project Type**: Next.js full-stack web application  
**Performance Goals**: First Contentful Paint <1.5s, Largest Contentful Paint <2.5s, theme switch <100ms  
**Constraints**: No UI component libraries, no new dependencies without explicit approval, TypeScript strict mode required  
**Scale/Scope**: Minimal MVP for auth + dark/light mode toggle with clean Tailwind UI

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

All features MUST satisfy:
- **Type Safety First**: All code TypeScript with explicit types (no .js files)
- **Minimal Tech Stack**: Only approved dependencies (Next.js, Tailwind, Supabase, next-themes, react-hook-form, zod)
- **Security-First Auth**: Protected routes via middleware + Supabase session validation
- **Form Validation Discipline**: react-hook-form + zod on client and server
- **Dark/Light Mode Consistency**: next-themes + CSS variables in Tailwind config
- **Clean UI**: Tailwind CSS utilities only, no component libraries

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
# Next.js Full-Stack App with App Router
src/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/
│   │   ├── page.tsx               # Protected route
│   │   └── layout.tsx
│   ├── api/
│   │   ├── auth/route.ts
│   │   └── [other routes]
│   ├── globals.css                # Tailwind directives
│   └── layout.tsx                 # Root layout with Theme Provider
├── components/
│   ├── ThemeToggle.tsx            # next-themes client component
│   ├── AuthForm.tsx               # react-hook-form + zod
│   └── [other UI components]
├── types/
│   ├── auth.ts
│   └── [domain types]
├── hooks/
│   ├── useAuth.ts
│   └── [custom hooks]
├── lib/
│   ├── supabase.ts                # Supabase client setup
│   └── [utilities]
└── middleware.ts                  # Session validation for protected routes

tests/
├── unit/
├── integration/
└── e2e/
```

**Structure Decision**: [Document the selected structure and reference the real
directories captured above]

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
