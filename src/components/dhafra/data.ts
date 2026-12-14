import liwa from '../../assets/liwa.asset.json';
import wildlife from '../../assets/wildlife.asset.json';
import coast from '../../assets/coast.asset.json';
import dates from '../../assets/dates.asset.json';
import heritage from '../../assets/heritage.asset.json';
export const images = { liwa: liwa.url, wildlife: wildlife.url, coast: coast.url, dates: dates.url, heritage: heritage.url };
export type Listing = { id: string; name: string; location: string; category: string; image: string; description: string; date?: string; demo?: boolean };
export const destinations: Listing[] = [
 { id:'liwa',name:'Liwa & the Empty Quarter',location:'Liwa',category:'Desert & dunes',image:images.liwa,description:'Endless dunes, quiet oases and a horizon that stays with you. Discover the desert heart of Al Dhafra.' },
 { id:'sir-bani-yas',name:'Sir Bani Yas Island',location:'Sir Bani Yas Island',category:'Wildlife & nature',image:images.wildlife,description:'An island of wild beauty. Explore Arabian wildlife and natural landscapes, with activities subject to operator availability.' },
 { id:'mirfa',name:'Al Mirfa Coast',location:'Al Mirfa',category:'Islands & beaches',image:images.coast,description:'Slow down beside the Arabian Gulf. A coastal escape for sea breezes, sunset walks and unhurried moments.' },
 { id:'madinat-zayed',name:'Madinat Zayed',location:'Madinat Zayed',category:'Heritage & culture',image:images.heritage,description:'Meet the living heart of Al Dhafra, where local communities, heritage and everyday hospitality come together.' },
 { id:'delma',name:'Delma Island',location:'Delma Island',category:'Islands & beaches',image:images.coast,description:'Discover an island shaped by the sea and a rich pearling history. Confirm ferry schedules before travelling.' },
 { id:'ghayathi',name:'Ghayathi Oasis',location:'Ghayathi',category:'Attractions & experiences',image:images.dates,description:'A quieter side of the region, with agricultural landscapes and local community life.' },
 { id:'ruwais',name:'Ruwais Waterfront',location:'Ruwais',category:'Islands & beaches',image:images.coast,description:'Discover the western coast, its community spaces and a different perspective on Al Dhafra.' },
];
export const events: Listing[] = [
 { id:'dates-gathering',name:'A celebration of dates',location:'Liwa',category:'Culture & heritage',date:'18–20 December · illustrative',image:images.dates,description:'A sample celebration of date-growing traditions, local flavours and the people behind the harvest. This is an illustrative event, not a confirmed festival listing.',demo:true },
 { id:'desert-weekend',name:'Under the desert stars',location:'Liwa',category:'Adventure',date:'26–27 December · illustrative',image:images.liwa,description:'A demonstration desert weekend of dune discovery and stargazing. Dates, admission and availability are not verified.',demo:true },
 { id:'coastal-weekend',name:'The coastal weekend',location:'Al Mirfa',category:'Family & outdoors',date:'2–3 January · illustrative',image:images.coast,description:'An illustrative family gathering by the coast. No admission or booking is offered through this demonstration.',demo:true },
];
export const businesses: Listing[] = [
 { id:'oasis-dates',name:'Oasis Date Farm',location:'Liwa',category:'Farms & dates',image:images.dates,description:'A simulated family date-farm profile showcasing the region’s agricultural traditions. Not a real partner or verified business.',demo:true },
 { id:'palm-table',name:'The Palm Table',location:'Madinat Zayed',category:'Restaurants & cafés',image:images.heritage,description:'An illustrative local café profile celebrating regional flavours and hospitality. Not a real partner.',demo:true },
 { id:'woven-stories',name:'Woven Stories Studio',location:'Ghayathi',category:'Artisans & crafts',image:images.heritage,description:'A simulated craft studio sharing palm-weaving traditions. Not a verified business or partner.',demo:true },
 { id:'coast-guide',name:'Coastal Discovery',location:'Al Mirfa',category:'Local experiences',image:images.coast,description:'A simulated local experience provider. No real services or bookings are connected.',demo:true },
];
export function filterListings(items: Listing[], q: string, category: string) { return items.filter(item => (!category || category === 'All' || item.category === category) && `${item.name} ${item.location} ${item.category}`.toLowerCase().includes(q.toLowerCase())); }
export const pageHead = (title: string, description: string) => ({ meta: [{title:`${title} | DHAFRA EYE`},{name:'description',content:description},{property:'og:title',content:`${title} | DHAFRA EYE`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}] });
