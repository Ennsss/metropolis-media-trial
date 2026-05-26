import { CHANNELS, type ChannelId } from "./channels";

export type DailyMetric = {
  date: string;
  views: number;
  watchTimeMinutes: number;
  subscribersGained: number;
};

export type ChannelSeries = {
  channelId: ChannelId;
  daily: DailyMetric[];
};

const DAYS = 90;

function mulberry32(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type ChannelShape = {
  baseViews: number;
  growthPerDay: number;
  viewsPerSubGained: number;
  watchTimeMinutesPerView: number;
  weeklyAmplitude: number;
  viralDay?: { day: number; multiplier: number };
  recentBoostFromDay?: number;
  recentBoostFactor?: number;
  recentDeclineFromDay?: number;
  recentDeclineFactor?: number;
  noise: number;
  seed: number;
};

const SHAPES: Record<ChannelId, ChannelShape> = {
  "buried-roots": {
    baseViews: 8200,
    growthPerDay: 18,
    viewsPerSubGained: 240,
    watchTimeMinutesPerView: 4.4,
    weeklyAmplitude: 0.18,
    viralDay: { day: 38, multiplier: 3.6 },
    recentBoostFromDay: 78,
    recentBoostFactor: 1.22,
    noise: 0.14,
    seed: 11,
  },
  "forgotten-soil": {
    baseViews: 21_500,
    growthPerDay: 110,
    viewsPerSubGained: 180,
    watchTimeMinutesPerView: 5.1,
    weeklyAmplitude: 0.22,
    viralDay: { day: 62, multiplier: 4.4 },
    noise: 0.12,
    seed: 22,
  },
  "lost-hands": {
    baseViews: 5400,
    growthPerDay: 14,
    viewsPerSubGained: 310,
    watchTimeMinutesPerView: 3.8,
    weeklyAmplitude: 0.16,
    recentDeclineFromDay: 70,
    recentDeclineFactor: 0.76,
    noise: 0.18,
    seed: 33,
  },
};

function generateChannelSeries(
  channelId: ChannelId,
  endDate: Date
): ChannelSeries {
  const shape = SHAPES[channelId];
  const rand = mulberry32(shape.seed);
  const daily: DailyMetric[] = [];

  for (let i = 0; i < DAYS; i++) {
    const dayIndex = i;
    const date = new Date(endDate);
    date.setDate(date.getDate() - (DAYS - 1 - i));
    const iso = date.toISOString().slice(0, 10);

    const dow = date.getDay();
    const weekly =
      1 + shape.weeklyAmplitude * Math.sin((dow / 7) * Math.PI * 2 - 0.6);

    const trend = 1 + (shape.growthPerDay * dayIndex) / shape.baseViews;

    let modifier = 1;
    if (shape.viralDay && dayIndex >= shape.viralDay.day) {
      const distance = dayIndex - shape.viralDay.day;
      const decay = Math.exp(-distance / 6);
      modifier *= 1 + (shape.viralDay.multiplier - 1) * decay;
    }
    if (shape.recentBoostFromDay && dayIndex >= shape.recentBoostFromDay) {
      modifier *= shape.recentBoostFactor ?? 1;
    }
    if (shape.recentDeclineFromDay && dayIndex >= shape.recentDeclineFromDay) {
      modifier *= shape.recentDeclineFactor ?? 1;
    }

    const noise = 1 + (rand() - 0.5) * 2 * shape.noise;
    const views = Math.max(
      0,
      Math.round(shape.baseViews * weekly * trend * modifier * noise)
    );
    const watchTimeMinutes = Math.round(views * shape.watchTimeMinutesPerView);
    const subscribersGained = Math.max(
      0,
      Math.round(views / shape.viewsPerSubGained)
    );

    daily.push({ date: iso, views, watchTimeMinutes, subscribersGained });
  }

  return { channelId, daily };
}

export function getPortfolioSeries(referenceDate?: Date): ChannelSeries[] {
  const end = referenceDate ?? new Date("2026-05-26T00:00:00Z");
  return CHANNELS.map((c) => generateChannelSeries(c.id, end));
}
