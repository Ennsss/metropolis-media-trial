import { type ChannelVelocity } from "@/lib/analytics";
import { TrendingUp, TrendingDown, Minus, Sparkles } from "lucide-react";

const STATUS_META = {
  accelerating: {
    label: "Accelerating",
    Icon: TrendingUp,
    color: "text-positive",
    dot: "bg-[color:var(--positive)]",
  },
  steady: {
    label: "Steady",
    Icon: Minus,
    color: "text-muted",
    dot: "bg-[color:var(--muted)]",
  },
  decelerating: {
    label: "Decelerating",
    Icon: TrendingDown,
    color: "text-negative",
    dot: "bg-[color:var(--negative)]",
  },
} as const;

export default function InsightPanel({
  velocities,
}: {
  velocities: ChannelVelocity[];
}) {
  return (
    <section
      aria-label="Velocity Index insight"
      className="rounded-xl border border-default bg-card p-5"
    >
      <div className="flex items-start justify-between mb-1 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-muted-2" />
            <h2 className="text-sm font-medium text-muted uppercase tracking-wider">
              Velocity Index
            </h2>
          </div>
          <p className="text-xs text-muted-2 mt-1 max-w-xl">
            Last 7-day daily views compared to the trailing 30-day baseline. A
            value above 1.00 means a channel is pulling ahead of its own
            recent average.
          </p>
        </div>
      </div>

      <ul className="mt-4 flex flex-col divide-y divide-[color:var(--border-subtle)]">
        {velocities.map((v) => {
          const meta = STATUS_META[v.status];
          const indexLabel = v.velocityIndex.toFixed(2);
          return (
            <li
              key={v.channelId}
              className="py-4 first:pt-2 last:pb-1 flex flex-col md:flex-row md:items-center gap-3 md:gap-5"
            >
              <div className="flex items-center gap-3 md:w-64 shrink-0">
                <span
                  aria-hidden
                  className="w-2 h-8 rounded-full"
                  style={{ backgroundColor: v.brandColor }}
                />
                <div className="flex flex-col">
                  <span className="font-medium">{v.channelName}</span>
                  <span className={`text-xs ${meta.color} flex items-center gap-1`}>
                    <meta.Icon size={12} />
                    {meta.label}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 md:w-32 shrink-0">
                <span className="text-2xl font-semibold tabular tracking-tight">
                  {indexLabel}
                </span>
                <span className="text-xs text-muted-2">vs 1.00 base</span>
              </div>

              <div className="flex-1 text-sm text-muted">
                <p className="text-foreground">{v.headline}</p>
                <p className="mt-1 text-muted-2">
                  <span className="text-muted">Next:</span> {v.recommendation}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
