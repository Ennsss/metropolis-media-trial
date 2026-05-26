import {
  formatNumber,
  formatHours,
  formatDuration,
  formatPct,
  type ChannelTotals,
  type RangeDays,
} from "@/lib/analytics";
import { channelById } from "@/lib/channels";

function DeltaInline({ delta }: { delta: number }) {
  const positive = delta >= 0;
  return (
    <span
      className={
        "tabular text-xs font-medium " +
        (positive ? "text-positive" : "text-negative")
      }
    >
      {formatPct(delta)}
    </span>
  );
}

export default function ChannelComparison({
  perChannel,
  range,
}: {
  perChannel: ChannelTotals[];
  range: RangeDays;
}) {
  return (
    <section aria-label="Per-channel comparison">
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="text-sm font-medium text-muted uppercase tracking-wider">
          Per-channel · last {range} days
        </h2>
      </div>

      <div className="rounded-xl border border-default bg-card overflow-hidden">
        <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 text-xs text-muted-2 uppercase tracking-wider border-b border-subtle">
          <div className="col-span-4">Channel</div>
          <div className="col-span-2 text-right">Views</div>
          <div className="col-span-2 text-right">Watch time</div>
          <div className="col-span-2 text-right">Subs gained</div>
          <div className="col-span-2 text-right">Avg duration</div>
        </div>

        <ul>
          {perChannel.map((ct) => {
            const c = channelById(ct.channelId);
            return (
              <li
                key={ct.channelId}
                className="grid grid-cols-2 md:grid-cols-12 gap-y-2 gap-x-4 px-5 py-4 border-b border-subtle last:border-b-0"
              >
                <div className="col-span-2 md:col-span-4 flex items-center gap-3">
                  <span
                    aria-hidden
                    className="w-2.5 h-10 rounded-full"
                    style={{ backgroundColor: c.brandColor }}
                  />
                  <div className="flex flex-col">
                    <span className="font-medium">{c.name}</span>
                    <span className="text-xs text-muted-2">
                      {c.niche} · {formatNumber(c.totalSubscribers)} subs
                    </span>
                  </div>
                </div>

                <Cell
                  label="Views"
                  value={formatNumber(ct.views)}
                  delta={ct.viewsDelta}
                />
                <Cell
                  label="Watch time"
                  value={formatHours(ct.watchTimeMinutes)}
                  delta={ct.watchTimeDelta}
                />
                <Cell
                  label="Subs gained"
                  value={formatNumber(ct.subscribersGained)}
                  delta={ct.subscribersGainedDelta}
                />
                <Cell
                  label="Avg duration"
                  value={formatDuration(ct.avgViewDurationSec)}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Cell({
  label,
  value,
  delta,
}: {
  label: string;
  value: string;
  delta?: number;
}) {
  return (
    <div className="md:col-span-2 flex flex-col md:items-end">
      <span className="md:hidden text-[10px] text-muted-2 uppercase tracking-wider">
        {label}
      </span>
      <span className="tabular text-base">{value}</span>
      {delta !== undefined && <DeltaInline delta={delta} />}
    </div>
  );
}
