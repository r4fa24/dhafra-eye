/** Illustrative analytics for the prototype dashboard. Deterministic so the same period always shows the same sample. Never real statistics. */
export const SAMPLE_ACTIVE_USERS_7D = 1248;
export const SAMPLE_REGISTERED_USERS = 9412;
export const destinationShares: Record<string, number> = { liwa: 0.31, 'sir-bani-yas': 0.18, mirfa: 0.14, 'madinat-zayed': 0.13, ruwais: 0.1, delma: 0.08, ghayathi: 0.06 };

const seeded = (seed: number) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const hash = (text: string) => [...text].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 2147483647, 7);
export const daysBetween = (from: string, to: string) => Math.max(1, Math.round((Date.parse(`${to}T12:00:00Z`) - Date.parse(`${from}T12:00:00Z`)) / 86400000) + 1);

/** Active users scale sub-linearly with period length, anchored at 1,248 for 7 days. */
export const sampleActiveUsers = (days: number) => Math.round(SAMPLE_ACTIVE_USERS_7D * Math.pow(days / 7, 0.85));

export function buildSampleAnalytics(from: string, to: string, catalog: { destinations: { id: string; name: string }[]; attractions: Record<string, { id: string; name: string }[]>; businesses: { id: string; name: string; category: string }[]; events: { id: string; name: string }[] }) {
  const days = daysBetween(from, to);
  const random = seeded(hash(`${from}|${to}`));
  const active = sampleActiveUsers(days);
  const previous = Math.round(active * (0.86 + random() * 0.2));
  const series: { day: string; users: number }[] = [];
  const points = Math.min(days, 60);
  const step = days / points;
  for (let index = 0; index < points; index += 1) {
    const date = new Date(Date.parse(`${from}T12:00:00Z`) + Math.floor(index * step) * 86400000);
    const weekday = date.getUTCDay();
    const weekend = weekday === 5 || weekday === 6 ? 1.28 : 1;
    series.push({ day: date.toISOString().slice(0, 10), users: Math.round((active / points) * 1.6 * weekend * (0.85 + random() * 0.3)) });
  }
  const destinationInterest = catalog.destinations.map((item) => {
    const share = destinationShares[item.id] ?? 0.04;
    const views = Math.round(active * 2.4 * share * (0.92 + random() * 0.16));
    const change = Math.round((random() - 0.35) * 30);
    const top = [...(catalog.attractions[item.id] ?? [])].map((attraction) => ({ id: attraction.id, name: attraction.name, views: Math.round(views * (0.15 + random() * 0.35)) })).sort((a, b) => b.views - a.views).slice(0, 3);
    return { id: item.id, name: item.name, views, change, top };
  }).sort((a, b) => b.views - a.views);
  const businessViews = catalog.businesses.map((item) => ({ id: item.id, name: item.name, category: item.category, views: Math.round(active * (0.05 + random() * 0.18)) })).sort((a, b) => b.views - a.views);
  const eventViews = catalog.events.map((item) => ({ id: item.id, name: item.name, views: Math.round(active * (0.04 + random() * 0.4)) })).sort((a, b) => b.views - a.views);
  return {
    days, activeUsers: active, previousActiveUsers: previous, registeredUsers: SAMPLE_REGISTERED_USERS + Math.round(days * 3.1),
    appUsers: Math.round(active * 1.35), itineraries: Math.round(active * 0.31), bookings: Math.round(active * 0.12), repeatRate: 0.27,
    businessProfileViews: businessViews.reduce((sum, item) => sum + item.views, 0), series, destinationInterest, businessViews, eventViews,
  };
}
