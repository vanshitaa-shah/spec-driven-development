# Feature Specification: Authentication and Dark/Light Mode Theming System

**Feature Branch**: `001-auth-dark-mode`  
**Created**: 2026-05-06  
**Status**: Draft  
**Input**: Build a Next.js authentication system with dark/light mode theming

## User Scenarios & Testing

### User Story 1 - User Sign Up (Priority: P1)

A new user arrives at the application and wants to create an account. They fill out a sign-up form with their full name, email, and a secure password. The system validates their input in real time, prevents submission with invalid data, and creates a new Supabase account. After successful sign-up, they are redirected to the sign-in page with a confirmation message.

**Why this priority**: Sign-up is the primary entry point for new users. Without this, the entire authentication system has no value.

**Independent Test**: Can be fully tested by visiting /sign-up, entering valid credentials, submitting the form, and verifying the user is created in the database and redirected to /sign-in with success confirmation.

**Acceptance Scenarios**:

1. **Given** user is on /sign-up page, **When** they enter valid full name (2+ chars), valid email, and matching passwords (6+ chars with uppercase and number), **Then** form submits and user is redirected to /sign-in with success toast
2. **Given** user is filling out the sign-up form and has not yet left the email field, **When** they are still typing an invalid email, **Then** no error is shown; **When** they leave (blur) the field, **Then** email field shows "Invalid email format" error that updates live on further input
3. **Given** user is filling out the sign-up form and has not yet left the password field, **When** they are still typing a password without uppercase, **Then** no error is shown; **When** they leave (blur) the field, **Then** password field shows "Password must contain 1 uppercase letter" error that updates live
4. **Given** user is filling out the sign-up form, **When** passwords don't match, **Then** confirm password field shows "Passwords do not match" error
5. **Given** user enters valid data and clicks submit, **When** form is submitting, **Then** submit button shows loading spinner and field inputs are disabled
6. **Given** user submits sign-up with email that already exists, **When** Supabase returns error, **Then** email field shows "Email is already registered" error message

---

### User Story 2 - User Sign In (Priority: P1)

An existing user wants to log into the application. They visit the sign-in page, enter their email and password, and the system authenticates them against Supabase. If credentials are valid, they are redirected to the /dashboard. If invalid, they see a clear error message.

**Why this priority**: Sign-in is the primary authentication flow. Both new and existing users must be able to access their accounts reliably.

**Independent Test**: Can be fully tested by creating a user account, logging out, visiting /sign-in, entering the account credentials, and verifying redirect to /dashboard with authenticated session.

**Acceptance Scenarios**:

1. **Given** user is on /sign-in page, **When** they enter a valid email and password, **Then** form submits, session is created, and user is redirected to /dashboard
2. **Given** user is filling out the sign-in form and has not yet left the email field, **When** they are still typing an invalid email, **Then** no error is shown; **When** they leave (blur) the field, **Then** email field shows "Invalid email format" error that updates live
3. **Given** user enters a wrong password, **When** they submit the form, **Then** form shows inline error "Invalid email or password"
4. **Given** user is on the sign-in form, **When** they click the show/hide password toggle, **Then** password field characters toggle between visible and masked
5. **Given** user enters valid credentials and clicks submit, **When** form is submitting, **Then** submit button shows loading spinner and field inputs are disabled
6. **Given** user is on /sign-in, **When** they click "New account?", **Then** they are redirected to /sign-up page
7. **Given** user is already authenticated and navigates to /sign-in or /sign-up, **When** the page loads, **Then** middleware immediately redirects them to /dashboard

---

### User Story 3 - Protected Dashboard Access (Priority: P2)

After logging in, users access the protected /dashboard page which displays a personalized welcome message with their email address. The dashboard includes a sign-out button that clears the session. Unauthenticated users attempting to access /dashboard are redirected to /sign-in by the authentication middleware.

**Why this priority**: The dashboard is the core feature users access after authentication. It demonstrates that protected routes are working correctly, but sign up and sign in must work first.

**Independent Test**: Can be fully tested by authenticating a user, navigating to /dashboard, verifying the email is displayed, then signing out and confirming redirect to /sign-in.

