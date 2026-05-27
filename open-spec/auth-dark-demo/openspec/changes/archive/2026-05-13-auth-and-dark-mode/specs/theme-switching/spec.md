## ADDED Requirements

### Requirement: App respects system dark/light preference by default
The system SHALL default to the user's operating system color scheme preference (light or dark) when no stored preference exists.

#### Scenario: First visit with system dark preference
- **WHEN** a user visits the app for the first time on a device with dark mode enabled at the OS level
- **THEN** the app SHALL render in dark mode without any flash or delay

#### Scenario: First visit with system light preference
- **WHEN** a user visits the app for the first time on a device with light mode enabled at the OS level
- **THEN** the app SHALL render in light mode without any flash or delay

---

### Requirement: User can toggle between dark and light mode
The system SHALL provide a toggle control that switches between dark and light themes.

#### Scenario: User switches to dark mode
- **WHEN** user clicks the ThemeToggle while in light mode
- **THEN** the app SHALL immediately switch to dark mode and all components SHALL update their appearance

#### Scenario: User switches to light mode
- **WHEN** user clicks the ThemeToggle while in dark mode
- **THEN** the app SHALL immediately switch to light mode and all components SHALL update their appearance

#### Scenario: ThemeToggle shows correct icon for current mode
- **WHEN** app is in dark mode
- **THEN** the toggle SHALL display a sun icon indicating the action will switch to light
- **WHEN** app is in light mode
- **THEN** the toggle SHALL display a moon icon indicating the action will switch to dark

---

### Requirement: Theme preference persists across sessions
The system SHALL remember the user's theme choice and restore it on subsequent visits.

#### Scenario: Preference is restored on return visit
- **WHEN** user sets the theme to dark, closes the browser, and returns to the app
- **THEN** the app SHALL render in dark mode without requiring the user to toggle again

#### Scenario: No flash of wrong theme on load
- **WHEN** any page loads with a stored theme preference
- **THEN** the correct theme class SHALL be applied before React hydration, producing no visible flash of the wrong theme

---

### Requirement: All components support both themes
Every UI component in the app SHALL have explicit dark mode styles applied via Tailwind `dark:` prefix classes.

#### Scenario: Auth card renders correctly in dark mode
- **WHEN** the app is in dark mode and a user views `/sign-in` or `/sign-up`
- **THEN** the card, inputs, button, and error messages SHALL all use dark-mode color values from CSS variables

#### Scenario: Dashboard renders correctly in dark mode
- **WHEN** the app is in dark mode and a user views `/dashboard`
- **THEN** the navbar, user info section, and sign-out button SHALL all use dark-mode color values

---

### Requirement: Theme toggle is animated
The ThemeToggle icon transition SHALL use framer-motion for a smooth visual switch between sun and moon icons.

#### Scenario: Icon animates on theme change
- **WHEN** user clicks the ThemeToggle
- **THEN** the icon SHALL animate (rotate or fade) as it transitions between sun and moon states
