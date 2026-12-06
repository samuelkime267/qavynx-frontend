import { Button, InlineLoader } from "@/components";
import { Logo } from "@/components/icons";
import useDemoLogin from "@/features/auth/utils/useDemoLogin";
import {
  ArrowRight,
  BarChart3,
  CircleDollarSign,
  ShieldCheck,
  Sparkles,
  Target,
  Wallet,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const features = [
  {
    icon: Wallet,
    title: "Know your balance",
    body: "Every income, expense and goal contribution updates one ledger, so the number on screen is the number in the database.",
  },
  {
    icon: BarChart3,
    title: "See the pattern",
    body: "Spending breakdowns, trends and habits show where the money went — without spreadsheet archaeology.",
  },
  {
    icon: CircleDollarSign,
    title: "Plan the month",
    body: "Set a monthly budget, move money between categories, and track safe-to-spend as the month unfolds.",
  },
  {
    icon: Target,
    title: "Fund the goal",
    body: "Create savings goals with a target date and watch each contribution move the progress bar.",
  },
  {
    icon: ShieldCheck,
    title: "Server-owned truth",
    body: "Balance-changing writes run in a MongoDB transaction. The client renders the API's answer; it does not guess.",
  },
  {
    icon: Sparkles,
    title: "Built to be read",
    body: "Strict TypeScript, Zod validation at every boundary, and one response envelope across the whole API.",
  },
];

export default function Homepage() {
  const { startDemo, isLoading } = useDemoLogin();

  return (
    <div className="w-full min-h-screen bg-sur text-text-pri">
      <header className="w-full border-b border-bor bg-bg/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 p-4">
          <NavLink to="/" className="flex items-center gap-2">
            <Logo className="size-9 text-pri" />
            <span className="text-lg font-semibold tracking-tight">Qavynx</span>
          </NavLink>

          <nav className="flex items-center gap-3">
            <NavLink
              to="/auth/login"
              className="hidden text-sm text-text-sec hover:text-pri sm:block"
            >
              Log in
            </NavLink>
            <NavLink to="/auth/register">
              <Button btnType="primary" className="w-auto px-5 text-sm">
                Create account
              </Button>
            </NavLink>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 py-16 lg:grid-cols-2 lg:py-24">
          <div className="flex flex-col items-start gap-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-sec/50 px-3 py-1 text-xs font-medium text-pri">
              <Sparkles className="size-3.5" />
              Personal finance, without the guesswork
            </span>

            <h1 className="max-w-xl text-4xl font-semibold leading-tight normal-case tracking-tight text-text-pri sm:text-5xl">
              Understand your money before the month gets away.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-text-sec">
              Qavynx keeps the ledger, the balance, the budget and the savings
              goal in one place. Log a transaction and the API does the
              arithmetic — the dashboard just makes it clear.
            </p>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button
                btnType="primary"
                className="w-full sm:w-auto"
                onClick={startDemo}
                disabled={isLoading}
              >
                {isLoading ? <InlineLoader /> : "Explore the live demo"}
                {!isLoading && <ArrowRight className="size-4" />}
              </Button>
              <NavLink to="/auth/register" className="w-full sm:w-auto">
                <Button btnType="secondary" className="w-full sm:w-auto">
                  Start free
                </Button>
              </NavLink>
            </div>

            <p className="text-xs text-text-mute">
              Demo opens a shared account with sample data. No card, no setup.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-sec/30 blur-2xl" />
            <div className="relative grid grid-cols-1 gap-4 rounded-2xl border border-bor bg-bg p-4 shadow-sm sm:grid-cols-2">
              <div className="rounded-xl border border-bor p-4 sm:col-span-2">
                <p className="text-xs uppercase tracking-wide text-text-mute">
                  Available balance
                </p>
                <p className="mt-1 text-3xl font-semibold text-pri">
                  ₦2,480,500
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-success">
                  <span className="size-2 rounded-full bg-success" />
                  All accounts reconciled
                </div>
              </div>

              {[
                ["Income this month", "₦840,000", "text-success"],
                ["Expenses this month", "₦512,300", "text-err"],
                ["Budget left", "₦327,700", "text-pri"],
                ["Goal progress", "68%", "text-pri"],
              ].map(([label, value, color]) => (
                <div key={label} className="rounded-xl border border-bor p-4">
                  <p className="text-xs text-text-mute">{label}</p>
                  <p className={`mt-1 text-xl font-semibold ${color}`}>
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-bor bg-bg">
          <div className="mx-auto w-full max-w-6xl px-4 py-14">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-text-mute">
                What it does
              </p>
              <h2 className="mt-2 text-2xl font-semibold normal-case text-text-pri sm:text-3xl">
                One app for the questions you actually ask about money.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, body }) => (
                <article
                  key={title}
                  className="rounded-xl border border-bor bg-bg p-5 transition-colors hover:bg-sur/60"
                >
                  <div className="flex size-10 items-center justify-center rounded-lg bg-sec/40 text-pri">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold normal-case text-text-pri">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-sec">
                    {body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-4 py-16 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold normal-case text-text-pri">
              Try it with a real ledger.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-text-sec">
              The demo account is preloaded with transactions, a monthly budget
              and a savings goal. Log a new expense and watch every screen
              update from the same source of truth.
            </p>
          </div>
          <Button
            btnType="primary"
            className="w-full sm:w-auto"
            onClick={startDemo}
            disabled={isLoading}
          >
            {isLoading ? <InlineLoader /> : "Open the demo"}
            {!isLoading && <ArrowRight className="size-4" />}
          </Button>
        </section>
      </main>

      <footer className="border-t border-bor bg-bg">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-text-mute sm:flex-row">
          <span>© {new Date().getFullYear()} Qavynx</span>
          <span>Built with React, Express, MongoDB and a lot of Zod.</span>
        </div>
      </footer>
    </div>
  );
}
