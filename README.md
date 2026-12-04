# Expensio Web Client

The React client for Expensio: a personal-finance app for logging transactions, understanding spending, planning a monthly budget, and funding savings goals.

The UI is built around one idea: **the server owns financial truth, the client makes it understandable.** Balance, analytics, budget spend, and goal progress are computed by the API and rendered here — not recalculated in the browser.

> **Status:** functional MVP. Auth, dashboard, transactions, analytics, budget, and goals are wired to the API. Some routes are placeholders and are labelled as such below. There are no automated frontend tests yet; the open gaps are listed under [Known limitations](#known-limitations).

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

## Requirements

- Node.js 20 LTS or newer
- The Expensio API running at the configured base URL, or a reachable deployment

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

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_BASE_URL` | Yes | API base, e.g. `http://localhost:2607/api/v1`. |
| `VITE_BACKEND_URL` | Yes | Backend origin used for the Google OAuth popup and its origin check. |
| `VITE_STREAM_URL` | No | Legacy streaming default; unused by shipped routes. |

Defaults fall back to `http://localhost:2607`, so local development works if the API uses its default port.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with HMR. |
| `npm run build` | `tsc -b && vite build` — typecheck, then production bundle. |
| `npm run lint` | ESLint (React Hooks + React Refresh rules). |
| `npm run preview` | Serve the production build locally. |

## Routes

| Route | Screen | Status |
| --- | --- | --- |
| `/` | Homepage | Placeholder |
| `/auth/login` | Login | Shipped |
| `/auth/register` | Register | Shipped |
| `/auth/forgot-password` | Forgot password | Shipped |
| `/auth/reset-password/:token` | Reset password | Shipped |
| `/auth/verify-email` | Email verification | UI shipped; server OTP check is currently broken |
| `/dashboard` | Balance, income, expense, cashflow, recent transactions | Shipped |
| `/transactions` | Ledger with search, filters, sort, pagination | Shipped |
| `/transactions/:id` | Transaction detail, edit, delete | Shipped |
| `/analytics` | Spending breakdown, trends, habits, review | Shipped |
| `/budget` | Monthly plan, categories, safe-to-spend, goals | Shipped |
| `/savings` | Savings | Locked placeholder |
| `/subscriptions` | Subscriptions | Locked placeholder |
| `/account` | Account | Placeholder |
| `*` | 404 | Shipped |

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
- **Zustand** owns only the auth session: access token, user id/name/email/avatar, auth provider, bootstrap loading flag.
- Local UI state (dialogs, selected month, form values) stays in `useState` / React Hook Form.

### One door for every response

Services call `apiHandler(schema, request)`. It validates the `{ success, message, data }` / `{ success: false, message, errors? }` envelope with Zod and either returns typed data or throws an `AppError`. A backend shape change fails at the boundary instead of becoming `undefined` in a chart.

## Authentication

- The access token lives **in memory** (Zustand), never in `localStorage` or `sessionStorage`.
- The refresh token is an `HttpOnly` cookie scoped to the auth path.
- On page load, `AuthProvider` calls `POST /auth/refresh-token`, then `GET /user/me`, and rehydrates the session.
- Route guards are centralized in `AuthProvider`; three token states (`undefined`, `null`, `string`) prevent a login-page flash during bootstrap.
- Google login uses a popup; the opener validates the message origin before accepting it.

## UI conventions

- Design tokens live in `src/styles/global.css` (`bg-bg`, `text-pri`, `border-bor`, ...). Use tokens, not raw Tailwind palette classes.
- Shared visual patterns are recorded in [`ui-registry.md`](ui-registry.md) — cards, tables, buttons, chips, skeletons, and states. Match it when adding UI.
- Reuse `Button`, `Input`, `EmptyState`, `ErrorState`, `Skeleton`, `OutcomeModal`, and the chart wrappers before creating new primitives.
- Every data-driven section should handle **loading, empty, and error** explicitly.
- Forms follow `Zod schema → useForm(zodResolver) → Input error → mutation`.

## Known limitations

- No automated tests (unit, component, integration, e2e, or accessibility).
- All routes are imported eagerly; no route-level code splitting.
- Query invalidation is manual and incomplete: analytics and budget are not invalidated by transaction writes.
- The auth refresh retry has a token-extraction bug and is not single-flight.
- `LoginResponseSchema` requires a refresh token in JSON even though the client only uses the access token.
- Accessibility gaps: shared `Button` removes visible focus; `Input` labels are not reliably associated with inputs; charts have no text alternative.
- Placeholder routes (Homepage, Savings, Subscriptions, Account) and legacy starter code (`LiveStream`/`hls.js`, unrouted `Expenses.tsx`) are still present.

## Related docs

- [`ui-registry.md`](ui-registry.md) — UI consistency contract
