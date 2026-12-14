import { createFileRoute, notFound } from '@tanstack/react-router';
import { pageHead } from '../components/dhafra/data';
import { getEventById } from '../components/dhafra/events-data';
import { EventDetail } from '../components/dhafra/events';

export const Route = createFileRoute('/events_/$id')({
  loader: ({ params }) => { const item = getEventById(params.id); if (!item) throw notFound(); return { id: item.id, name: item.name, description: item.description }; },
  head: ({ loaderData }) => pageHead(loaderData?.name || 'Event', loaderData?.description || 'Event discovery in Al Dhafra.'),
  component: EventPage,
  notFoundComponent: () => <main className="container inner-page"><h1>Event not found</h1><p>Please return to Events to discover more.</p></main>,
  errorComponent: () => <main className="container inner-page"><h1>This event could not be loaded</h1></main>,
});

function EventPage() {
  const { id } = Route.useLoaderData();
  const item = getEventById(id);
  return item ? <EventDetail item={item} /> : null;
}
