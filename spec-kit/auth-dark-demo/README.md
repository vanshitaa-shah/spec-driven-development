# Spek-Kit Auth + Dark Mode Demo

This folder contains the Spek-Kit based implementation of the same auth + dark mode feature.

## Goal

Deliver the same functional scope as the OpenSpec track:

- Sign up, sign in, sign out
- Auth-protected dashboard
- Dark mode toggle and theme preference handling

## Spek-Kit Theory of Flow

Spek-Kit promotes a feature-package execution model where all planning artifacts live together for one feature.

Typical flow:

1. Research and requirement framing.
2. Data model and contract definition.
3. Implementation planning and task slicing.
4. Incremental implementation against tasks.
5. Checklist-driven validation and completion.

This improves handoff clarity and keeps specs, contracts, and tasks tightly coupled.

## Project Flow in This Folder

1. Feature bundle created under `specs/001-auth-dark-mode/`.
2. Supporting docs authored in:
   - `research.md`
   - `data-model.md`
   - `contracts/`
   - `plan.md`
   - `tasks.md`
   - `checklists/requirements.md`
3. Auth endpoints and UI flows implemented in:
   - `src/app/api/auth/`
   - `src/components/auth/`
4. Validation schemas added in `src/lib/validations/`.
5. Theme toggle and app-level behavior implemented in shared app/components.

## Implementation Flow

1. Read `specs/001-auth-dark-mode/spec.md` plus contracts/checklists to confirm expected behavior.
2. Implement auth API endpoints in `src/app/api/auth/`.
3. Build auth screens and interaction states in `src/components/auth/` and auth routes.
4. Add validation and typed request/response handling in `src/lib/validations/` and `src/types/`.
5. Verify protected dashboard access and dark-mode behavior end to end.

## Spek-Kit Flow Commands Used

```bash
# define principles
constitution

# write feature spec
specify

# clear ambiguities
clarify

# create execution plan
plan

# generate task breakdown
tasks

# inspect risks and gaps
analyze

# execute implementation
implement
```

## Key Areas

- Feature specs: `specs/001-auth-dark-mode/`
- App routes and API routes: `src/app/`
- Auth components: `src/components/auth/`
- Shared UI: `src/components/ui/`
- Supabase helpers: `src/lib/supabase/`

## Commands

```bash
# install dependencies
npm install

# run development server
npm run dev

# production build
npm run build

# run production server
npm run start

# lint project
npm run lint
```