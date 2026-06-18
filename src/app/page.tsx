import Link from "next/link";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { AreaChart } from "@/components/charts";
import { Pricing } from "@/components/pricing";
import { FEATURES, REVENUE_LABELS, REVENUE_SERIES } from "@/lib/data";

const GITHUB_URL = "https://github.com/ramitworks";

export default function Landing() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />

      <main className="flex-1">
        <Hero />
        <Logos />
        <Features />
        <Stats />
        <section id="pricing" className="mx-auto w-full max-w-6xl px-4 py-24">
          <SectionHeading
            eyebrow="Pricing"
            title="Simple, transparent pricing"
            subtitle="Start free. Upgrade when you grow. Cancel anytime."
          />
          <Pricing />
        </section>
        <CTA />
      </main>

      <SiteFooter />
    </div>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-sm font-bold text-white">
        L
      </span>
      <span className="text-base font-semibold tracking-tight">Lumen</span>
    </div>
  );
}

function SiteNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3.5">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
          <a href="#features" className="transition hover:text-foreground">Features</a>
          <a href="#pricing" className="transition hover:text-foreground">Pricing</a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="transition hover:text-foreground">GitHub</a>
        </nav>
        <Link
          href="/dashboard"
          className="flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Open dashboard <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-16 pt-20 text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
        <Sparkles className="h-3.5 w-3.5 text-accent-2" />
        Now with real-time anomaly detection
      </span>
      <h1 className="mx-auto mt-6 max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
        Analytics that <span className="text-gradient">actually make sense</span>
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
        Lumen turns your product data into clear, real-time answers — so your whole
        team can make better decisions, faster.
      </p>
      <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Explore the live demo <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href="#features"
          className="rounded-xl border border-border-strong px-5 py-3 text-sm font-medium transition hover:bg-white/5"
        >
          See features
        </a>
      </div>

      {/* Product preview */}
      <div className="mx-auto mt-16 max-w-4xl rounded-2xl border border-border bg-surface p-3 shadow-2xl shadow-black/40">
        <div className="rounded-xl border border-border bg-background/60 p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="text-left">
              <p className="text-xs text-muted">Monthly revenue</p>
              <p className="text-2xl font-bold tracking-tight">$52,180</p>
            </div>
            <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
              ▲ 14.2%
            </span>
          </div>
          <AreaChart data={REVENUE_SERIES} labels={REVENUE_LABELS} height={220} />
        </div>
      </div>
    </section>
  );
}

function Logos() {
  const names = ["Acme", "Globex", "Initech", "Umbrella", "Hooli", "Northwind"];
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-10">
      <p className="text-center text-xs uppercase tracking-widest text-muted">
        Trusted by fast-growing teams
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
        {names.map((n) => (
          <span key={n} className="text-lg font-semibold tracking-tight text-muted">
            {n}
          </span>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent-2">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      <p className="mt-3 text-muted">{subtitle}</p>
    </div>
  );
}

function Features() {
  return (
    <section id="features" className="mx-auto w-full max-w-6xl px-4 py-24">
      <SectionHeading
        eyebrow="Features"
        title="Everything you need to understand your product"
        subtitle="Powerful out of the box, flexible when you need it."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-border bg-surface p-6 transition hover:border-border-strong"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent-2">
              <f.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    ["12B+", "Events / month"],
    ["99.99%", "Uptime SLA"],
    ["<100ms", "Query latency"],
    ["4.9/5", "Customer rating"],
  ];
  return (
    <section className="border-y border-border bg-surface/40">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-8 px-4 py-14 md:grid-cols-4">
        {stats.map(([big, small]) => (
          <div key={small} className="text-center">
            <p className="text-3xl font-bold tracking-tight text-gradient sm:text-4xl">
              {big}
            </p>
            <p className="mt-1 text-sm text-muted">{small}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-24">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-accent-soft to-transparent px-6 py-16 text-center">
        <div className="mx-auto flex max-w-xl flex-col items-center">
          <div className="mb-4 flex gap-1 text-amber-300">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to see your data clearly?
          </h2>
          <p className="mt-3 text-muted">
            Jump straight into the interactive dashboard demo — no signup required.
          </p>
          <Link
            href="/dashboard"
            className="mt-8 flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Open the dashboard <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted sm:flex-row">
        <Logo />
        <p>A portfolio demo by Ramit · Built with Next.js & Tailwind</p>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="transition hover:text-foreground">
          github.com/ramitworks
        </a>
      </div>
    </footer>
  );
}
