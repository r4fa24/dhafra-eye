import { describe, it, expect } from 'vitest';
import { destinations, filterListings } from '../components/dhafra/data';
import { attractions, businessProfiles as businesses, youthProfiles } from '../components/dhafra/discovery-data';
describe('Regional discovery rules',()=>{
 it('only contains destinations in the requested Al Dhafra scope',()=>{expect(destinations.map(d=>d.location)).toEqual(['Liwa','Sir Bani Yas Island','Al Mirfa','Madinat Zayed','Delma Island','Ghayathi','Ruwais']);});
 it('labels every unverified business as a demo and gives demo numbers a simulated flag',()=>{expect(businesses.filter(b=>!b.verified).every(b=>b.demo===true&&b.phoneSimulated)).toBe(true);});
 it('gives every destination its own attraction cards',()=>{const names=destinations.map(d=>(attractions[d.id]??[]).map(a=>a.name).join());expect(destinations.every(d=>(attractions[d.id]?.length??0)>=5)).toBe(true);expect(new Set(names).size).toBe(destinations.length);});
 it('marks every youth profile as a demo identity',()=>{expect(youthProfiles.every(y=>y.demo===true)).toBe(true);});
 it('combines search and category without including unrelated discoveries',()=>{expect(filterListings(destinations,'Mirfa','Islands & beaches').map(d=>d.id)).toEqual(['mirfa']);expect(filterListings(destinations,'Mirfa','Desert & dunes')).toEqual([]);});
});
