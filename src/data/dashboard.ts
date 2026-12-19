import { formatNumber as localeNumber, t } from "@/components/dhafra/i18n";

/**
 * DHAFRA EYE — regional dashboard dataset.
 *
 * One internally consistent, illustrative dataset. Every page of the government
 * dashboard reads from getDashboard(), so figures always agree with each other.
 * To connect real data later, replace the BASE figures below (or the body of
 * getDashboard) and keep the returned shape.
 */

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export type RangeKey = "3m" | "6m" | "12m";
export type OriginKey = "all" | "uae" | "gcc" | "intl";

export const RANGES: { key: RangeKey; label: string; months: number }[] = [
  { key: "3m", label: "Last 3 months", months: 3 },
  { key: "6m", label: "Last 6 months", months: 6 },
  { key: "12m", label: "Last 12 months", months: 12 },
];

export const ORIGINS: { key: OriginKey; label: string; factor: number }[] = [
  { key: "all", label: "All visitors", factor: 1 },
  { key: "uae", label: "UAE residents", factor: 0.58 },
  { key: "gcc", label: "GCC visitors", factor: 0.17 },
  { key: "intl", label: "International", factor: 0.25 },
];

export function parseRange(value: string | undefined): RangeKey {
  return RANGES.find((r) => r.key === value)?.key ?? "12m";
}

export function parseOrigin(value: string | undefined): OriginKey {
  return ORIGINS.find((o) => o.key === value)?.key ?? "all";
}

/* ---------- helpers ---------- */

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
const at = (values: readonly number[], index: number) => values[index] ?? 0;

/** Split a whole number across weights so the parts always add up to the total. */
export function distribute(total: number, weights: number[]): number[] {
  const weightSum = sum(weights);
  if (weightSum === 0) return weights.map(() => 0);
  const raw = weights.map((w) => (total * w) / weightSum);
  const parts = raw.map((r) => Math.floor(r));
  let remaining = total - sum(parts);
  const order = raw
    .map((r, index) => ({ index, fraction: r - Math.floor(r) }))
    .sort((a, b) => b.fraction - a.fraction);
  for (const { index } of order) {
    if (remaining <= 0) break;
    parts[index] = at(parts, index) + 1;
    remaining -= 1;
  }
  return parts;
}

/** Seasonal shape combined with steady growth through the year. */
function profile(season: number[], growth: number): number[] {
  return season.map((s, i) => s * (1 - growth / 2 + (growth * i) / 11));
}

/* ---------- seasonal shapes (Jan → Dec) ---------- */

const WINTER = [1.25, 1.15, 1.0, 0.8, 0.6, 0.5, 0.85, 0.55, 0.65, 0.95, 1.2, 1.5];
const FESTIVAL = [1.5, 0.9, 0.9, 0.8, 0.4, 0.35, 1.7, 0.6, 0.5, 0.8, 1.0, 1.9];
const STEADY = [1.1, 1.05, 1.0, 0.9, 0.8, 0.75, 1.0, 0.8, 0.85, 1.0, 1.1, 1.25];
const COAST = [0.9, 1.0, 1.25, 1.3, 1.0, 0.6, 0.5, 0.5, 0.8, 1.2, 1.3, 1.0];
const DESERT = [1.4, 1.25, 1.0, 0.7, 0.45, 0.35, 0.5, 0.4, 0.6, 1.0, 1.3, 1.6];
const DESERT_DATES = [1.3, 1.15, 0.95, 0.7, 0.5, 0.5, 1.6, 0.6, 0.6, 0.95, 1.2, 1.6];
const HARVEST = [0.8, 0.8, 0.85, 0.9, 1.0, 1.2, 1.5, 1.4, 1.1, 0.9, 0.85, 0.9];
const FLAT = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
const peak = (months: number[], base = 0.25) =>
  FLAT.map((_, i) => (months.includes(i) ? 3 : months.includes((i + 1) % 12) ? 1 : base));

/* ---------- headline totals (12 months, all visitors) ---------- */

export const HEADLINE = {
  registeredVisitors: 12840,
  activeVisitors: 4260,
  itineraries: 3780,
  eventsDiscovered: 8420,
  businessEnquiries: 1960,
  pointsRedeemed: 6340,
} as const;