**Acceptance Scenarios**:

1. **Given** authenticated user is on /dashboard, **When** page loads, **Then** dashboard displays a welcome message including the user's **full name** (e.g., "Welcome, Jane Doe")
2. **Given** authenticated user is on /dashboard, **When** they look at the navbar, **Then** they see app logo/name on left, theme toggle on right, user **full name** in center, and sign out button
3. **Given** authenticated user clicks the sign out button, **When** action completes, **Then** session is cleared, user is redirected to /sign-in, and subsequent navigation to /dashboard redirects back to /sign-in
4. **Given** unauthenticated user (or expired session), **When** they navigate to or refresh /dashboard, **Then** middleware intercepts and redirects them to /sign-in
5. **Given** user is on /dashboard, **When** their session expires (if testing with forced expiration), **Then** they are logged out and redirected to /sign-in on next action

---

### User Story 4 - Dark/Light Mode Toggle with Persistence (Priority: P2)

Users can toggle between light and dark mode using an animated toggle button on the dashboard (and all pages). The chosen theme persists across page refreshes and new sessions using browser local storage. No theme flash occurs on page load, and all UI components fully support both themes through CSS variables.

**Why this priority**: Theme persistence and preference handling is critical for UX continuity, but sign-up/sign-in flows are primary.

**Independent Test**: Can be fully tested by toggling theme on any page, refreshing the page, and verifying the theme preference is retained. Also verify that navigating between pages maintains the selected theme.

**Acceptance Scenarios**:

1. **Given** user is on any page, **When** they click the dark/light toggle button, **Then** entire UI transitions to the selected theme (sun/moon icon animates)
2. **Given** user has selected dark mode, **When** they refresh the page, **Then** dark mode is still active (persisted from localStorage)
3. **Given** user is on the sign-in page in light mode, **When** they toggle to dark mode and sign in, **Then** dashboard loads directly in dark mode (no flash)
4. **Given** page is loading for the first time, **When** user's saved theme is dark, **Then** page renders in dark mode without brief flash of light mode
5. **Given** user navigates between /sign-up and /dashboard, **When** theme is set to dark mode, **Then** theme remains dark on all pages
6. **Given** user's browser has localStorage disabled, **When** they toggle theme and refresh, **Then** theme selection is handled gracefully without JavaScript errors

---

### Edge Cases

