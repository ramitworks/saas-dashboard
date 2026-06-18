# Lumen — SaaS Landing + Dashboard

A polished, **no-AI** web app showcasing core front-end skills: a modern SaaS **marketing site** plus a fully designed **analytics dashboard** with hand-built charts.

🔗 **Live demo:** _(add Vercel URL after deploy)_ · `/` landing · `/dashboard` app

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![Tailwind](https://img.shields.io/badge/Tailwind-v4-38bdf8) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)

## Why it's here

Not every project needs AI. This one demonstrates the bread-and-butter of freelance
web work: **clean, responsive, accessible UI**, a real component architecture, and
attention to design detail — landing page conversion patterns *and* a data-dense app.

## What's inside

**Landing page (`/`)**
- Sticky nav, gradient hero with a live product-preview chart
- Logo wall, feature grid, stats band
- Interactive pricing with **monthly/annual toggle**
- Testimonial CTA and footer

**Dashboard (`/dashboard`)**
- Sidebar + topbar app shell
- 4 KPI cards with **sparklines** and trend badges
- Revenue **area chart** + signups **bar chart**
- Recent-transactions table with status pills
- Fully responsive (sidebar collapses on mobile)

**Zero chart dependencies** — every chart is a small, dependency-free SVG component
in [`src/components/charts.tsx`](src/components/charts.tsx).

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Icons | lucide-react |
| Charts | custom SVG (no library) |
| Hosting | Vercel |

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and click **Open dashboard**.

No environment variables, no API keys — it's a pure front-end app.

---

Part of [Ramit's freelance portfolio](https://github.com/ramitworks) — building AI apps, chatbots, agents, and modern web experiences.
