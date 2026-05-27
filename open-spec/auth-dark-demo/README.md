# OpenSpec Auth + Dark Mode Demo

This folder contains the **OpenSpec-based** implementation of the Authentication + Dark Mode demo.

## Goal

Build and validate the same feature set as the Spek-Kit track using **OpenSpec** methodology:

- User sign up, sign in, sign out
- Protected dashboard access (middleware + session checks)
- Theme switching (light/dark) with persisted preference

---

## OpenSpec Theory of Flow

OpenSpec follows a **change-first, behavior-first** approach:

1. Capture a change proposal
2. Define behavior through specs
3. Break down into design and tasks (if needed)
4. Implement code aligned to the spec
5. Validate and archive the change

---

## Project Flow (OpenSpec Lifecycle)

1. **Specs & Changes** were created under `openspec/`:
   - `openspec/specs/`
   - `openspec/changes/archive/2026-05-13-auth-and-dark-mode/`

2. Core app behavior implemented via routes, pages, and shared components.

3. Supabase auth integration added through `lib/supabase/`.

4. Input validation and auth form behavior implemented in `lib/validations/` and `components/auth/`.

5. Theme behavior implemented through UI/theme components aligned with specs.

---

## OpenSpec Commands Used

```bash
# Initialize OpenSpec in the project
openspec init

# List active changes
openspec list

# View a specific change or spec
openspec show <change-id>

# Validate change/spec integrity
openspec validate <change-id>

# Archive a completed change
openspec archive <change-id>
Common Slash Commands (in AI assistant):

/openspec:proposal — Start a new change
/opsx:apply — Implement the approved change
/opsx:explore — Clarify ideas before committing