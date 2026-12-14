import { describe, it, expect } from 'vitest';
import { destinations, filterListings } from '../components/dhafra/data';
import { attractions, businessProfiles as businesses, youthProfiles } from '../components/dhafra/discovery-data';

describe('Regional discovery rules', () => {
  it('only contains destinations in the requested Al Dhafra scope', () => { expect(destinations.map((destination) => destination.location)).toEqual(['Liwa', 'Sir Bani Yas Island', 'Al Mirfa', 'Madinat Zayed', 'Delma Island', 'Ghayathi', 'Ruwais / Al Dhannah City']); });
  it('labels every unverified business internally and gives fictional numbers a simulated flag', () => { expect(businesses.filter((business) => !business.verified).every((business) => business.demo === true && business.phoneSimulated)).toBe(true); });
  it('gives every destination distinct attraction cards without repeated photographs', () => {
    for (const destination of destinations) {
      const cards = attractions[destination.id] ?? [];
      expect(cards.length).toBeGreaterThanOrEqual(2);
      expect(new Set(cards.map((card) => card.id)).size).toBe(cards.length);
      expect(new Set(cards.map((card) => card.image)).size).toBe(cards.length);
    }
  });
  it('marks every youth profile as illustrative data and omits business contact fields', () => { expect(youthProfiles.every((profile) => profile.demo === true && !('contact' in profile) && !('phone' in profile))).toBe(true); });
  it('combines search and category without including unrelated discoveries', () => { expect(filterListings(destinations, 'Mirfa', 'Islands & beaches').map((destination) => destination.id)).toEqual(['mirfa']); expect(filterListings(destinations, 'Mirfa', 'Desert & dunes')).toEqual([]); });
  it('keeps unverified forts, Ruwais Waterfront and excluded cafés out of the catalogue', () => {
    const content = JSON.stringify({ destinations, attractions });
    for (const banned of ['Mezairaa Fort', 'Al Mirfa Fort Museum', 'Ghayathi Fort', 'Ruwais Waterfront', 'La Brioche', 'Starbucks']) expect(content).not.toContain(banned);
  });
  it('includes Khalas Corner as a featured illustrative business discoverable by search', () => {
    const khalas = businesses.find((business) => business.id === 'khalas-corner');
    expect(khalas).toMatchObject({ featured: true, verified: false, demo: true, location: 'Liwa' });
    expect(filterListings(businesses, 'Khalas', 'Farms & dates').map((business) => business.id)).toEqual(['khalas-corner']);
  });
  it('uses the confirmed AED 250 per-person safari estimate', () => {
    const safari = attractions['sir-bani-yas']?.find((attraction) => attraction.id === 'sby-arabian-wildlife');
    expect(safari).toMatchObject({ priceAED: 250, priceEstimated: true, booking: 'payment' });
  });
});
