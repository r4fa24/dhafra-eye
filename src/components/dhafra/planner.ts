import { z } from 'zod';
import { attractions, businessProfiles, type BookingKind } from './discovery-data';
import { bookingOptions, events } from './events-data';

export const paceValues = ['relaxed', 'balanced', 'packed'] as const;
export const partyValues = ['family', 'friends', 'solo', 'couple', 'unspecified'] as const;
export const editValues = ['none', 'cheaper', 'relaxed', 'more-businesses', 'add-restaurant', 'replace-activity', 'less-festival'] as const;
export const conciergeIntentSchema = z.object({
  action: z.enum(['plan', 'edit', 'search', 'none']),
  response: z.string(),
  arrival: z.string().nullable(),
  departure: z.string().nullable(),
  days: z.number().int().min(1).max(7).nullable(),
  adults: z.number().int().min(0).max(20).nullable(),
  children: z.number().int().min(0).max(20).nullable(),
  budgetAED: z.number().min(0).max(100000).nullable(),
  accommodation: z.string().nullable(),
  pace: z.enum(paceValues).nullable(),
  party: z.enum(partyValues).nullable(),
  interests: z.array(z.string()),
  regions: z.array(z.string()),
  edit: z.enum(editValues),
  day: z.number().int().min(1).max(7).nullable(),
  activityName: z.string().nullable(),
  replacementName: z.string().nullable(),
  searchQuery: z.string().nullable(),
});
export type ConciergeIntent = z.infer<typeof conciergeIntentSchema>;
export type Period = 'Morning' | 'Afternoon' | 'Evening';
export type CatalogItem = {
  key: string;
  sourceType: 'attraction' | 'event' | 'business';
  sourceId: string;
  destinationId: string;
  activityId?: string;
  eventName?: string;
  name: string;
  description: string;
  location: string;
  image: string;
  category: string;
  booking: BookingKind;
  priceAED: number | null;
  priceEstimated: boolean;
  priceNote: string;
  family: boolean;
  startDate?: string;
  endDate?: string;
  rewardEligible: boolean;
};
export type TripActivity = CatalogItem & { period: Period; date: string | null; costAED: number | null };
export type TripDay = { date: string | null; title: string; destinationId: string; activities: TripActivity[]; totalAED: number };
export type TripPlan = {
  version: 1;
  id: string;
  title: string;
  arrival: string | null;
  departure: string | null;
  adults: number;
  children: number;
  budgetAED: number | null;
  accommodation: string | null;
  pace: typeof paceValues[number];
  party: typeof partyValues[number];
  interests: string[];
  days: TripDay[];
  totalEstimatedAED: number;
  createdAt: string;
};

