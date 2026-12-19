import { createFileRoute, notFound } from '@tanstack/react-router';
import { t, useLang } from '../components/dhafra/i18n';
import { pageHead } from '../components/dhafra/data';
import { getActivityById, getEventById } from '../components/dhafra/events-data';
import { ActivityDetail } from '../components/dhafra/events';

export const Route = createFileRoute('/visitor/events_/$id_/activities/$activityId')({
  loader: ({ params }) => {
    const event = getEventById(params.id);
    const activity = event && getActivityById(event, params.activityId);
    if (!event || !activity) throw notFound();
    return { eventId: event.id, activityId: activity.id, title: `${t(activity.name)} · ${t(event.name)}` };
  },
  head: ({ loaderData }) => pageHead(loaderData?.title || t('Event activity'), t('Dates, audience and participation information for an Al Dhafra event activity.')),
  component: ActivityPage,
  notFoundComponent: () => <main className="container inner-page"><h1>{t('Activity not found')}</h1><p>{t('Please return to Events to discover more.')}</p></main>,
  errorComponent: () => <main className="container inner-page"><h1>{t('This activity could not be loaded')}</h1></main>,
});

function ActivityPage() { useLang();
  const { eventId, activityId } = Route.useLoaderData();
  const event = getEventById(eventId);
  const activity = event && getActivityById(event, activityId);
  return event && activity ? <ActivityDetail event={event} activity={activity} /> : null;
}
