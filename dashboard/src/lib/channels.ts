export type ChannelId = "buried-roots" | "forgotten-soil" | "lost-hands";

export type Channel = {
  id: ChannelId;
  name: string;
  niche: string;
  handle: string;
  totalSubscribers: number;
  brandColor: string;
  brandColorSoft: string;
};

export const CHANNELS: Channel[] = [
  {
    id: "buried-roots",
    name: "Buried Roots Workshop",
    niche: "Woodworking",
    handle: "@BuriedRootsWorkshop",
    totalSubscribers: 47_300,
    brandColor: "#f97316",
    brandColorSoft: "rgba(249,115,22,0.18)",
  },
  {
    id: "forgotten-soil",
    name: "Forgotten Soil Co",
    niche: "Gardening",
    handle: "@ForgottenSoilCo",
    totalSubscribers: 124_900,
    brandColor: "#22c55e",
    brandColorSoft: "rgba(34,197,94,0.18)",
  },
  {
    id: "lost-hands",
    name: "Lost Hands Living",
    niche: "Homestead",
    handle: "@LostHandsLiving",
    totalSubscribers: 28_400,
    brandColor: "#38bdf8",
    brandColorSoft: "rgba(56,189,248,0.18)",
  },
];

export const channelById = (id: ChannelId): Channel => {
  const c = CHANNELS.find((c) => c.id === id);
  if (!c) throw new Error(`Unknown channel: ${id}`);
  return c;
};
