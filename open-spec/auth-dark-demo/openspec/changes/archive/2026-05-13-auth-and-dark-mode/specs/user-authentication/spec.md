## ADDED Requirements

### Requirement: User can create an account
The system SHALL allow a new user to register with their full name, email address, and password. Registration SHALL be completed immediately without requiring email confirmation.

#### Scenario: Successful sign-up with valid inputs
- **WHEN** user submits the sign-up form with a valid full name, valid email, and matching passwords that meet strength requirements
- **THEN** a Supabase account is created, the user is signed in, and they are redirected to `/sign-in` with a success toast

#### Scenario: Sign-up fails with mismatched passwords
- **WHEN** user submits the sign-up form with a password and confirm-password that do not match
- **THEN** an inline validation error SHALL appear on the confirm-password field before submission

#### Scenario: Sign-up fails with invalid email format
- **WHEN** user submits the sign-up form with a malformed email address
- **THEN** an inline validation error SHALL appear on the email field before submission

#### Scenario: Sign-up fails with a Supabase error
- **WHEN** Supabase returns an error during `signUp()` (e.g., email already registered)
- **THEN** a generic error message SHALL be shown inline on the form without revealing the specific reason

#### Scenario: Sign-up form shows loading state on submit
- **WHEN** user clicks the submit button and the request is in flight
- **THEN** the submit button SHALL display a loading spinner and be disabled to prevent double-submission

---

### Requirement: User can sign in to their account
The system SHALL allow a registered user to sign in with their email and password.

#### Scenario: Successful sign-in with valid credentials
- **WHEN** user submits the sign-in form with a registered email and correct password
- **THEN** a Supabase session is established and the user is redirected to `/dashboard`

#### Scenario: Sign-in fails with invalid credentials
- **WHEN** user submits the sign-in form with an unregistered email or incorrect password
- **THEN** a generic error message SHALL be displayed inline on the form ("Invalid credentials. Please try again.")

#### Scenario: User can toggle password visibility
- **WHEN** user clicks the show/hide password icon on the password field
- **THEN** the password input type SHALL toggle between `password` and `text`

#### Scenario: Sign-in form shows loading state on submit
- **WHEN** user clicks the submit button and the request is in flight
- **THEN** the submit button SHALL display a loading spinner and be disabled

---

### Requirement: User can sign out
The system SHALL allow an authenticated user to end their session.

#### Scenario: Successful sign-out from dashboard
- **WHEN** authenticated user clicks the "Sign out" button on the dashboard
- **THEN** `supabase.auth.signOut()` is called, the session cookie is cleared, and the user is redirected to `/sign-in`

---

### Requirement: Unauthenticated users cannot access protected routes
The system SHALL prevent unauthenticated users from accessing `/dashboard` and redirect them to `/sign-in`.

#### Scenario: Unauthenticated user visits dashboard
- **WHEN** a user with no active session navigates to `/dashboard`
- **THEN** middleware SHALL intercept the request and redirect to `/sign-in` before the page renders

#### Scenario: Authenticated user is redirected away from auth pages
- **WHEN** a user with an active session navigates to `/sign-in` or `/sign-up`
- **THEN** middleware SHALL redirect them to `/dashboard`

#### Scenario: Expired session token is refreshed transparently
- **WHEN** a user with an expired access token but valid refresh token makes a request
- **THEN** middleware SHALL refresh the token, write updated cookies to the response, and allow the request to proceed without redirecting

---

### Requirement: Dashboard displays authenticated user information
The system SHALL show the authenticated user's profile information on the dashboard.

#### Scenario: Dashboard renders user email
- **WHEN** an authenticated user loads `/dashboard`
- **THEN** the page SHALL display the user's email address obtained via `supabase.auth.getUser()` server-side

#### Scenario: Dashboard is a Server Component
- **WHEN** `/dashboard` is rendered
- **THEN** user data SHALL be fetched server-side with no client-side data fetching on initial load

---

### Requirement: All auth forms validate inputs in real time
The system SHALL surface Zod validation errors inline on each field as the user interacts with the form.

#### Scenario: Field error shown after blur
- **WHEN** user focuses then leaves a required field without entering a value
- **THEN** an error message SHALL appear below that field

#### Scenario: Field error clears on valid input
- **WHEN** user corrects a field that has an error
- **THEN** the error message SHALL disappear as soon as the field value becomes valid
