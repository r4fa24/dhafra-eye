import { createFileRoute, notFound } from '@tanstack/react-router';
import { events, pageHead } from '../components/dhafra/data';
import { Detail } from '../components/dhafra/shared';
export const Route=createFileRoute('/events_/$id')({loader:({params})=>{const item=events.find(x=>x.id===params.id);if(!item)throw notFound();return item;},head:({loaderData})=>pageHead(loaderData?.name||'Event','Illustrative event discovery in Al Dhafra.'),component:()=> <Detail item={Route.useLoaderData()} event/>,notFoundComponent:()=> <main className="container inner-page"><h1>Event not found</h1><p>Please return to Events to discover more.</p></main>,errorComponent:()=> <main className="container inner-page"><h1>This event could not be loaded</h1></main>});
