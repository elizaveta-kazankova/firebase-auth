# Firebase Authentication (Next.js + Redux Toolkit)

An anonymized, production-derived example of a Firebase authentication flow built as a single Next.js App Router application. Authentication code lives in `libs/` without app-level `web`/`shared` folders. Product-specific naming, branding, mock data, analytics and backend coupling were removed.

## Features

- Email/password sign-in with "Remember me" persistence.
- Google and Microsoft OAuth sign-in via Firebase popups.
- Auth state synchronized with Redux Toolkit.
- Cookie-based route protection in Next.js middleware.
- Logout from the dashboard that clears both the Firebase session and local auth cookies.
- Real Firebase only: no mock mode, no fixtures, no fake profile.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19 |
| State | Redux Toolkit, React Redux |
| Forms | React Hook Form, Yup, `@hookform/resolvers` |
| Auth | Firebase Authentication |
| Styling | Tailwind CSS |

## Code highlights

- [`libs/account/features/login/`](libs/account/features/login/) — login screen, social buttons and form schema.
- [`libs/data-access/auth/src/`](libs/data-access/auth/src/) — Firebase setup, Redux slice and auth hooks.