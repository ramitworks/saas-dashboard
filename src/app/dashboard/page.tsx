import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  CreditCard,
  Home,
  LayoutGrid,
  Search,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react";
import { AreaChart, BarChart, Sparkline } from "@/components/charts";
import {
  CHANNELS,
  KPIS,
  REVENUE_LABELS,
  REVENUE_SERIES,
  TRANSACTIONS,
} from "@/lib/data";

const NAV = [
  { icon: Home, label: "Overview", active: true },
  { icon: LayoutGrid, label: "Analytics" },
  { icon: Users, label: "Customers" },
  { icon: CreditCard, label: "Revenue" },
  { icon: Settings, label: "Settings" },
];

const STATUS_STYLES: Record<string, string> = {
  Paid: "bg-emerald-400/10 text-emerald-400",
  Pending: "bg-amber-400/10 text-amber-300",
  Failed: "bg-rose-400/10 text-rose-400",
};

export default function Dashboard() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-border bg-surface/50 p-4 lg:flex">
        <div className="flex items-center gap-2 px-2 py-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-sm font-bold text-white">
            L
          </span>
          <span className="text-base font-semibold tracking-tight">Lumen</span>
        </div>
        <nav className="mt-6 flex flex-col gap-1">
          {NAV.map((item) => (
            <button
              key={item.label}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                item.active
                  ? "bg-accent-soft text-foreground"
                  : "text-muted hover:bg-white/5 hover:text-foreground"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </nav>
        <Link
          href="/"
          className="mt-auto flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to site
        </Link>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border bg-background/70 px-4 py-3 backdrop-blur-xl sm:px-6">
          <div>
            <h1 className="text-lg font-semibold tracking-tight">Overview</h1>
            <p className="text-xs text-muted">Welcome back — here&apos;s your week.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-muted sm:flex">
              <Search className="h-4 w-4" />
              <span>Search…</span>
            </div>
            <button className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition hover:text-foreground">
              <Bell className="h-4 w-4" />
            </button>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-sm font-semibold text-white">
              R
            </span>
          </div>
        </header>

        <main className="flex-1 space-y-6 p-4 sm:p-6">
          {/* KPI cards */}
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {KPIS.map((kpi) => {
              const positive = kpi.delta >= 0;
              // For churn, a negative delta is good — colour by metric meaning.
              const good = kpi.label === "Churn" ? !positive : positive;
              return (
                <div
                  key={kpi.label}
                  className="rounded-2xl border border-border bg-surface p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-soft text-accent-2">
                      <kpi.icon className="h-4 w-4" />
                    </span>
                    <span
                      className={`flex items-center gap-0.5 text-xs font-medium ${
                        good ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 ${positive ? "" : "rotate-90"}`}
                      />
                      {Math.abs(kpi.delta)}%
                    </span>
                  </div>
                  <p className="mt-4 text-2xl font-bold tracking-tight">{kpi.value}</p>
                  <p className="text-xs text-muted">{kpi.label}</p>
                  <div className="mt-3">
                    <Sparkline data={kpi.series} positive={good} />
                  </div>
                </div>
              );
            })}
          </section>

          {/* Charts row */}
          <section className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-border bg-surface p-5 lg:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-semibold">Revenue</h2>
                  <p className="text-xs text-muted">Last 12 months</p>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
                  <TrendingUp className="h-3.5 w-3.5" /> +18%
                </span>
              </div>
              <AreaChart data={REVENUE_SERIES} labels={REVENUE_LABELS} height={240} />
            </div>

            <div className="rounded-2xl border border-border bg-surface p-5">
              <h2 className="font-semibold">Signups by channel</h2>
              <p className="mb-5 text-xs text-muted">This month</p>
              <BarChart data={CHANNELS} />
            </div>
          </section>

          {/* Transactions */}
          <section className="rounded-2xl border border-border bg-surface">
            <div className="flex items-center justify-between px-5 py-4">
              <h2 className="font-semibold">Recent transactions</h2>
              <button className="text-xs text-accent-2 transition hover:underline">
                View all
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-y border-border text-left text-xs text-muted">
                    <th className="px-5 py-2.5 font-medium">Invoice</th>
                    <th className="px-5 py-2.5 font-medium">Customer</th>
                    <th className="px-5 py-2.5 font-medium">Status</th>
                    <th className="px-5 py-2.5 font-medium">Date</th>
                    <th className="px-5 py-2.5 text-right font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {TRANSACTIONS.map((t) => (
                    <tr
                      key={t.id}
                      className="border-b border-border/60 transition last:border-0 hover:bg-white/[0.02]"
                    >
                      <td className="px-5 py-3 font-mono text-xs text-muted">{t.id}</td>
                      <td className="px-5 py-3">
                        <p className="font-medium">{t.customer}</p>
                        <p className="text-xs text-muted">{t.email}</p>
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[t.status]}`}
                        >
                          {t.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-muted">{t.date}</td>
                      <td className="px-5 py-3 text-right font-medium tabular-nums">
                        {t.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