- What happens when Supabase connection is unavailable during login? → System shows "Unable to connect. Please try again." error; retry button available
- How does the app handle session expiration mid-navigation? → User is silently logged out and redirected to /sign-in on next action requiring auth
- What happens when an authenticated user navigates to /sign-in or /sign-up? → Middleware redirects them to /dashboard immediately
- Does form state persist correctly when switching between light/dark themes? → Form input values and errors remain intact when toggling theme
- What happens if user disables JavaScript? → Form validation and submission must work server-side; user sees appropriate error messages
- How are password reset tokens handled securely? → Supabase handles password reset email tokens; password reset is out of scope for this feature
- What if user blocks localStorage? → Theme defaults to system preference or light mode; app remains functional (user just can't persist preference)

## Requirements

### Functional Requirements

- **FR-001**: System MUST authenticate users via Supabase with email + password (no SSO/OAuth); Supabase email confirmation MUST be disabled so users can sign in immediately after sign-up
- **FR-002**: System MUST validate all form inputs client-side with zod and server-side with zod
- **FR-003**: System MUST prevent account creation with duplicate email addresses
- **FR-004**: System MUST persist theme preference to localStorage using next-themes and restore it on page load
- **FR-005**: System MUST render complete UI in both light and dark CSS variable themes with no hardcoded colors
- **FR-006**: Middleware MUST enforce bidirectional route protection: unauthenticated users accessing /dashboard MUST be redirected to /sign-in; authenticated users accessing /sign-in or /sign-up MUST be redirected to /dashboard
- **FR-007**: All forms MUST be implemented with react-hook-form + zod schema validation
- **FR-008**: Session tokens MUST be httpOnly cookies, never localStorage
- **FR-009**: System MUST prevent form submission during loading state and display loading spinner
- **FR-010**: All API routes MUST validate authentication before returning user data
- **FR-011**: Sign-up form MUST validate: full name (min 2 chars), email (valid format), password (min 6 chars, 1 uppercase, 1 number), confirm password (must match)
- **FR-012**: Sign-in form MUST validate: email (valid format), password (min 8 chars, required)
- **FR-013**: Validation errors MUST appear after the user leaves a field for the first time (on blur), then update in real time as the user corrects their input (`onTouched` mode); no errors shown on a pristine untouched field
- **FR-014**: System MUST display Supabase error messages to user in human-readable form
- **FR-015**: Theme toggle button MUST animate smoothly between sun and moon icons using **framer-motion** (explicitly approved dependency for this feature; see constitution amendment)
- **FR-016**: Dashboard MUST display authenticated user's **full name** in the welcome message (e.g., "Welcome, Jane Doe") and in the navbar; full name is stored in Supabase user metadata at sign-up
- **FR-017**: Sign-out button MUST clear session and redirect to /sign-in
- **FR-018**: Application MUST be fully responsive on mobile, tablet, and desktop screens

### Key Entities

- **User**: Represents an authenticated user with email, encrypted password, **full name** (stored in Supabase user metadata), and account metadata (created_at, updated_at). Stored in Supabase auth schema.
- **Session**: Represents an active user session with httpOnly cookie token and expiration time. Managed by Supabase.
- **Theme Preference**: Represents user's light/dark mode choice. Stored in localStorage and managed by next-themes provider.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Users can create a new account in under 2 minutes with clear validation feedback
- **SC-002**: Users can sign in and access the dashboard in under 30 seconds
- **SC-003**: Theme toggle occurs with less than 200ms latency and no visual flashing
- **SC-004**: Theme preference persists correctly across 100% of page refreshes
- **SC-005**: Unauthenticated users are redirected to /sign-in within 1 second of accessing protected routes
- **SC-006**: All validation errors are displayed to users in real time with specific, actionable messages
- **SC-007**: Form submission is prevented during loading state, preventing duplicate submissions
- **SC-008**: Application remains fully functional and responsive on screens from 320px to 2560px wide
- **SC-009**: No console errors occur during normal user flows (sign up, sign in, theme toggle, sign out)
- **SC-010**: Loading states are visible for all async operations (form submission, sign out)

## Assumptions

- Supabase project is already created and configured with email/password authentication enabled
- Target users have modern browsers with localStorage support (localStorage availability is not guaranteed but app handles gracefully)
- Application will be served over HTTPS in production (required for secure cookies)
- Mobile-first responsive design is a requirement (based on "fully responsive" acceptance criteria)
- Users have stable internet connectivity for auth operations (offline support is out of scope)
- No third-party authentication providers (Google, GitHub, etc.) are required in this feature
- Password reset functionality (forgot password flow) is out of scope for this feature
- Form validation on server-side uses the same zod schemas as client-side (to match constitution requirement)
- framer-motion is an **explicitly approved dependency** for this feature, used solely for the theme toggle sun/moon icon animation; no other use of framer-motion is permitted without further approval
- CSS custom properties (variables) are defined in Tailwind config and globals.css per constitution
- All visible colors must respect dark/light mode; no hardcoded hex values in components
- Supabase email confirmation is **disabled**; users can sign in immediately after creating an account with no email verification step

## Clarifications

### Session 2026-05-06

- Q: Is Supabase email confirmation enabled, or will users be able to sign in immediately after registration? → A: Confirmation disabled — users can sign in immediately after sign-up
- Q: Should the user's full name be displayed somewhere in the app, or collected only for Supabase metadata? → A: Display full name in dashboard welcome message and navbar
- Q: Should framer-motion be approved for the theme toggle animation, or use Tailwind CSS transitions only? → A: Approve framer-motion — added to constitution approved dependency list, scoped to theme toggle animation only
- Q: When should inline validation errors first appear — on every keystroke or after the user has blurred the field? → A: On blur first, then live updates (`onTouched` mode)
- Q: Should authenticated users be redirected away from /sign-in and /sign-up automatically? → A: Redirect to /dashboard — middleware guards both directions symmetrically