const BASE = {
  registrations: distribute(HEADLINE.registeredVisitors, profile(WINTER, 0.55)),
  active: [0.44, 0.45, 0.46, 0.43, 0.38, 0.36, 0.52, 0.45, 0.5, 0.66, 0.82, 1].map((p) =>
    Math.round(HEADLINE.activeVisitors * p),
  ),
  itineraries: distribute(HEADLINE.itineraries, profile(WINTER, 0.7)),
  events: distribute(HEADLINE.eventsDiscovered, profile(FESTIVAL, 0.3)),
  phoneClicks: distribute(1120, profile(STEADY, 0.5)),
  whatsapp: distribute(840, profile(STEADY, 0.8)),
  businessViews: distribute(21400, profile(STEADY, 0.5)),
  destinationViews: distribute(48600, profile(WINTER, 0.45)),
  passRegistrations: distribute(5920, profile(WINTER, 0.9)),
  pointsEarned: distribute(18750, profile(STEADY, 0.9)),
  pointsRedeemed: distribute(HEADLINE.pointsRedeemed, profile(STEADY, 1.1)),
  rewardViews: distribute(7900, profile(STEADY, 0.8)),
  offerRedemptions: distribute(1340, profile(STEADY, 1.0)),
  youthViews: distribute(5640, profile(FESTIVAL, 0.6)),
  youthEngagement: distribute(3180, profile(FESTIVAL, 0.7)),
  volunteer: distribute(1460, profile(FESTIVAL, 0.5)),
  youthExperienceViews: distribute(2240, profile(WINTER, 0.6)),
  communityParticipants: distribute(412, profile(FESTIVAL, 0.3)),
};

const REPEAT_RATE = [22, 23, 25, 26, 27, 28, 31, 32, 33, 35, 37, 39];
const FESTIVAL_MONTHS = ["Jan", "Jul", "Dec"];

/* ---------- reference lists ---------- */

export type DestinationId =
  "liwa" | "empty-quarter" | "sir-bani-yas" | "mirfa" | "madinat-zayed" | "delma" | "ghayathi";

type DestinationDef = {
  id: DestinationId;
  name: string;
  arabic: string;
  summary: string;
  lon: number;
  lat: number;
  share: number;
  itineraryShare: number;
  season: number[];
  experiences: [string, number][];
};

export const DESTINATIONS: DestinationDef[] = [
  {
    id: "liwa",
    name: "Liwa",
    arabic: "ليوا",
    summary: "Oasis crescent of date farms beneath some of the tallest dunes in the region.",
    lon: 53.77,
    lat: 23.13,
    share: 0.27,
    itineraryShare: 0.3,
    season: DESERT_DATES,
    experiences: [
      ["Tal Moreeb dune", 0.31],
      ["Date farm visits", 0.24],
      ["Liwa forts trail", 0.19],
      ["Desert camping", 0.15],
      ["Sunset dune drives", 0.11],
    ],
  },
  {
    id: "empty-quarter",
    name: "Empty Quarter",
    arabic: "الربع الخالي",
    summary: "The vast Rub' al Khali sand sea — silence, stars and endless horizons.",
    lon: 54.0,
    lat: 22.62,
    share: 0.19,
    itineraryShare: 0.16,
    season: DESERT,
    experiences: [
      ["Stargazing nights", 0.3],
      ["Guided dune crossings", 0.26],
      ["Sunrise photography", 0.2],
      ["Camel treks", 0.14],
      ["Bedouin-style camps", 0.1],
    ],
  },
  {
    id: "sir-bani-yas",
    name: "Sir Bani Yas",
    arabic: "صير بني ياس",
    summary: "Island nature reserve with free-roaming wildlife and quiet shores.",
    lon: 52.6,
    lat: 24.33,
    share: 0.17,
    itineraryShare: 0.19,
    season: COAST,
    experiences: [
      ["Wildlife drives", 0.36],
      ["Kayaking in the mangroves", 0.21],
      ["Historic monastery site", 0.17],
      ["Mountain biking", 0.14],
      ["Snorkelling", 0.12],
    ],
  },
  {
    id: "mirfa",
    name: "Mirfa Coast",
    arabic: "ساحل المرفأ",
    summary: "Calm Gulf waters, wide beaches and a growing water-sports scene.",
    lon: 53.44,
    lat: 24.09,
    share: 0.12,
    itineraryShare: 0.11,
    season: COAST,
    experiences: [
      ["Beach days", 0.3],
      ["Kitesurfing", 0.24],
      ["Fishing trips", 0.2],
      ["Seafood dining", 0.16],
      ["Corniche walks", 0.1],
    ],
  },
  {
    id: "madinat-zayed",
    name: "Madinat Zayed",
    arabic: "مدينة زايد",
    summary: "The region's hub, home to heritage souqs and the great camel festivals.",
    lon: 53.7,
    lat: 23.68,
    share: 0.11,
    itineraryShare: 0.12,
    season: peak([11, 0], 0.5),
    experiences: [
      ["Camel festival grounds", 0.34],
      ["Heritage souq", 0.26],
      ["Falconry displays", 0.17],
      ["Local dining", 0.14],
      ["Craft workshops", 0.09],
    ],
  },
  {
    id: "delma",
    name: "Delma Island",
    arabic: "جزيرة دلما",
    summary: "A historic pearling island with a living fishing harbour and museum.",
    lon: 52.33,
    lat: 24.5,
    share: 0.08,
    itineraryShare: 0.07,
    season: COAST,
    experiences: [
      ["Pearling heritage museum", 0.33],
      ["Harbour & dhow visits", 0.25],
      ["Traditional sailing races", 0.19],
      ["Island farms", 0.13],
      ["Coastal walks", 0.1],
    ],
  },
  {
    id: "ghayathi",
    name: "Ghayathi Oasis",
    arabic: "واحة غياثي",
    summary: "A quiet farming town of palm groves, family farms and local markets.",
    lon: 52.8,
    lat: 23.84,
    share: 0.06,
    itineraryShare: 0.05,
    season: HARVEST,
    experiences: [
      ["Family date farms", 0.35],
      ["Local market", 0.24],
      ["Farm-to-table tastings", 0.19],
      ["Oasis walks", 0.13],
      ["Camel farms", 0.09],
    ],
  },
];

