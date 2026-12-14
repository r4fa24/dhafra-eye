import { createFileRoute, notFound } from '@tanstack/react-router';
import { destinations, businesses, pageHead } from '../components/dhafra/data';
import { Detail } from '../components/dhafra/shared';
export const Route=createFileRoute('/explore_/$id')({loader:({params})=>{const item=[...destinations,...businesses].find(x=>x.id===params.id);if(!item)throw notFound();return item;},head:({loaderData})=>pageHead(loaderData?.name||'Discovery','Explore the places and stories of Al Dhafra.'),component:()=> <Detail item={Route.useLoaderData()}/>,notFoundComponent:()=> <main className="container inner-page"><h1>Discovery not found</h1><p>Please return to Explore.</p></main>,errorComponent:()=> <main className="container inner-page"><h1>This discovery could not be loaded</h1></main>});
