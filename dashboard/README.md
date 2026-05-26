# Dashboard

Next.js 16 portfolio analytics dashboard for the Metropolis Media trial.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Architecture

```
src/
├── app/
│   ├── layout.tsx          Root layout, dark theme
│   ├── page.tsx            Server component, orchestrates everything
│   └── globals.css         Tailwind v4 + design tokens
├── components/
│   ├── RangeSelector.tsx   Client — URL-driven 7d/28d/90d toggle
│   ├── KpiCards.tsx        Combined portfolio totals + deltas
│   ├── ChannelComparison.tsx   Per-channel comparison row
│   ├── TimeSeriesChart.tsx Client — Recharts overlay
│   └── InsightPanel.tsx    Velocity Index recommendations
└── lib/
    ├── channels.ts         Channel registry + brand colors
    ├── mockData.ts         Deterministic 90-day daily metrics
    └── analytics.ts        Totals, deltas, velocity, formatters
```

State lives in the URL (`?range=7|28|90`) so views are linkable. Everything except the chart is a server component.

## Swapping in real data

Replace `getPortfolioSeries()` in `src/lib/mockData.ts` with a YouTube Data API v3 client that returns the same `ChannelSeries[]` shape. Nothing downstream needs to change.

## Velocity Index — what it is

For each channel:

```
velocityIndex = (last 7 days daily-avg views) / (trailing 30 days daily-avg views)
```

- `>= 1.15` → **accelerating** — push a follow-up upload, reshare on Shorts
- `0.90 – 1.15` → **steady** — hold cadence, A/B test a new thumbnail
- `<= 0.90` → **decelerating** — audit thumbnail CTR, consider re-thumbnailing

It's a momentum signal, not absolute scale — a 0.67 on a large channel still means it's slipping vs its own baseline, which is the actionable insight.
