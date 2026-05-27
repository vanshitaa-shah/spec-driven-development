# Spec-Driven Development Workspace

This repository documents an experiment in **Spec-Driven Development (SDD)** using two different toolchains and structures.

## Why SDD Matters

Spec-Driven Development helps teams define behavior before implementation. This reduces ambiguity, improves collaboration, and keeps engineering work aligned with user outcomes.

Key benefits:

- Clear requirements before coding
- Better traceability from spec -> task -> code
- Easier review and safer changes
- Faster onboarding for new contributors
- Stronger confidence in feature completeness

## What Was Explored Here

This repo contains two project folders:

- `open-spec/auth-dark-demo`
- `spek-kit/auth-dark-demo`

In both folders, we tried to build the **same feature set**:

- Authentication demo (sign up, sign in, sign out, route protection)
- Dark mode support (theme switching and persistence)

The objective was to compare how each SDD approach guides feature design, implementation flow, and verification.

## Comparison Summary

| Area | OpenSpec Track | Spek-Kit Track |
| --- | --- | --- |
| Spec organization | `openspec/specs` + change archive | `specs/001-auth-dark-mode` package |
| Planning style | Proposal/design/tasks around change sets | Research/plan/tasks/checklists/contracts bundle |
| Implementation emphasis | Next.js app flow with middleware/auth/theme layering | End-to-end slice including API contracts and typed schemas |
| Best for | Change-oriented spec evolution | Feature-package style execution and delivery |

## Benefits and Cons

### OpenSpec

Benefits:

- Good for evolving requirements as change sets over time
- Strong proposal/design/task trace through change archives
- Easy to track "why" a change happened

Cons:

- Can feel heavier for very small, one-off features
- Requires discipline to keep change docs and code synchronized

### Spek-Kit

Benefits:

- Packs all feature artifacts in one place for fast execution
- Clear structure from research -> contracts -> plan -> tasks -> checklist
- Works well for focused feature delivery and onboarding

Cons:

- Feature-package model can duplicate context across many features
- Cross-feature architectural traceability may need extra documentation

## High-Level Repo Flow

1. Define and specify the auth + dark mode feature.
2. Build the same feature in both OpenSpec and Spek-Kit tracks.
3. Compare process clarity, traceability, and delivery flow.

## Individual Project READMEs

- [OpenSpec Auth Dark Demo](open-spec/auth-dark-demo/README.md)
- [Spek-Kit Auth Dark Demo](spek-kit/auth-dark-demo/README.md)