const EVENTS: {
  id: string;
  name: string;
  location: string;
  season: string;
  share: number;
  shape: number[];
}[] = [
  {
    id: "date",
    name: "Liwa Date Festival",
    location: "Liwa",
    season: "Summer",
    share: 0.24,
    shape: peak([6]),
  },
  {
    id: "dhafra",
    name: "Al Dhafra Festival",
    location: "Madinat Zayed",
    season: "Winter",
    share: 0.22,
    shape: peak([11, 0]),
  },
  {
    id: "moreeb",
    name: "Liwa International Festival",
    location: "Tal Moreeb, Liwa",
    season: "Winter",
    share: 0.18,
    shape: peak([11, 0]),
  },
  {
    id: "water",
    name: "Al Dhafra Water Festival",
    location: "Mirfa Coast",
    season: "Spring",
    share: 0.11,
    shape: peak([2, 3]),
  },
  {
    id: "delma",
    name: "Dalma Race Festival",
    location: "Delma Island",
    season: "Spring",
    share: 0.09,
    shape: peak([3, 4]),
  },
  {
    id: "book",
    name: "Al Dhafra Book Festival",
    location: "Madinat Zayed",
    season: "Winter",
    share: 0.08,
    shape: peak([10, 11]),
  },
  {
    id: "kingfish",
    name: "Grand Kingfish Championship",
    location: "Mirfa Coast",
    season: "Autumn",
    share: 0.08,
    shape: peak([9, 10]),
  },
];

const shares = <T extends string>(entries: [T, number][]) => entries;

const INTERESTS = shares([
  ["Desert & dunes", 0.31],
  ["Heritage & culture", 0.22],
  ["Festivals & events", 0.17],
  ["Coast & islands", 0.13],
  ["Wildlife & nature", 0.09],
  ["Local food & dates", 0.08],
]);

const ITINERARY_TYPES = shares([
  ["Desert adventure", 0.28],
  ["Heritage trail", 0.21],
  ["Family weekend", 0.18],
  ["Island escape", 0.14],
  ["Festival visit", 0.12],
  ["Food & farms", 0.07],
]);

const PAIRINGS = shares([
  ["Desert experience + local dining", 0.34],
  ["Desert experience + heritage site", 0.26],
  ["Coast + wildlife reserve", 0.17],
  ["Festival + heritage souq", 0.14],
  ["Date farm + family business", 0.09],
]);

const WEEKDAYS = shares([
  ["Mon", 0.09],
  ["Tue", 0.08],
  ["Wed", 0.09],
  ["Thu", 0.14],
  ["Fri", 0.22],
  ["Sat", 0.24],
  ["Sun", 0.14],
]);

