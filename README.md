# Qavynx Web Client

The React client for Qavynx: a personal-finance app for logging transactions, understanding spending, planning a monthly budget, and funding savings goals.

The UI is built around one idea: **the server owns financial truth, the client makes it understandable.** Balance, analytics, budget spend, and goal progress are computed by the API and rendered here — not recalculated in the browser.

## Stack

- React 19 + TypeScript (strict)
- Vite 7
- Tailwind CSS 4 with semantic design tokens
- TanStack Query 5 for server state
- Zustand 5 for the auth/session store
- React Hook Form + Zod 4 for forms and validation
- React Router 7
- Chart.js via `react-chartjs-2`
- lucide-react / react-icons
- Vitest + Testing Library for unit tests; Playwright for the main journey

## Requirements

- Node.js 20 LTS or newer
- The Qavynx API running at the configured base URL, or a reachable deployment

## Quick start

```bash
cd frontend
npm install
# create .env using the variables below
npm run dev
```

The app runs at `http://localhost:5173`.

## Environment

Create `frontend/.env`. All `VITE_*` values are compiled into the client and are **public** — never put secrets here.

| Variable           | Required | Purpose                                                                   |
| ------------------ | -------- | ------------------------------------------------------------------------- |
| `VITE_BASE_URL`    | Yes      | API base, e.g. `http://localhost:2607/api/v1`.                            |
| `VITE_BACKEND_URL` | Yes      | Backend origin; where Google sign-in starts.                              |

Defaults fall back to `http://localhost:2607`, so local development works if the API uses its default port.

## Scripts

| Command               | What it does                                                     |
| --------------------- | ---------------------------------------------------------------- |
| `npm run dev`         | Vite dev server with HMR.                                        |
| `npm run build`       | `tsc -b && vite build` — typecheck, then production bundle.      |
| `npm run lint`        | ESLint (React Hooks + React Refresh rules).                      |
| `npm run preview`     | Serve the production build locally.                              |
| `npm test`            | Vitest unit tests (jsdom).                                       |
| `npm run test:watch`  | Vitest in watch mode.                                            |
| `npm run test:e2e`    | Playwright main-journey test (needs the API plus a dev server).  |

## Routes

| Route                        | Screen                                                        | Status  |
| ---------------------------- | ------------------------------------------------------------- | ------- |
| `/`                          | Product landing page with demo login                          | Shipped |
| `/auth/login`                | Login                                                         | Shipped |
| `/auth/register`             | Register                                                      | Shipped |
| `/auth/forgot-password`      | Forgot password                                               | Shipped |
| `/auth/reset-password/:token`| Reset password                                                | Shipped |
| `/auth/verify-email`         | Email verification                                            | Shipped |
| `/dashboard`                 | Balance, income, expense, cashflow, recent transactions       | Shipped |
| `/transactions`              | Ledger with search, filters, sort, pagination                 | Shipped |
| `/transactions/:id`          | Transaction detail, edit, delete                              | Shipped |
| `/analytics`                 | Spending breakdown, trends, habits, review                    | Shipped |
| `/budget`                    | Monthly plan, categories, safe-to-spend, goals                | Shipped |
| `/account`                   | Profile, session and email-verification status                | Shipped |
| `*`                          | 404                                                           | Shipped |

## Architecture

```text
src/
├── pages/                  route-level composition
├── features/<domain>/      components, schemas, services, utils
│   ├── auth/
│   ├── user/
│   ├── category/
│   ├── transaction/
│   ├── analytics/
│   └── budget/
├── components/             shared visual language
│   ├── ui/                 low-level primitives (dialog, table, input-otp, ...)
│   └── ...                 Button, Input, StatusCard, charts, states
├── providers/              AuthProvider: bootstrap, interceptors, route guard
├── stores/                 Zustand auth store
├── schemas/                cross-feature Zod schemas
├── data/                   route constants, query keys, navigation, durations
├── utils/                  apiHandler, formatting, error handling, hooks
├── config/                 Vite env access
└── styles/                 Tailwind entry + design tokens
```

Feature-first is deliberate: everything a change touches for one domain lives together, and pages stay focused on layout and dialog orchestration.

### Server state vs session state

- **TanStack Query** owns transactions, balance, analytics, budgets, goals, categories, and the current user. Writes invalidate the affected queries.
- **Zustand** owns only the auth session: access token, user id/name/email/avatar, email-verification flag, auth provider, bootstrap loading flag.
- Local UI state (dialogs, selected month, form values) stays in `useState` / React Hook Form.

### One door for every response

Services call `apiHandler(schema, request)`. It validates the `{ success, message, data }` / `{ success: false, message, errors? }` envelope with Zod and either returns typed data or throws an `AppError`. A backend shape change fails at the boundary instead of becoming `undefined` in a chart.

## Authentication

- The access token lives **in memory** (Zustand), never in `localStorage` or `sessionStorage`.
- The refresh token is an `HttpOnly` cookie scoped to the auth path and is never read by JavaScript.
- On page load, `AuthProvider` calls `POST /auth/refresh-token`, then `GET /user/me`, and rehydrates the session.
- A single-flight helper (`src/lib/authRefresh.ts`) ensures concurrent 401s trigger **one** refresh; the old token is rotated server-side.
- A 401 from a normal request refreshes once and replays the request with the new header (`src/lib/authRefreshInterceptor.ts`). Refresh calls and already-retried requests are never retried again.
- Route guards are centralized in `AuthProvider`; three token states (`undefined`, `null`, `string`) prevent a login-page flash during bootstrap.
- The landing page starts a demo session through `POST /auth/demo`; no credentials are embedded in the client.
- Google login runs in the same tab. The backend callback sets the refresh cookie and redirects to `/auth/login?provider=google`; `AuthProvider` bootstraps from the cookie and redirects to the dashboard, and `useOAuth` shows `?error=` messages. No popup or polling.

## Accessibility

- `Input`, `TextArea`, and the category dropdown associate labels with inputs and expose `aria-invalid` / `aria-describedby` with an error `role="alert"`.
- `Button` keeps a visible `focus-visible` ring and defaults to `type="button"` so it does not submit forms accidentally.
- Charts render inside a `<figure>` with an `sr-only` text summary of the data.
- Server field errors are mapped back onto the matching form field.

## UI conventions

- Design tokens live in `src/styles/global.css` (`bg-bg`, `text-pri`, `border-bor`, ...). Use tokens, not raw Tailwind palette classes.
- Shared visual patterns are recorded in [`ui-registry.md`](ui-registry.md) — cards, tables, buttons, chips, skeletons, and states. Match it when adding UI.
- Reuse `Button`, `Input`, `EmptyState`, `ErrorState`, `Skeleton`, `OutcomeModal`, and the chart wrappers before creating new primitives.
- Every data-driven section should handle **loading, empty, and error** explicitly.
- Forms follow `Zod schema → useForm(zodResolver) → Input error → mutation`.

## Testing

```bash
npm test          # 13 unit tests: refresh, 401 retry, OAuth error handoff
npm run test:e2e  # 1 Playwright journey: demo login → log expense → balance follows
```

The unit suite runs in jsdom with `@testing-library/jest-dom`. The Playwright test starts the Vite dev server and expects the API on `http://localhost:2607`; set `E2E_BASE_URL` to point at an already-running frontend instead.

## Known limitations

- All routes are imported eagerly; the production bundle is ~1.2 MB (361 kB gzipped) before route-level code splitting.
- Query invalidation is still manual: some analytics/budget views refresh on focus rather than immediately after every write.
- The Playwright journey is the only browser-level test; component coverage is limited to the auth-refresh path.
