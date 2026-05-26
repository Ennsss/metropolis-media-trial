import { CHANNELS, channelById, type ChannelId } from "./channels";
import type { ChannelSeries, DailyMetric } from "./mockData";

export type RangeDays = 7 | 28 | 90;

export type ChannelTotals = {
  channelId: ChannelId;
  views: number;
  watchTimeMinutes: number;
  subscribersGained: number;
  avgViewDurationSec: number;
  viewsDelta: number;
  watchTimeDelta: number;
  subscribersGainedDelta: number;
};

export type PortfolioTotals = {
  views: number;
  watchTimeMinutes: number;
  subscribersGained: number;
  avgViewDurationSec: number;
  viewsDelta: number;
  watchTimeDelta: number;
  subscribersGainedDelta: number;
};

const sum = (rows: DailyMetric[], key: keyof DailyMetric) =>
  rows.reduce((acc, r) => acc + (r[key] as number), 0);

const sliceRange = (daily: DailyMetric[], days: RangeDays) =>
  daily.slice(-days);

const slicePrior = (daily: DailyMetric[], days: RangeDays) =>
  daily.slice(-(days * 2), -days);

export function computeChannelTotals(
  series: ChannelSeries,
  range: RangeDays
): ChannelTotals {
  const current = sliceRange(series.daily, range);
  const prior = slicePrior(series.daily, range);

  const views = sum(current, "views");
  const watchTimeMinutes = sum(current, "watchTimeMinutes");
  const subscribersGained = sum(current, "subscribersGained");
  const avgViewDurationSec = views > 0 ? (watchTimeMinutes * 60) / views : 0;

  const priorViews = sum(prior, "views");
  const priorWatch = sum(prior, "watchTimeMinutes");
  const priorSubs = sum(prior, "subscribersGained");

  return {
    channelId: series.channelId,
    views,
    watchTimeMinutes,
    subscribersGained,
    avgViewDurationSec,
    viewsDelta: deltaPct(views, priorViews),
    watchTimeDelta: deltaPct(watchTimeMinutes, priorWatch),
    subscribersGainedDelta: deltaPct(subscribersGained, priorSubs),
  };
}

export function computePortfolioTotals(
  perChannel: ChannelTotals[],
  allSeries: ChannelSeries[],
  range: RangeDays
): PortfolioTotals {
  const views = perChannel.reduce((a, c) => a + c.views, 0);
  const watchTimeMinutes = perChannel.reduce(
    (a, c) => a + c.watchTimeMinutes,
    0
  );
  const subscribersGained = perChannel.reduce(
    (a, c) => a + c.subscribersGained,
    0
  );
  const avgViewDurationSec =
    views > 0 ? (watchTimeMinutes * 60) / views : 0;

  const priorViews = allSeries
    .flatMap((s) => slicePrior(s.daily, range))
    .reduce((a, r) => a + r.views, 0);
  const priorWatch = allSeries
    .flatMap((s) => slicePrior(s.daily, range))
    .reduce((a, r) => a + r.watchTimeMinutes, 0);
  const priorSubs = allSeries
    .flatMap((s) => slicePrior(s.daily, range))
    .reduce((a, r) => a + r.subscribersGained, 0);

  return {
    views,
    watchTimeMinutes,
    subscribersGained,
    avgViewDurationSec,
    viewsDelta: deltaPct(views, priorViews),
    watchTimeDelta: deltaPct(watchTimeMinutes, priorWatch),
    subscribersGainedDelta: deltaPct(subscribersGained, priorSubs),
  };
}

function deltaPct(current: number, prior: number) {
  if (prior === 0) return current === 0 ? 0 : 1;
  return (current - prior) / prior;
}

export type TimeSeriesPoint = {
  date: string;
  [k: string]: number | string;
};

export function buildTimeSeries(
  allSeries: ChannelSeries[],
  range: RangeDays
): TimeSeriesPoint[] {
  const len = range;
  const dates = allSeries[0].daily.slice(-len).map((d) => d.date);
  return dates.map((date, i) => {
    const point: TimeSeriesPoint = { date };
    for (const s of allSeries) {
      const c = channelById(s.channelId);
      point[c.name] = s.daily.slice(-len)[i].views;
    }
    return point;
  });
}

export type ChannelVelocity = {
  channelId: ChannelId;
  channelName: string;
  brandColor: string;
  recent7Ratio: number;
  trailing30Ratio: number;
  velocityIndex: number;
  status: "accelerating" | "steady" | "decelerating";
  headline: string;
  recommendation: string;
};

export function computeVelocityIndex(
  allSeries: ChannelSeries[]
): ChannelVelocity[] {
  return allSeries.map((s) => {
    const c = channelById(s.channelId);
    const last7 = s.daily.slice(-7);
    const trailing30 = s.daily.slice(-37, -7);

    const recentViews = sum(last7, "views");
    const recentSubs = sum(last7, "subscribersGained");
    const trailingViews = sum(trailing30, "views");
    const trailingSubs = sum(trailing30, "subscribersGained");

    const recentRatio = recentSubs > 0 ? recentViews / recentSubs : 0;
    const trailingRatio = trailingSubs > 0 ? trailingViews / trailingSubs : 0;

    const recent7Daily = recentViews / 7;
    const trailing30Daily = trailingViews / 30;
    const velocityIndex =
      trailing30Daily > 0 ? recent7Daily / trailing30Daily : 1;

    let status: ChannelVelocity["status"] = "steady";
    if (velocityIndex >= 1.15) status = "accelerating";
    else if (velocityIndex <= 0.9) status = "decelerating";

    const pct = Math.round((velocityIndex - 1) * 100);
    const headline =
      status === "accelerating"
        ? `Pulling ${pct}% above its 30-day baseline.`
        : status === "decelerating"
        ? `Running ${Math.abs(pct)}% below its 30-day baseline.`
        : `Tracking with its 30-day baseline.`;

    const recommendation =
      status === "accelerating"
        ? `Push a follow-up upload while the algorithm is hot. Reshare the top video of the last 7 days on Shorts.`
        : status === "decelerating"
        ? `Audit thumbnail CTR on the last 3 uploads. Consider re-thumbnailing the most recent video.`
        : `Hold the publishing cadence. Run a thumbnail A/B on the next upload to test a new visual hook.`;

    return {
      channelId: s.channelId,
      channelName: c.name,
      brandColor: c.brandColor,
      recent7Ratio: recentRatio,
      trailing30Ratio: trailingRatio,
      velocityIndex,
      status,
      headline,
      recommendation,
    };
  });
}

export const formatNumber = (n: number) => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toLocaleString();
};

export const formatHours = (minutes: number) => {
  const hours = minutes / 60;
  if (hours >= 1000) return `${(hours / 1000).toFixed(1)}K hr`;
  return `${Math.round(hours).toLocaleString()} hr`;
};

export const formatDuration = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
};

export const formatPct = (n: number) => {
  const sign = n > 0 ? "+" : "";
  return `${sign}${(n * 100).toFixed(1)}%`;
};

export const formatDate = (iso: string) => {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
};

export const allChannels = () => CHANNELS;
