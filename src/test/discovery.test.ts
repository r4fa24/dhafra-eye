import { describe, it, expect } from 'vitest';
import { destinations, businesses, events, filterListings } from '../components/dhafra/data';
describe('Regional discovery rules',()=>{
 it('only contains destinations in the requested Al Dhafra scope',()=>{expect(destinations.map(d=>d.location)).toEqual(['Liwa','Sir Bani Yas Island','Al Mirfa','Madinat Zayed','Delma Island','Ghayathi','Ruwais']);});
 it('labels every sample business and event as a demonstration',()=>{expect([...businesses,...events].every(item=>item.demo===true)).toBe(true);});
 it('combines search and category without including unrelated discoveries',()=>{expect(filterListings(destinations,'Mirfa','Islands & beaches').map(d=>d.id)).toEqual(['mirfa']);expect(filterListings(destinations,'Mirfa','Desert & dunes')).toEqual([]);});
});
