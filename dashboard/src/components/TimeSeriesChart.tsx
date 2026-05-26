"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { formatDate, formatNumber, type TimeSeriesPoint } from "@/lib/analytics";
import { CHANNELS } from "@/lib/channels";

export default function TimeSeriesChart({
  data,
  range,
}: {
  data: TimeSeriesPoint[];
  range: 7 | 28 | 90;
}) {
  const tickInterval = range === 7 ? 0 : range === 28 ? 3 : 9;

  return (
    <section
      aria-label="Daily views — all channels overlaid"
      className="rounded-xl border border-default bg-card p-5"
    >
      <div className="flex items-baseline justify-between mb-4">
        <div>
          <h2 className="text-sm font-medium text-muted uppercase tracking-wider">
            Daily views · all channels
          </h2>
          <p className="text-xs text-muted-2 mt-0.5">
            Last {range} days · overlaid
          </p>
        </div>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 8, right: 12, bottom: 0, left: 0 }}
          >
            <CartesianGrid stroke="#1f1f23" strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickFormatter={formatDate}
              interval={tickInterval}
              tick={{ fill: "#71717a", fontSize: 11 }}
              tickLine={false}
              axisLine={{ stroke: "#27272a" }}
            />
            <YAxis
              tickFormatter={(n: number) => formatNumber(n)}
              tick={{ fill: "#71717a", fontSize: 11 }}
              tickLine={false}
              axisLine={{ stroke: "#27272a" }}
              width={48}
            />
            <Tooltip
              contentStyle={{
                background: "#16161a",
                border: "1px solid #27272a",
                borderRadius: 8,
                fontSize: 12,
              }}
              labelStyle={{ color: "#a1a1aa" }}
              itemStyle={{ color: "#fafafa" }}
              labelFormatter={(label) => formatDate(String(label))}
              formatter={(value) => [formatNumber(Number(value)), ""] as [string, string]}
            />
            <Legend
              wrapperStyle={{ fontSize: 12, color: "#a1a1aa", paddingTop: 8 }}
              iconType="plainline"
            />
            {CHANNELS.map((c) => (
              <Line
                key={c.id}
                type="monotone"
                dataKey={c.name}
                stroke={c.brandColor}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
