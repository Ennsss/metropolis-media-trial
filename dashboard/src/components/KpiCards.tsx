import {
  formatNumber,
  formatHours,
  formatDuration,
  formatPct,
  type PortfolioTotals,
  type RangeDays,
} from "@/lib/analytics";
import { ArrowDownRight, ArrowUpRight, Eye, Clock, UserPlus, Timer } from "lucide-react";

type CardProps = {
  label: string;
  value: string;
  delta?: number;
  Icon: React.ComponentType<{ className?: string; size?: number }>;
};

function Delta({ delta }: { delta: number }) {
  const positive = delta >= 0;
  const Icon = positive ? ArrowUpRight : ArrowDownRight;
  const color = positive ? "text-positive" : "text-negative";
  return (
    <span
      className={`inline-flex items-center gap-1 text-sm font-medium tabular ${color}`}
    >
      <Icon size={14} />
      {formatPct(delta)}
    </span>
  );
}

function Card({ label, value, delta, Icon }: CardProps) {
  return (
    <div className="rounded-xl border border-default bg-card p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted">{label}</span>
        <Icon className="text-muted-2" size={16} />
      </div>
      <div className="flex items-end justify-between gap-3">
        <span className="text-3xl font-semibold tabular tracking-tight">
          {value}
        </span>
        {delta !== undefined && <Delta delta={delta} />}
      </div>
    </div>
  );
}

export default function KpiCards({
  totals,
  range,
}: {
  totals: PortfolioTotals;
  range: RangeDays;
}) {
  return (
    <section aria-label={`Combined portfolio totals — last ${range} days`}>
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="text-sm font-medium text-muted uppercase tracking-wider">
          Portfolio totals · last {range} days
        </h2>
        <span className="text-xs text-muted-2">
          vs prior {range} days
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Card
          label="Views"
          value={formatNumber(totals.views)}
          delta={totals.viewsDelta}
          Icon={Eye}
        />
        <Card
          label="Watch time"
          value={formatHours(totals.watchTimeMinutes)}
          delta={totals.watchTimeDelta}
          Icon={Clock}
        />
        <Card
          label="Subscribers gained"
          value={formatNumber(totals.subscribersGained)}
          delta={totals.subscribersGainedDelta}
          Icon={UserPlus}
        />
        <Card
          label="Avg view duration"
          value={formatDuration(totals.avgViewDurationSec)}
          Icon={Timer}
        />
      </div>
    </section>
  );
}