const ACTIVITIES = shares([
  ["Camel mazayna contests", 0.21],
  ["Date auctions & tastings", 0.19],
  ["Moreeb dune hill climb", 0.17],
  ["Traditional souq", 0.14],
  ["Falconry & saluki shows", 0.11],
  ["Dhow sailing races", 0.1],
  ["Heritage crafts", 0.08],
]);

const BUSINESS_CATEGORIES: {
  name: string;
  profiles: number;
  viewShare: number;
  offerShare: number;
}[] = [
  { name: "Restaurants & cafés", profiles: 72, viewShare: 0.29, offerShare: 0.33 },
  { name: "Date farms", profiles: 64, viewShare: 0.26, offerShare: 0.27 },
  { name: "Local products", profiles: 51, viewShare: 0.18, offerShare: 0.17 },
  { name: "Family businesses", profiles: 56, viewShare: 0.15, offerShare: 0.11 },
  { name: "Artisans & crafts", profiles: 43, viewShare: 0.12, offerShare: 0.12 },
];

const TOP_BUSINESSES: { name: string; category: string; place: string; share: number }[] = [
  { name: "Bayt Al Nakheel Date Farm", category: "Date farms", place: "Liwa", share: 0.082 },
  {
    name: "Mirfa Harbour Grill",
    category: "Restaurants & cafés",
    place: "Mirfa Coast",
    share: 0.071,
  },
  {
    name: "Dar Al Sadu Weaving House",
    category: "Artisans & crafts",
    place: "Madinat Zayed",
    share: 0.063,
  },
  {
    name: "Oasis Honey & Dates",
    category: "Local products",
    place: "Ghayathi Oasis",
    share: 0.058,
  },
  { name: "Moreeb Camp Kitchen", category: "Restaurants & cafés", place: "Liwa", share: 0.052 },
  {
    name: "Delma Pearl Crafts",
    category: "Artisans & crafts",
    place: "Delma Island",
    share: 0.047,
  },
  {
    name: "Ghayathi Family Bakery",
    category: "Family businesses",
    place: "Ghayathi Oasis",
    share: 0.041,
  },
  {
    name: "Umm Saeed Home Kitchen",
    category: "Family businesses",
    place: "Madinat Zayed",
    share: 0.036,
  },
];

const VOLUNTEER_TYPES = shares([
  ["Festival hosting", 0.34],
  ["Heritage guiding", 0.24],
  ["Environmental clean-ups", 0.18],
  ["Youth sports days", 0.14],
  ["Visitor help desks", 0.1],
]);

const YOUTH_EXPERIENCES: { name: string; count: number; share: number }[] = [
  { name: "Guided heritage walks", count: 11, share: 0.31 },
  { name: "Dune & stargazing nights", count: 9, share: 0.26 },
  { name: "Craft workshops", count: 8, share: 0.19 },
  { name: "Coastal & kayak tours", count: 6, share: 0.15 },
  { name: "Farm tastings", count: 4, share: 0.09 },
];

const COMMUNITY_TYPES = shares([
  ["Festival hosting teams", 0.32],
  ["Heritage workshops", 0.24],
  ["Farm open days", 0.18],
  ["Coastal clean-ups", 0.14],
  ["Storytelling evenings", 0.12],
]);

const YOUTH_PROFILES: {
  name: string;
  role: string;
  place: string;
  initials: string;
  share: number;
}[] = [
  {
    name: "Maryam Al Mansoori",
    role: "Heritage storyteller",
    place: "Liwa",
    initials: "MM",
    share: 0.16,
  },
  {
    name: "Hamdan Al Mazrouei",
    role: "Young falconer & guide",
    place: "Madinat Zayed",
    initials: "HM",
    share: 0.14,
  },
  {
    name: "Shamma Al Hameli",
    role: "Marine & kayak guide",
    place: "Delma Island",
    initials: "SH",
    share: 0.12,
  },
  {
    name: "Saif Al Mehairbi",
    role: "Date-farming innovator",
    place: "Ghayathi Oasis",
    initials: "SM",
    share: 0.1,
  },
];

const REWARDS = shares([
  ["Date tasting flight", 0.22],
  ["Dune camp dinner — 15% off", 0.19],
  ["Wildlife drive upgrade", 0.17],
  ["Heritage souq craft voucher", 0.15],
  ["Kayak hour at Mirfa", 0.14],
  ["Camel farm morning visit", 0.13],
]);

