import { createFileRoute } from '@tanstack/react-router';
import { t, useLang } from '../components/dhafra/i18n';
import { z } from 'zod';
import { Search } from 'lucide-react';
import { pageHead } from '../components/dhafra/data';
import { audienceFilters, eventCategories, eventStatuses, events, filterEvents, getEventStatus, type EventItem, type EventStatus } from '../components/dhafra/events-data';
import { EventCard } from '../components/dhafra/events';
import { PageIntro } from '../components/dhafra/shared';

export const Route = createFileRoute('/visitor/events')({
  validateSearch: z.object({ q: z.string().optional(), category: z.string().optional(), status: z.string().optional(), audience: z.string().optional() }),
  head: () => pageHead('Events', t('Discover festivals, heritage, sport and seasonal events across Al Dhafra, with clear audience and participation information.')),
  component: Events,
});

function Group({ title, eyebrow, items }: { title: string; eyebrow: string; items: EventItem[] }) { useLang();
  if (!items.length) return null;
  return <section className="event-group"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2><div className="cards-grid">{items.map((item) => <EventCard key={item.id} item={item} />)}</div></section>;
}

function Chips({ label, options, value, onPick }: { label: string; options: readonly string[]; value: string; onPick: (v: string) => void }) { useLang();
  return <div className="filter-group"><span className="filter-label">{t(label)}</span><div className="filter-chips">{['All', ...options].map((option) => <button key={option} aria-pressed={value === option} className={value === option ? 'selected' : ''} onClick={() => onPick(option)}>{t(option)}</button>)}</div></div>;
}

function Events() { useLang();
  const { q = '', category = 'All', status = 'All', audience = 'All' } = Route.useSearch();
  const navigate = Route.useNavigate();
  const items = filterEvents(events, q, category, status, audience);
  const by = (s: EventStatus) => items.filter((item) => !item.featured && getEventStatus(item) === s);
  const set = (key: 'category' | 'status' | 'audience', value: string) => navigate({ to: '.', search: (prev) => ({ ...prev, [key]: value === 'All' ? undefined : value }) });
  return <main className="container inner-page">
    <PageIntro eyebrow={t('COME TOGETHER. MAKE MEMORIES.')} title={t('A region worth celebrating.')}>{t('Festivals, heritage and seasonal moments across Al Dhafra — and every reason to return.')}</PageIntro>
    <div className="event-filters">
      <label className="search-field"><Search size={19} /><input aria-label={t('Search events')} placeholder={t('Search events, activities or locations…')} value={q} onChange={(e) => navigate({ to: '.', search: (prev) => ({ ...prev, q: e.target.value || undefined }) })} /></label>
      <Chips label={t('Category')} options={eventCategories} value={category} onPick={(v) => set('category', v)} />
      <Chips label={t('Status')} options={eventStatuses} value={status} onPick={(v) => set('status', v)} />
      <Chips label={t('Audience')} options={audienceFilters} value={audience} onPick={(v) => set('audience', v)} />
    </div>
    <p className="result-count">{items.length} {items.length === 1 ? t('event') : t('events')} to discover</p>
    <Group eyebrow={t('THE SEASON’S HIGHLIGHTS')} title={t('Featured festivals')} items={items.filter((item) => item.featured)} />
    <Group eyebrow={t('ON NOW')} title={t('Happening now')} items={by('happening')} />
    <Group eyebrow={t('ON THE CALENDAR')} title={t('Upcoming events')} items={by('upcoming')} />
    <Group eyebrow={t('DATES TO BE ANNOUNCED')} title={t('Seasonal events')} items={by('seasonal')} />
    <Group eyebrow={t('FROM PAST EDITIONS')} title={t('Past events')} items={by('past')} />
    {!items.length && <div className="empty-state"><Search /><h2>{t('No events found')}</h2><p>{t('Try another search or filter.')}</p><button className="button outline" onClick={() => navigate({ to: '.', search: {} })}>{t('Clear filters')}</button></div>}
  </main>;
}