const emptyIntent: ConciergeIntent = {
  action: 'plan', response: '', arrival: null, departure: null, days: null, adults: null, children: null,
  budgetAED: null, accommodation: null, pace: null, party: null, interests: [], regions: [], edit: 'none',
  day: null, activityName: null, replacementName: null, searchQuery: null,
};
export const makeEmptyIntent = (): ConciergeIntent => ({ ...emptyIntent, interests: [], regions: [] });
export const totalVisitors = (plan: Pick<TripPlan, 'adults' | 'children'>) => Math.max(1, plan.adults + plan.children);
const withCost = (item: CatalogItem, period: Period, date: string | null, visitors: number): TripActivity => ({
  ...item, period, date, costAED: item.priceAED === null ? null : item.priceAED * visitors,
});
const isoDay = (date: Date) => date.toISOString().slice(0, 10);
const addDays = (iso: string, amount: number) => {
  const date = new Date(`${iso}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + amount);
  return isoDay(date);
};
const dayCount = (intent: ConciergeIntent) => {
  if (intent.arrival && intent.departure) {
    const start = new Date(`${intent.arrival}T12:00:00Z`).getTime();
    const end = new Date(`${intent.departure}T12:00:00Z`).getTime();
    if (end >= start) return Math.min(7, Math.max(1, Math.round((end - start) / 86400000) + 1));
  }
  return intent.days ?? 2;
};
const regionAliases: Record<string, string> = {
  liwa: 'liwa', 'empty quarter': 'liwa', 'madinat zayed': 'madinat-zayed', 'madinat-zayed': 'madinat-zayed',
  mirfa: 'mirfa', 'al mirfa': 'mirfa', 'sir bani yas': 'sir-bani-yas', 'sir-bani-yas': 'sir-bani-yas',
  delma: 'delma', dalma: 'delma', 'delma island': 'delma', ghayathi: 'ghayathi', ruwais: 'ruwais', 'al dhannah': 'ruwais',
};
const normaliseRegion = (value: string) => regionAliases[value.trim().toLowerCase()] ?? '';
const destinationTitles: Record<string, string> = {
  liwa: 'Liwa’s desert stories', 'madinat-zayed': 'Heritage in Madinat Zayed', mirfa: 'The Al Mirfa coast',
  'sir-bani-yas': 'Island wildlife and water', delma: 'Delma’s maritime history', ghayathi: 'Ghayathi at a local pace', ruwais: 'Al Dhannah community discoveries',
};
const interestsFromText = (message: string) => {
  const text = message.toLowerCase();
  const rules: [string, string][] = [
    ['festival', 'festivals'], ['culture', 'heritage'], ['heritage', 'heritage'], ['desert', 'desert'], ['dune', 'desert'],
    ['sea', 'coast'], ['beach', 'coast'], ['island', 'islands'], ['wildlife', 'wildlife'], ['safari', 'wildlife'],
    ['date', 'dates'], ['business', 'local-businesses'], ['restaurant', 'food'], ['café', 'food'], ['coffee', 'food'],
    ['kayak', 'water-sports'], ['paddle', 'water-sports'], ['snorkel', 'water-sports'], ['family', 'family'], ['quiet', 'relaxed'],
  ];
  return [...new Set(rules.filter(([word]) => text.includes(word)).map(([, interest]) => interest))];
};

export function fallbackIntent(message: string, hasPlan: boolean): ConciergeIntent {
  const text = message.toLowerCase();
  const intent = makeEmptyIntent();
  intent.interests = interestsFromText(text);
  intent.regions = Object.entries(regionAliases).filter(([name]) => text.includes(name)).map(([, id]) => id).filter((id, index, all) => all.indexOf(id) === index);
  const adults = text.match(/(\d+)\s*adults?\b/);
  const children = text.match(/(\d+)\s*(?:children|child|kids?)\b/);
  const visitors = text.match(/(\d+)\s*(?:visitors|people|guests)\b/);
  const budget = text.match(/(?:budget(?:\s+of)?\s*(?:aed\s*)?|aed\s*)(\d[\d,]*)/);
  const days = text.match(/(\d+)[ -]day\b/);
  const isoDates = [...text.matchAll(/\b(20\d\d-\d\d-\d\d)\b/g)].map((match) => match[1]!);
  if (adults) intent.adults = Number(adults[1]);
  if (children) intent.children = Number(children[1]);
  if (!adults && visitors) intent.adults = Number(visitors[1]);
  if (budget) intent.budgetAED = Number(budget[1]!.replace(/,/g, ''));
  if (days) intent.days = Math.min(7, Number(days[1]));
  else if (/two[ -]day/.test(text)) intent.days = 2;
  else if (/three[ -]day/.test(text)) intent.days = 3;
  else if (/weekend/.test(text)) intent.days = 2;
  if (isoDates[0]) intent.arrival = isoDates[0];
  if (isoDates[1]) intent.departure = isoDates[1];
  if (/relaxed|quiet|slow/.test(text)) intent.pace = 'relaxed';
  if (/packed|busy|as much/.test(text)) intent.pace = 'packed';
  if (/family|child|kid/.test(text)) intent.party = 'family';
  else if (/friends/.test(text)) intent.party = 'friends';
  else if (/alone|solo/.test(text)) intent.party = 'solo';
  else if (/couple/.test(text)) intent.party = 'couple';
  if (/cheaper|budget/.test(text) && hasPlan) intent.edit = 'cheaper';
  else if (/more local|more.*business|local business/.test(text) && hasPlan) intent.edit = 'more-businesses';
  else if (/restaurant|place to eat/.test(text) && hasPlan) intent.edit = 'add-restaurant';
  else if (/relaxed|slower/.test(text) && hasPlan) intent.edit = 'relaxed';
  else if (/entire day|less.*festival|not.*festival/.test(text) && hasPlan) intent.edit = 'less-festival';
  else if (/replace|swap|change.*activity/.test(text) && hasPlan) intent.edit = 'replace-activity';
  const day = text.match(/(?:day|second day|first day|third day)\s*(\d)?/);
  if (/second day/.test(text)) intent.day = 2;
  else if (/first day/.test(text)) intent.day = 1;
  else if (/third day/.test(text)) intent.day = 3;
  else if (day?.[1]) intent.day = Number(day[1]);
  const directSearch = businessProfiles.find((business) => text.includes(business.name.toLowerCase()));
  if (directSearch && !hasPlan) {
    intent.action = 'search'; intent.searchQuery = directSearch.name; intent.response = `I found ${directSearch.name} in the business directory.`;
    return intent;
  }
  if (hasPlan && intent.edit !== 'none') {
    intent.action = 'edit'; intent.response = 'I’ve updated your existing itinerary and recalculated the known costs.';
  } else if (/^(find|search|show)\b/.test(text)) {
    intent.action = 'search'; intent.searchQuery = message.replace(/^(find|search|show)\s*/i, ''); intent.response = 'Here are matching discoveries from the existing catalogue.';
  } else {
    intent.action = 'plan'; intent.response = 'Here’s a practical itinerary built from places, events and businesses in the existing catalogue.';
  }
  return intent;
}

export function reconcileIntent(primary: ConciergeIntent, detected: ConciergeIntent, hasPlan: boolean): ConciergeIntent {
  if (!hasPlan || detected.edit === 'none' || primary.action === 'search') return primary;
  return { ...primary, action: 'edit', edit: detected.edit, day: detected.day ?? primary.day, activityName: primary.activityName ?? detected.activityName, replacementName: primary.replacementName ?? detected.replacementName };
}

export function getCatalog(onDate = isoDay(new Date())): CatalogItem[] {
  const attractionItems = Object.entries(attractions).flatMap(([destinationId, list]) => list.map((item): CatalogItem => ({
    key: `attraction:${item.id}`, sourceType: 'attraction', sourceId: item.id, destinationId, name: item.name,
    description: item.description, location: item.location, image: item.image, category: item.category, booking: item.booking,
    priceAED: item.priceAED ?? null, priceEstimated: item.priceEstimated === true, priceNote: item.priceNote,
    family: item.family, rewardEligible: false,
  })));
  const businessItems = businessProfiles.map((item): CatalogItem => ({
    key: `business:${item.id}`, sourceType: 'business', sourceId: item.id,
    destinationId: item.location.toLowerCase().includes('liwa') ? 'liwa' : item.location.toLowerCase().includes('madinat') ? 'madinat-zayed' : item.location.toLowerCase().includes('ghayathi') ? 'ghayathi' : 'ruwais',
    name: item.name, description: item.description, location: item.location, image: item.image, category: item.category,
    booking: 'none', priceAED: item.estimatedSpendAED ?? null, priceEstimated: item.estimatedSpendAED !== undefined,
    priceNote: item.estimatedSpendAED ? `Estimated AED ${item.estimatedSpendAED} per visitor; menu choices vary.` : 'Purchases are not included in trip estimates.',
    family: true, rewardEligible: false,
  }));
  const eventItems = events.flatMap((event) => bookingOptions(event, onDate).map((option): CatalogItem => ({
    key: `event:${event.id}:${option.activity.id}`, sourceType: 'event', sourceId: event.id, destinationId:
      event.location.toLowerCase().includes('liwa') ? 'liwa' : event.location.toLowerCase().includes('mirfa') ? 'mirfa' : event.location.toLowerCase().includes('dalma') || event.location.toLowerCase().includes('delma') ? 'delma' : 'madinat-zayed',
    activityId: option.activity.id, eventName: event.name, name: option.activity.name,
    description: option.activity.description || event.description, location: event.location, image: event.image, category: event.category[0] ?? 'Events',
    booking: 'registration', priceAED: null, priceEstimated: false,
    priceNote: option.registration ? 'Dates and prices are to be announced; registration records interest without payment.' : 'Price information is unavailable; registration is completed without payment.',
    family: event.audiences.includes('Family-Friendly') && !event.audiences.includes('Adult-Only'), startDate: option.activity.startDate,
    endDate: option.activity.endDate, rewardEligible: option.activity.rewardEligible === true,
  })));
  return [...attractionItems, ...businessItems, ...eventItems];
}

const periodOrder: Period[] = ['Morning', 'Afternoon', 'Evening'];
const interestScore = (item: CatalogItem, interests: string[], period: Period) => {
  const text = `${item.name} ${item.category} ${item.description}`.toLowerCase();
  let score = 0;
  for (const interest of interests) {
    const terms: Record<string, string[]> = {
      festivals: ['festival'], heritage: ['heritage', 'museum', 'mosque', 'souq'], desert: ['desert', 'dune', 'moreeb', 'oasis'],
      coast: ['beach', 'coast', 'sea'], islands: ['island', 'ferry', 'dhow'], wildlife: ['wildlife', 'safari', 'mangrove', 'oryx'],
      dates: ['date', 'farm'], 'local-businesses': ['farm', 'dates', 'café', 'craft', 'business'], food: ['café', 'coffee', 'restaurant', 'food'],
      'water-sports': ['kayak', 'paddle', 'jet ski', 'snorkel'], family: ['park', 'beach', 'wildlife', 'oasis'], relaxed: ['park', 'beach', 'oasis', 'coffee', 'museum'],
    };
    if ((terms[interest] ?? [interest]).some((term) => text.includes(term))) score += 5;
  }
  if (period === 'Morning' && /wildlife|museum|oasis|beach|park|ferry/i.test(text)) score += 4;
  if (period === 'Afternoon' && /festival|souq|mall|kayak|safari|market/i.test(text)) score += 4;
  if (period === 'Evening' && /café|coffee|restaurant|heritage|beach|park/i.test(text)) score += 4;
  if (item.sourceId === 'sby-arabian-wildlife') score += 8;
  if (item.sourceId === 'khalas-corner' && interests.includes('dates')) score += 8;
  return score;
};
const chooseRegions = (intent: ConciergeIntent, count: number) => {
  let regions = intent.regions.map(normaliseRegion).filter(Boolean).filter((id, index, all) => all.indexOf(id) === index);
  if (!regions.length && intent.accommodation) regions = [normaliseRegion(intent.accommodation)].filter(Boolean);
  if (!regions.length) {
    if (intent.interests.some((i) => ['coast', 'islands', 'wildlife', 'water-sports'].includes(i))) regions = ['mirfa', 'ruwais', 'sir-bani-yas'];
    else regions = ['liwa', 'madinat-zayed'];
  }
  const result: string[] = [];
  for (let index = 0; index < count; index += 1) result.push(regions[index % regions.length] ?? 'liwa');
  if (regions[0] === 'sir-bani-yas' && count > 1) result[1] = 'ruwais';
  if (regions[0] === 'delma' && count > 1) result[1] = 'mirfa';
  return result;
};

export function buildItinerary(rawIntent: ConciergeIntent, onDate = isoDay(new Date()), now = new Date()): TripPlan {
  const intent = { ...makeEmptyIntent(), ...rawIntent };
  const catalog = getCatalog(onDate);
  const count = dayCount(intent);
  const regions = chooseRegions(intent, count);
  const visitors = Math.max(1, (intent.adults ?? 1) + (intent.children ?? 0));
  const used = new Set<string>();
  const days: TripDay[] = regions.map((region, dayIndex) => {
    const date = intent.arrival ? addDays(intent.arrival, dayIndex) : null;
    const activities: TripActivity[] = [];
    for (const period of periodOrder) {
      const eligible = catalog.filter((item) => {
        if (used.has(item.key) || item.destinationId !== region) return false;
        if ((intent.party === 'family' || (intent.children ?? 0) > 0) && !item.family) return false;
        if (date && item.startDate && item.endDate && (date < item.startDate || date > item.endDate)) return false;
        if (activities.some((activity) => activity.sourceType === 'event') && item.sourceType === 'event') return false;
        return true;
      });
      const ranked = eligible.sort((a, b) => interestScore(b, intent.interests, period) - interestScore(a, intent.interests, period));
      let selected = ranked[0];
      if (!selected) {
        selected = catalog.filter((item) => !used.has(item.key) && ((intent.party === 'family' || (intent.children ?? 0) > 0) ? item.family : true))
          .sort((a, b) => interestScore(b, intent.interests, period) - interestScore(a, intent.interests, period))[0];
      }
      if (selected) {
        used.add(selected.key);
        activities.push(withCost(selected, period, date, visitors));
      }
    }
    return { date, title: destinationTitles[region] ?? 'Al Dhafra discoveries', destinationId: region, activities, totalAED: activities.reduce((sum, item) => sum + (item.costAED ?? 0), 0) };
  });
  const primary = regions[0] === 'mirfa' || regions[0] === 'sir-bani-yas' ? 'Coast, wildlife and local flavour.' : regions[0] === 'ruwais' ? 'Community stories in Al Dhannah.' : 'Desert horizons and living heritage.';
  return {
    version: 1, id: `trip-${now.getTime()}`, title: primary, arrival: intent.arrival, departure: intent.departure,
    adults: intent.adults ?? 1, children: intent.children ?? 0, budgetAED: intent.budgetAED,
    accommodation: intent.accommodation, pace: intent.pace ?? 'relaxed', party: intent.party ?? (intent.children ? 'family' : 'unspecified'),
    interests: intent.interests, days, totalEstimatedAED: days.reduce((sum, day) => sum + day.totalAED, 0), createdAt: now.toISOString(),
  };
}

const recalculate = (plan: TripPlan): TripPlan => {
  const visitors = totalVisitors(plan);
  const days = plan.days.map((day) => {
    const activities = day.activities.map((item) => ({ ...item, costAED: item.priceAED === null ? null : item.priceAED * visitors }));
    return { ...day, activities, totalAED: activities.reduce((sum, item) => sum + (item.costAED ?? 0), 0) };
  });
  return { ...plan, days, totalEstimatedAED: days.reduce((sum, day) => sum + day.totalAED, 0) };
};

export function applyItineraryEdit(current: TripPlan, intent: ConciergeIntent, onDate = isoDay(new Date())): TripPlan {
  const changedDates = intent.arrival || intent.departure || intent.days;
  if (changedDates) return buildItinerary({ ...intent, action: 'plan', interests: intent.interests.length ? intent.interests : current.interests, adults: intent.adults ?? current.adults, children: intent.children ?? current.children, arrival: intent.arrival ?? current.arrival, departure: intent.departure ?? current.departure, budgetAED: intent.budgetAED ?? current.budgetAED, pace: intent.pace ?? current.pace, party: intent.party ?? current.party }, onDate);
  let plan = recalculate({
    ...current, adults: intent.adults ?? current.adults, children: intent.children ?? current.children,
    budgetAED: intent.budgetAED ?? current.budgetAED, accommodation: intent.accommodation ?? current.accommodation,
    pace: intent.pace ?? (intent.edit === 'relaxed' ? 'relaxed' : current.pace), party: intent.party ?? current.party,
    interests: intent.interests.length ? [...new Set([...current.interests, ...intent.interests])] : current.interests,
  });
  const catalog = getCatalog(onDate);
  const used = () => new Set(plan.days.flatMap((day) => day.activities.map((item) => item.key)));
  const targetIndexes = intent.day ? [intent.day - 1] : plan.days.map((_, index) => index);
  const replaceAt = (dayIndex: number, activityIndex: number, candidates: CatalogItem[]) => {
    const day = plan.days[dayIndex];
    const activity = day?.activities[activityIndex];
    if (!day || !activity) return;
    const usedKeys = used();
    const replacement = candidates.find((item) => item.key !== activity.key && !usedKeys.has(item.key) && (plan.party === 'family' || plan.children > 0 ? item.family : true));
    if (!replacement) return;
    const days = plan.days.map((existing, index) => index === dayIndex ? { ...existing, activities: existing.activities.map((existingActivity, index2) => index2 === activityIndex ? withCost(replacement, existingActivity.period, existingActivity.date, totalVisitors(plan)) : existingActivity) } : existing);
    plan = recalculate({ ...plan, days });
  };
  for (const dayIndex of targetIndexes) {
    const day = plan.days[dayIndex];
    if (!day) continue;
    if (intent.edit === 'cheaper') {
      day.activities.forEach((activity, activityIndex) => {
        if ((activity.costAED ?? 0) > 0) replaceAt(dayIndex, activityIndex, catalog.filter((item) => item.priceAED === 0 && item.destinationId === day.destinationId).concat(catalog.filter((item) => item.priceAED === 0)));
      });
    } else if (intent.edit === 'more-businesses') {
      replaceAt(dayIndex, day.activities.length - 1, catalog.filter((item) => item.sourceType === 'business' && item.destinationId === day.destinationId).concat(catalog.filter((item) => item.sourceType === 'business')));
    } else if (intent.edit === 'add-restaurant') {
      replaceAt(dayIndex, day.activities.length - 1, catalog.filter((item) => item.sourceType === 'business' && /restaurant|café|coffee/i.test(`${item.category} ${item.name}`)));
      if (!intent.day) break;
    } else if (intent.edit === 'less-festival') {
      day.activities.forEach((activity, activityIndex) => {
        if (activity.sourceType === 'event') replaceAt(dayIndex, activityIndex, catalog.filter((item) => item.sourceType !== 'event' && item.destinationId === day.destinationId));
      });
    } else if (intent.edit === 'relaxed') {
      day.activities.forEach((activity, activityIndex) => {
        if (activity.booking === 'payment' || activity.category.includes('sports')) replaceAt(dayIndex, activityIndex, catalog.filter((item) => item.priceAED === 0 && item.booking === 'none'));
      });
    } else if (intent.edit === 'replace-activity') {
      let activityIndex = day.activities.findIndex((activity) => intent.activityName && activity.name.toLowerCase().includes(intent.activityName.toLowerCase()));
      if (activityIndex < 0 && intent.day) activityIndex = 0;
      if (activityIndex >= 0) {
        const currentActivity = day.activities[activityIndex]!;
        const explicit = intent.replacementName ? catalog.filter((item) => item.name.toLowerCase().includes(intent.replacementName!.toLowerCase())) : [];
        const alternatives = catalog.filter((item) => item.destinationId === currentActivity.destinationId && item.sourceType === currentActivity.sourceType);
        replaceAt(dayIndex, activityIndex, [...explicit, ...alternatives, ...catalog.filter((item) => item.destinationId === currentActivity.destinationId), ...catalog]);
        if (!intent.day) break;
      }
    }
  }
  return recalculate(plan);
}

export function searchCatalog(query: string, onDate = isoDay(new Date())) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return getCatalog(onDate).map((item) => {
    const name = item.name.toLowerCase();
    const text = `${item.name} ${item.location} ${item.category} ${item.description} ${item.eventName ?? ''}`.toLowerCase();
    let score = text.includes(q) ? 4 : 0;
    if (name === q) score += 12;
    else if (name.includes(q)) score += 8;
    for (const word of q.split(/\s+/).filter((part) => part.length > 2)) if (text.includes(word)) score += 2;
    return { item, score };
  }).filter((result) => result.score > 0).sort((a, b) => b.score - a.score).map((result) => result.item).slice(0, 12);
}

export const formatAED = (amount: number) => `AED ${new Intl.NumberFormat('en-AE', { maximumFractionDigits: 0 }).format(amount)}`;
export const activityPriceLabel = (item: Pick<CatalogItem, 'priceAED' | 'priceEstimated' | 'priceNote'>) => item.priceAED === null ? item.priceNote : item.priceAED === 0 ? 'Free' : `${item.priceEstimated ? 'Estimated ' : ''}${formatAED(item.priceAED)} per visitor`;
