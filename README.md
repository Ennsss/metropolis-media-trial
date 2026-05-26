# Metropolis Media — Vibecoder Trial

Two deliverables for the 48-hour trial.

```
.
├── task1/   Nano Banana Pro thumbnail prompt + reference analysis
└── dashboard/   Next.js 16 portfolio analytics dashboard
```

## Task 1 — Prompt engineering

Open [`task1/PROMPT.md`](./task1/PROMPT.md).

- §1 — style decode of the Forbidden Roots reference channel
- §2 — reusable parameterized prompt template
- §3 — six ready-to-paste prompts (3 from the brief, 3 invented)

The 10 reference thumbnails I analyzed are in `task1/reference-thumbnails/`. Generated outputs go in `task1/generated/`.

## Task 2 — Combined analytics dashboard

```bash
cd dashboard
npm install
npm run dev    # http://localhost:3000
```

Live URL: _(set after Vercel deploy)_

Walks through:
- Combined portfolio totals (views, watch time, subs gained, avg view duration) with period-over-period deltas
- Per-channel comparison table
- Daily-views time-series, all 3 channels overlaid
- **Velocity Index** insight — last-7-day daily views vs trailing-30-day baseline, with a "next action" recommendation per channel

Stack: Next.js 16 (App Router) · React 19 · Tailwind v4 · Recharts · TypeScript. Data is mocked (90 days, deterministic) in `dashboard/src/lib/mockData.ts` — swap `getPortfolioSeries()` for a real YouTube Data API client to go live.

The dashboard is the deployable artifact. `task1/` is documentation + assets and does not ship.
