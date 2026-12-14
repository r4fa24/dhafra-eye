import { destinations, images, type Listing } from './data';
import { attractions, businessProfiles, type Attraction, type Business } from './discovery-data';
import { events, getEventStatus, type EventItem } from './events-data';
import { registerArabic } from './i18n';

export type ListingKind = 'destination' | 'attraction' | 'business' | 'event';
export type ListingValue = string | number | boolean | null;
export type ListingRow = { kind: string; id: string; data: Record<string, ListingValue>; active: boolean };
/** Editable fields an administrator can set. Arabic fields sit beside their English source. */
export type ListingData = {
  name?: string; nameAr?: string; description?: string; descriptionAr?: string; category?: string; location?: string; locationAr?: string;
  image?: string; destinationId?: string; phone?: string; contactName?: string; website?: string; hours?: string; hoursAr?: string;
  date?: string; startDate?: string; endDate?: string; priceAED?: number | null;
};

const clone = <T,>(value: T): T => structuredClone(value);
const base = { destinations: clone(destinations), attractions: clone(attractions), businesses: clone(businessProfiles), events: clone(events) };
export const seedCatalog = () => base;

const str = (value: unknown) => (typeof value === 'string' && value.trim() ? value.trim() : undefined);
export function readListingData(raw: Record<string, ListingValue>): ListingData {
  const out: ListingData = {};
  for (const key of ['name', 'nameAr', 'description', 'descriptionAr', 'category', 'location', 'locationAr', 'image', 'destinationId', 'phone', 'contactName', 'website', 'hours', 'hoursAr', 'date', 'startDate', 'endDate'] as const) {
    const value = str(raw[key]);
    if (value) out[key] = value;
  }
  if (typeof raw['priceAED'] === 'number') out.priceAED = raw['priceAED'];
  return out;
}
const common = (data: ListingData) => {
  const out: Partial<Listing> = {};
  if (data.name) out.name = data.name;
  if (data.description) out.description = data.description;
  if (data.category) out.category = data.category;
  if (data.location) out.location = data.location;
  if (data.image) out.image = data.image;
  return out;
};
const registerAll = (data: ListingData) => {
  registerArabic(data.name, data.nameAr); registerArabic(data.description, data.descriptionAr);
  registerArabic(data.location, data.locationAr); registerArabic(data.hours, data.hoursAr);
};
const replaceArray = <T,>(target: T[], next: T[]) => { target.splice(0, target.length, ...next); };

/** Rebuilds the shared catalogue from seed data plus administrator changes. Idempotent; deactivated rows are hidden, never deleted. */
export function applyListings(rows: ListingRow[]) {
  const nextDestinations = clone(base.destinations);
  const nextAttractions = clone(base.attractions);
  const nextBusinesses = clone(base.businesses);
  const nextEvents = clone(base.events);
  for (const row of rows) {
    const data = readListingData(row.data);
    registerAll(data);
    if (row.kind === 'destination') {
      const index = nextDestinations.findIndex((item) => item.id === row.id);
      if (!row.active) { if (index >= 0) nextDestinations.splice(index, 1); continue; }
      if (index >= 0) Object.assign(nextDestinations[index]!, common(data));
      else if (data.name) nextDestinations.push({ id: row.id, name: data.name, location: data.location ?? data.name, category: data.category ?? 'Attractions & experiences', image: data.image ?? images.liwa, description: data.description ?? '' });
      if (!nextAttractions[row.id]) nextAttractions[row.id] = [];
    } else if (row.kind === 'attraction') {
      for (const list of Object.values(nextAttractions)) { const index = list.findIndex((item) => item.id === row.id); if (index >= 0) { const [existing] = list.splice(index, 1); if (existing && row.active) { const target = data.destinationId ?? Object.keys(nextAttractions).find((key) => base.attractions[key]?.some((item) => item.id === row.id)) ?? 'liwa'; (nextAttractions[target] ??= []).push({ ...existing, ...common(data), ...(data.priceAED !== undefined && data.priceAED !== null ? { priceAED: data.priceAED } : {}) }); } } }
      const exists = Object.values(nextAttractions).some((list) => list.some((item) => item.id === row.id));
      if (row.active && !exists && data.name) {
        const created: Attraction = { id: row.id, name: data.name, category: data.category ?? 'Attractions & experiences', location: data.location ?? '', image: data.image ?? images.liwa, kind: 'place', description: data.description ?? '', more: 'Confirm access and opening times directly before visiting.', booking: 'none', priceNote: data.priceAED === 0 ? 'Free' : 'Price information is not available.', family: true, ...(data.priceAED !== undefined && data.priceAED !== null ? { priceAED: data.priceAED } : {}) };
        (nextAttractions[data.destinationId ?? 'liwa'] ??= []).push(created);
      }
    } else if (row.kind === 'business') {
      const index = nextBusinesses.findIndex((item) => item.id === row.id);
      if (!row.active) { if (index >= 0) nextBusinesses.splice(index, 1); continue; }
      const extra: Partial<Business> = { ...common(data) };
      if (data.phone) { extra.phone = data.phone; extra.phoneSimulated = false; }
      if (data.contactName) extra.contactName = data.contactName;
      if (data.website) extra.website = data.website;
      if (data.hours) extra.hours = data.hours;
      if (index >= 0) Object.assign(nextBusinesses[index]!, extra);
      else if (data.name) nextBusinesses.push({ id: row.id, name: data.name, location: data.location ?? 'Al Dhafra', category: data.category ?? 'Local business', image: data.image ?? images.dates, description: data.description ?? '', verified: false, products: [], contactName: data.contactName ?? '', phone: data.phone ?? '', phoneSimulated: !data.phone, sourceNote: 'Listing added through the administration portal.', ...extra } as Business);
    } else if (row.kind === 'event') {
      const index = nextEvents.findIndex((item) => item.id === row.id);
      if (!row.active) { if (index >= 0) nextEvents.splice(index, 1); continue; }
      const { category: _category, ...shared } = common(data);
      const extra: Partial<EventItem> = { ...shared, ...(data.category ? { category: [data.category] } : {}) };
      if (data.date) extra.date = data.date;
      if (data.startDate) extra.startDate = data.startDate;
      if (data.endDate) extra.endDate = data.endDate;
      if (index >= 0) { Object.assign(nextEvents[index]!, extra); const item = nextEvents[index]!; if (item.status !== 'seasonal' || (item.startDate && item.endDate)) item.status = getEventStatus({ ...item, status: 'upcoming' }); }
      else if (data.name) {
        const created: EventItem = { id: row.id, name: data.name, location: data.location ?? 'Al Dhafra', category: [data.category ?? 'Family & Community'], image: data.image ?? images.heritage, description: data.description ?? '', date: data.date ?? 'Dates to be announced', status: 'seasonal', attend: 'Check the organiser’s official information before attending.', watch: 'Spectator information has not been supplied.', participate: 'Participation information has not been supplied.', age: 'No age information has been supplied.', ticketing: 'Ticket information has not been supplied.', audiences: ['Visitor Experiences'], audienceLabels: ['Tourists & Visitors'], ...extra };
        if (created.startDate && created.endDate) created.status = getEventStatus({ ...created, status: 'upcoming' });
        nextEvents.push(created);
      }
    }
  }
  replaceArray(destinations, nextDestinations);
  for (const key of Object.keys(attractions)) if (!(key in nextAttractions)) delete attractions[key];
  Object.assign(attractions, nextAttractions);
  replaceArray(businessProfiles, nextBusinesses);
  replaceArray(events, nextEvents);
}
