import { useEffect } from 'react';
import { trackEvent } from '../components/dhafra/analytics';
import { createFileRoute, notFound } from '@tanstack/react-router';
import { t, useLang } from '../components/dhafra/i18n';
import { destinations, pageHead } from '../components/dhafra/data';
import { businessProfiles, youthProfiles } from '../components/dhafra/discovery-data';
import { BusinessProfile, DestinationDetail, YouthProfileDetail } from '../components/dhafra/discovery';
export const Route=createFileRoute('/visitor/explore_/$id')({loader:({params})=>{const d=destinations.find(x=>x.id===params.id);if(d)return {kind:'destination' as const,item:d};const b=businessProfiles.find(x=>x.id===params.id);if(b)return {kind:'business' as const,item:b};const y=youthProfiles.find(x=>x.id===params.id);if(y)return {kind:'youth' as const,item:y};throw notFound();},head:({loaderData})=>pageHead(loaderData?.item.name||'Discovery',t('Explore the places, businesses and people of Al Dhafra.')),component:ExploreDetail,notFoundComponent:()=> <main className="container inner-page"><h1>{t('Discovery not found')}</h1><p>{t('Please return to Explore.')}</p></main>,errorComponent:()=> <main className="container inner-page"><h1>{t('This discovery could not be loaded')}</h1></main>});
function ExploreDetail(){ useLang();const data=Route.useLoaderData();useEffect(()=>{trackEvent(data.kind==='business'?'business_view':data.kind==='destination'?'destination_view':'page_view',data.kind,data.item.id);},[data.kind,data.item.id]);if(data.kind==='business')return <BusinessProfile item={data.item}/>;if(data.kind==='youth')return <YouthProfileDetail item={data.item}/>;return <DestinationDetail item={data.item}/>;}