export const ACTIVITY_FEED: { time: string; text: string; area: string }[] = [
  {
    time: "12 min ago",
    text: "Itinerary “Liwa dunes & date farms weekend” generated",
    area: "AI itineraries",
  },
  { time: "38 min ago", text: "Al Dhafra Festival saved by 42 visitors today", area: "Events" },
  {
    time: "1 hr ago",
    text: "WhatsApp enquiry sent to Bayt Al Nakheel Date Farm",
    area: "Local business",
  },
  {
    time: "2 hr ago",
    text: "Volunteer role “Festival host” explored 18 times",
    area: "Youth & community",
  },
  { time: "3 hr ago", text: "Date tasting flight reward redeemed in Liwa", area: "Dhafra Pass" },
  {
    time: "5 hr ago",
    text: "Sir Bani Yas wildlife drive added to 27 itineraries",
    area: "Destinations",
  },
];

/* ---------- the dashboard ---------- */

const pct = (part: number, whole: number) => (whole === 0 ? 0 : Math.round((part / whole) * 100));

function split<T extends string>(total: number, entries: [T, number][]) {
  const values = distribute(
    total,
    entries.map(([, share]) => share),
  );
  return entries.map(([name], i) => ({ name: t(name), value: at(values, i) }));
}

export function getDashboard(rangeKey: RangeKey = "12m", originKey: OriginKey = "all") {
  const months = RANGES.find((r) => r.key === rangeKey)?.months ?? 12;
  const factor = ORIGINS.find((o) => o.key === originKey)?.factor ?? 1;
  const cut = (values: number[]) => values.slice(-months).map((v) => Math.round(v * factor));
  const labels = MONTHS.slice(-months);
  const first = 12 - months;

  const s = {
    registrations: cut(BASE.registrations),
    active: cut(BASE.active),
    itineraries: cut(BASE.itineraries),
    phoneClicks: cut(BASE.phoneClicks),
    whatsapp: cut(BASE.whatsapp),
    businessViews: cut(BASE.businessViews),
    passRegistrations: cut(BASE.passRegistrations),
    pointsEarned: cut(BASE.pointsEarned),
    pointsRedeemed: cut(BASE.pointsRedeemed),
    rewardViews: cut(BASE.rewardViews),
    offerRedemptions: cut(BASE.offerRedemptions),
    youthViews: cut(BASE.youthViews),
    youthEngagement: cut(BASE.youthEngagement),
    volunteer: cut(BASE.volunteer),
    youthExperienceViews: cut(BASE.youthExperienceViews),
    communityParticipants: cut(BASE.communityParticipants),
  };

  /* month × destination and month × event grids */
  const grid = (monthly: number[], items: { share: number; shape: number[] }[]) =>
    monthly
      .map((total, m) =>
        distribute(
          total,
          items.map((item) => item.share * at(item.shape, m)),
        ),
      )
      .slice(-months)
      .map((row) => row.map((v) => Math.round(v * factor)));

  const destGrid = grid(
    BASE.destinationViews,
    DESTINATIONS.map((d) => ({ share: d.share, shape: d.season })),
  );
  const eventGrid = grid(
    BASE.events,
    EVENTS.map((e) => ({ share: e.share, shape: e.shape })),
  );
  const column = (rows: number[][], index: number) => rows.map((row) => at(row, index));

  const totals = {
    registeredVisitors: sum(s.registrations),
    activeVisitors: at(s.active, s.active.length - 1),
    itineraries: sum(s.itineraries),
    eventsDiscovered: sum(eventGrid.map(sum)),
    phoneClicks: sum(s.phoneClicks),
    whatsapp: sum(s.whatsapp),
    businessEnquiries: sum(s.phoneClicks) + sum(s.whatsapp),
    businessViews: sum(s.businessViews),
    destinationViews: sum(destGrid.map(sum)),
    passRegistrations: sum(s.passRegistrations),
    pointsEarned: sum(s.pointsEarned),
    pointsRedeemed: sum(s.pointsRedeemed),
    rewardViews: sum(s.rewardViews),
    offerRedemptions: sum(s.offerRedemptions),
    youthViews: sum(s.youthViews),
    youthEngagement: sum(s.youthEngagement),
    volunteer: sum(s.volunteer),
    youthExperienceViews: sum(s.youthExperienceViews),
    communityParticipants: sum(s.communityParticipants),
    businessProfiles: sum(BUSINESS_CATEGORIES.map((c) => c.profiles)),
    youthExperiences: sum(YOUTH_EXPERIENCES.map((e) => e.count)),
  };

  const timeline = labels.map((label, i) => {
    const newVisitors = at(s.registrations, i);
    const active = at(s.active, i);
    return {
      label,
      registrations: newVisitors,
      active,
      newVisitors,
      returning: Math.max(active - newVisitors, 0),
      itineraries: at(s.itineraries, i),
      itinerariesPer100: active === 0 ? 0 : Math.round((at(s.itineraries, i) / active) * 100),
      events: sum(eventGrid[i] ?? []),
      destinationViews: sum(destGrid[i] ?? []),
      phoneClicks: at(s.phoneClicks, i),
      whatsapp: at(s.whatsapp, i),
      enquiries: at(s.phoneClicks, i) + at(s.whatsapp, i),
      businessViews: at(s.businessViews, i),
      passRegistrations: at(s.passRegistrations, i),
      pointsEarned: at(s.pointsEarned, i),
      pointsRedeemed: at(s.pointsRedeemed, i),
      youthViews: at(s.youthViews, i),
      youthEngagement: at(s.youthEngagement, i),
      volunteer: at(s.volunteer, i),
      repeatRate: at(REPEAT_RATE, first + i),
    };
  });

  /* destinations */
  const itineraryByDest = distribute(
    totals.itineraries,
    DESTINATIONS.map((d) => d.itineraryShare),
  );
  const destinations = DESTINATIONS.map((d, index) => {
    const series = column(destGrid, index);
    const views = sum(series);
    const peakIndex = series.indexOf(Math.max(...series));
    const half = Math.floor(series.length / 2);
    const earlier = sum(series.slice(0, half));
    const later = sum(series.slice(series.length - half));
    return {
      id: d.id,
      name: t(d.name),
      arabic: d.arabic,
      summary: t(d.summary),
      lon: d.lon,
      lat: d.lat,
      views,
      share: pct(views, totals.destinationViews),
      itineraries: at(itineraryByDest, index),
      peakMonth: t(labels[peakIndex] ?? labels[0] ?? ""),
      momentum: earlier === 0 ? 0 : Math.round(((later - earlier) / earlier) * 100),
      trend: labels.map((label, i) => ({ label: t(label), views: at(series, i) })),
      experiences: split(views, d.experiences),
    };
  })
    .sort((a, b) => b.views - a.views)
    .map((d, i) => ({ ...d, rank: i + 1 }));

  /* events */
  const events = EVENTS.map((e, index) => {
    const series = column(eventGrid, index);
    const views = sum(series);
    return {
      id: e.id,
      name: t(e.name),
      location: t(e.location),
      season: t(e.season),
      views,
      saves: Math.round(views * 0.38),
      itineraryAdds: Math.round(views * 0.17),
      share: pct(views, totals.eventsDiscovered),
      series,
    };
  }).sort((a, b) => b.views - a.views);
  const eventTimeline = labels.map((label, i) => {
    const row: Record<string, string | number> = { label };
    for (const event of events) row[event.id] = at(event.series, i);
    return row;
  });

  /* visitors */
  const interests = split(totals.registeredVisitors, INTERESTS);
  const itineraryTypes = split(totals.itineraries, ITINERARY_TYPES);
  const pairings = split(totals.itineraries, PAIRINGS);
  const weekdays = split(sum(s.active), WEEKDAYS);
  const newTotal = sum(timeline.map((t) => t.newVisitors));
  const returningTotal = sum(timeline.map((t) => t.returning));

  /* business */
  const categoryViews = distribute(
    totals.businessViews,
    BUSINESS_CATEGORIES.map((c) => c.viewShare),
  );
  const categoryOffers = distribute(
    totals.offerRedemptions,
    BUSINESS_CATEGORIES.map((c) => c.offerShare),
  );
  const businessCategories = BUSINESS_CATEGORIES.map((c, i) => ({
    name: t(c.name),
    profiles: c.profiles,
    views: at(categoryViews, i),
    offers: at(categoryOffers, i),
  }));
  const topBusinesses = TOP_BUSINESSES.map((b) => {
    const views = Math.round(totals.businessViews * b.share);
    return {
      ...b,
      name: t(b.name),
      category: t(b.category),
      place: t(b.place),
      views,
      enquiries: Math.round(totals.businessEnquiries * b.share * 1.15),
    };
  });
  const festivalMonthViews = sum(
    timeline.filter((t) => FESTIVAL_MONTHS.includes(t.label)).map((t) => t.businessViews),
  );

  /* youth & community */
  const volunteerTypes = split(totals.volunteer, VOLUNTEER_TYPES);
  const experienceViews = distribute(
    totals.youthExperienceViews,
    YOUTH_EXPERIENCES.map((e) => e.share),
  );
  const youthExperiences = YOUTH_EXPERIENCES.map((e, i) => ({
    name: t(e.name),
    count: e.count,
    views: at(experienceViews, i),
  }));
  const communityTypes = split(totals.communityParticipants, COMMUNITY_TYPES);
  const youthProfiles = YOUTH_PROFILES.map((p) => ({
    ...p,
    role: t(p.role),
    place: t(p.place),
    views: Math.round(totals.youthViews * p.share),
  }));

  /* pass */
  const rewards = split(totals.rewardViews, REWARDS);
  const activities = split(totals.eventsDiscovered, ACTIVITIES);

  /* automatically generated insights — written from the figures above */
  const top = destinations[0];
  const second = destinations[1];
  const tail = destinations.slice(-2);
  const tailShare = sum(tail.map((d) => d.share));
  const heritage = interests.find((i) => i.name === t("Heritage & culture"));
  const diningPair = pairings[0];
  const topEvent = events[0];
  const offSeasonShare = 100 - pct(festivalMonthViews, totals.businessViews);
  const redemptionRate = pct(totals.pointsRedeemed, totals.pointsEarned);
  const passShare = pct(totals.passRegistrations, totals.registeredVisitors);
  const latestRepeat = timeline[timeline.length - 1]?.repeatRate ?? 0;
  const firstRepeat = timeline[0]?.repeatRate ?? 0;
  const fmt = (n: number) => localeNumber(n);

  const insights = [
    {
      theme: t("Destinations"),
      title: t("{destination} leads discovery, while quieter destinations have room to grow", {
        destination: top?.name ?? t("Liwa"),
      }),
      body: t(
        "{destination} receives {share}% of all destination views, followed by {second} at {secondShare}%. {tail} together account for {tailShare}% — a clear opportunity for increased discovery.",
        {
          destination: top?.name ?? t("Liwa"),
          share: top?.share ?? 0,
          second: second?.name ?? "",
          secondShare: second?.share ?? 0,
          tail: tail.map((d) => t(d.name)).join(` ${t("and")} `),
          tailShare,
        },
      ),
      metric: `${top?.share ?? 0}%`,
      metricLabel: t("of destination views go to {destination}", {
        destination: top?.name ?? t("Liwa"),
      }),
    },
    {
      theme: t("Visitor interests"),
      title: t("Heritage experiences attract culturally curious visitors"),
      body: t(
        "{share}% of registered visitors ({visitors}) list heritage and culture as a main interest — the second strongest theme after desert and dunes.",
        {
          share: pct(heritage?.value ?? 0, totals.registeredVisitors),
          visitors: fmt(heritage?.value ?? 0),
        },
      ),
      metric: fmt(heritage?.value ?? 0),
      metricLabel: t("visitors interested in heritage & culture"),
    },
    {
      theme: t("Itineraries"),
      title: t("Visitors frequently combine desert experiences with local dining"),
      body: t(
        "{pairings} of {itineraries} AI itineraries ({share}%) pair a desert experience with a local restaurant or farm kitchen, making it the most common combination.",
        {
          pairings: fmt(diningPair?.value ?? 0),
          itineraries: fmt(totals.itineraries),
          share: pct(diningPair?.value ?? 0, totals.itineraries),
        },
      ),
      metric: `${pct(diningPair?.value ?? 0, totals.itineraries)}%`,
      metricLabel: t("of itineraries pair desert with dining"),
    },
    {
      theme: t("Local business"),
      title: t("Business discovery extends engagement beyond festivals"),
      body: t(
        "{share}% of business profile views in this period happened outside the main festival months, and {enquiries} enquiries reached local businesses by phone and WhatsApp.",
        { share: offSeasonShare, enquiries: fmt(totals.businessEnquiries) },
      ),
      metric: `${offSeasonShare}%`,
      metricLabel: t("of business views fall outside festival months"),
    },
    {
      theme: t("Events"),
      title: t("{event} is the most discovered event", { event: topEvent?.name ?? t("Festivals") }),
      body: t(
        "{event} drew {discoveries} discoveries ({share}% of all event interest), with {saves} visitors saving it for later.",
        {
          event: topEvent?.name ?? "",
          discoveries: fmt(topEvent?.views ?? 0),
          share: topEvent?.share ?? 0,
          saves: fmt(topEvent?.saves ?? 0),
        },
      ),
      metric: fmt(topEvent?.views ?? 0),
      metricLabel: t("discoveries of {event}", { event: topEvent?.name ?? t("the leading event") }),
    },
    {
      theme: t("Youth & community"),
      title: t("Young local talent is a visible part of the visitor journey"),
      body: t(
        "Youth Committee profiles were viewed {views} times and {volunteer} volunteer opportunities were explored. {experiences} youth-led experiences drew {experienceViews} views.",
        {
          views: fmt(totals.youthViews),
          volunteer: fmt(totals.volunteer),
          experiences: totals.youthExperiences,
          experienceViews: fmt(totals.youthExperienceViews),
        },
      ),
      metric: fmt(totals.youthViews),
      metricLabel: t("Youth Committee profile views"),
    },
    {
      theme: t("Dhafra Pass"),
      title: t("Pass holders return more often as the year progresses"),
      body: t(
        "{passShare}% of registered visitors hold a Dhafra Pass. {redemptionRate}% of points earned have been redeemed, and repeat engagement rose from {firstRepeat}% to {latestRepeat}% over the period.",
        { passShare, redemptionRate, firstRepeat, latestRepeat },
      ),
      metric: `${latestRepeat}%`,
      metricLabel: t("of pass holders made a repeat visit"),
    },
  ];

  const opportunities = [
    {
      title: t("Feature {destinations} in AI itineraries", {
        destinations: tail.map((d) => d.name).join(` ${t("and")} `),
      }),
      body: t(
        "Together they hold {share}% of destination views. Pairing them with nearby stops in suggested itineraries could spread discovery more evenly across the region.",
        { share: tailShare },
      ),
      area: t("Tourism development"),
    },
    {
      title: t("Build heritage trails around festival dates"),
      body: t(
        "With {share}% of visitors interested in heritage, linking souqs, forts and craft workshops to festival visits can lengthen stays.",
        { share: pct(heritage?.value ?? 0, totals.registeredVisitors) },
      ),
      area: t("Tourism development"),
    },
    {
      title: t("Promote desert-and-dining packages with local kitchens"),
      body: t(
        "Desert plus dining is already the leading itinerary pairing ({share}%). Family kitchens and farm restaurants are well placed to benefit.",
        { share: pct(diningPair?.value ?? 0, totals.itineraries) },
      ),
      area: t("Local business"),
    },
    {
      title: t("Give youth-led experiences more prominence"),
      body: t(
        "{count} youth-led experiences drew {views} views. Highlighting them on destination pages supports young local talent directly.",
        { count: totals.youthExperiences, views: fmt(totals.youthExperienceViews) },
      ),
      area: t("Community engagement"),
    },
    {
      title: t("Widen Dhafra Pass offers outside festival months"),
      body: t(
        "Only {share}% of earned points have been redeemed. More everyday offers from date farms and artisans could turn points into visits year-round.",
        { share: redemptionRate },
      ),
      area: t("Community engagement"),
    },
  ];

  return {
    rangeLabel: t(RANGES.find((r) => r.key === rangeKey)?.label ?? "Last 12 months"),
    originLabel: t(ORIGINS.find((o) => o.key === originKey)?.label ?? "All visitors"),
    labels,
    totals,
    timeline,
    destinations,
    events,
    eventTimeline,
    activities,
    interests,
    itineraryTypes,
    pairings,
    weekdays,
    newTotal,
    returningTotal,
    businessCategories,
    topBusinesses,
    volunteerTypes,
    youthExperiences,
    communityTypes,
    youthProfiles,
    rewards,
    redemptionRate,
    passShare,
    insights,
    opportunities,
  };
}

export type Dashboard = ReturnType<typeof getDashboard>;
export type DestinationInsight = Dashboard["destinations"][number];
