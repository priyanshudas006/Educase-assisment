# PopX

A sleek, mobile-first authentication UI built with React 19 and Tailwind CSS v4. PopX demonstrates a complete sign-up / login flow with client-side persistence — no backend required.

---

## Features

- **Landing page** with call-to-action navigation to Login or Sign Up
- **Sign Up form** — collects user details and persists a `user` object to `localStorage`
- **Login form** — validates entry and restores session from `localStorage`
- **Profile page** — displays the authenticated user's stored details
- Mobile-card layout (~360 × 680 px) centered on all screen sizes
- Reusable `Button` and `Input` components
- Client-side routing with no full-page reloads

---

## Tech Stack

| Layer | Technology |
|---|---|
| Bundler | [Vite](https://vitejs.dev/) |
| UI Library | [React 19](https://react.dev/) |
| Routing | [React Router DOM v7](https://reactrouter.com/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| Package Manager | npm |
| Persistence | Browser `localStorage` |

---

## Project Structure

```
Frontend/
├── public/
├── src/
│   ├── App.jsx              # Root component; defines all routes
│   ├── main.jsx             # React DOM entry point
│   └── index.css            # Tailwind base imports
├── pages/
│   ├── Landing.jsx          # "/" — hero / entry screen
│   ├── Login.jsx            # "/login" — login form
│   ├── Signup.jsx           # "/signup" — registration form
│   └── Profile.jsx          # "/profile" — user profile view
├── components/
│   ├── Button.jsx           # Reusable styled button
│   └── Input.jsx            # Reusable styled input field
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

Verify your versions:

```bash
node -v
npm -v
```

### Install

```bash
cd Frontend
npm install
```

### Run Dev Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. The page hot-reloads on file changes.

---

## Available Scripts

Run these from inside the `Frontend/` directory.

| Script | Command | Description |
|---|---|---|
| Dev server | `npm run dev` | Starts Vite dev server with HMR |
| Production build | `npm run build` | Outputs optimised bundle to `dist/` |
| Preview build | `npm run preview` | Serves the `dist/` build locally |
| Lint | `npm run lint` | Runs ESLint across the source files |

---

## Routing

All routes are defined in `Frontend/src/App.jsx` using React Router DOM v7.

| Path | Component | Description |
|---|---|---|
| `/` | `Landing` | Entry screen with links to Login and Sign Up |
| `/login` | `Login` | Login form; reads user from `localStorage` |
| `/signup` | `Signup` | Registration form; writes user to `localStorage` |
| `/profile` | `Profile` | Displays the currently stored user object |

> There is no route guard or redirect for unauthenticated access. Navigating directly to `/profile` without a stored user is handled UI-only.

---

## Data Persistence

Authentication state is stored entirely in the browser's `localStorage`. No tokens, cookies, or server sessions are used.

| Key | Value | Set by | Read by |
|---|---|---|---|
| `user` | JSON-serialised user object | `Signup.jsx`, `Login.jsx` | `Profile.jsx` |

**Write (Signup / Login):**

```js
localStorage.setItem('user', JSON.stringify(userObject));
```

**Read (Profile):**

```js
const user = JSON.parse(localStorage.getItem('user'));
```

To clear the session, remove the key manually:

```js
localStorage.removeItem('user');
```

---

## Notes / Limitations

- **No real authentication.** There is no password hashing, token validation, or session expiry. Any value entered in the login form is accepted as long as a matching `user` key exists in `localStorage`.
- **No backend / API.** All data is local to the browser. Clearing browser storage resets the app completely.
- **No form validation library.** Input validation (if any) is handled inline; there is no integration with Zod, Yup, or React Hook Form.
- **No protected routes.** React Router guards (e.g. `<PrivateRoute>`) are not implemented.
- **No deployment configuration.** CI/CD, Docker, and hosting setup are out of scope for this project and are not included.

---

## Screenshots

> _Replace the placeholders below with actual screenshots once the UI is finalised._

| Landing | Login | Sign Up | Profile |
|---|---|---|---|
| `screenshots/landing.png` | `screenshots/login.png` | `screenshots/signup.png` | `screenshots/profile.png` |
