import { useEffect } from 'react';
import { trackEvent } from '../components/dhafra/analytics';
import { createFileRoute, notFound } from '@tanstack/react-router';
import { t, useLang } from '../components/dhafra/i18n';
import { pageHead } from '../components/dhafra/data';
import { getEventById } from '../components/dhafra/events-data';
import { EventDetail } from '../components/dhafra/events';

export const Route = createFileRoute('/visitor/events_/$id')({
  loader: ({ params }) => { const item = getEventById(params.id); if (!item) throw notFound(); return { id: item.id, name: item.name, description: item.description }; },
  head: ({ loaderData }) => pageHead(loaderData?.name || t('Event'), loaderData?.description || t('Event discovery in Al Dhafra.')),
  component: EventPage,
  notFoundComponent: () => <main className="container inner-page"><h1>{t('Event not found')}</h1><p>{t('Please return to Events to discover more.')}</p></main>,
  errorComponent: () => <main className="container inner-page"><h1>{t('This event could not be loaded')}</h1></main>,
});

function EventPage() { useLang();
  const { id } = Route.useLoaderData();
  const item = getEventById(id);
  useEffect(() => { trackEvent('event_view', 'event', id); }, [id]);
  return item ? <EventDetail item={item} /> : null;
}
