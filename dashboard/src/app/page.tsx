import { getPortfolioSeries } from "@/lib/mockData";
import {
  buildTimeSeries,
  computeChannelTotals,
  computePortfolioTotals,
  computeVelocityIndex,
  type RangeDays,
} from "@/lib/analytics";
import RangeSelector from "@/components/RangeSelector";
import KpiCards from "@/components/KpiCards";
import ChannelComparison from "@/components/ChannelComparison";
import TimeSeriesChart from "@/components/TimeSeriesChart";
import InsightPanel from "@/components/InsightPanel";

type SearchParams = Promise<{ range?: string }>;

const parseRange = (value: string | undefined): RangeDays => {
  if (value === "7") return 7;
  if (value === "90") return 90;
  return 28;
};

export default async function Page({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const range = parseRange(params.range);

  const series = getPortfolioSeries();
  const perChannel = series.map((s) => computeChannelTotals(s, range));
  const portfolio = computePortfolioTotals(perChannel, series, range);
  const chartData = buildTimeSeries(series, range);
  const velocities = computeVelocityIndex(series);

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12 flex flex-col gap-8">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-xs text-muted-2 uppercase tracking-widest">
            Metropolis Media
          </p>
          <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight mt-1">
            Portfolio Dashboard
          </h1>
          <p className="text-sm text-muted mt-1">
            Combined analytics across {series.length} channels.
          </p>
        </div>
        <RangeSelector active={range} />
      </header>

      <KpiCards totals={portfolio} range={range} />

      <TimeSeriesChart data={chartData} range={range} />

      <ChannelComparison perChannel={perChannel} range={range} />

      <InsightPanel velocities={velocities} />

      <footer className="text-xs text-muted-2 pt-4 border-t border-subtle">
        Trial build · mock data seeded to 2026-05-26 · swap{" "}
        <code className="font-mono text-muted">getPortfolioSeries()</code> for a
        real YouTube Data API client to go live.
      </footer>
    </main>
  );
}
