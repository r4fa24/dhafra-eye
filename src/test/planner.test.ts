import { describe, expect, it } from 'vitest';
import { applyItineraryEdit, buildItinerary, fallbackIntent, makeEmptyIntent, reconcileIntent, searchCatalog, type ConciergeIntent } from '../components/dhafra/planner';

const fixedNow = new Date('2026-12-14T10:00:00Z');
const planWith = (values: Partial<ConciergeIntent>) => buildItinerary({ ...makeEmptyIntent(), ...values }, '2026-12-14', fixedNow);
const editWith = (values: Partial<ConciergeIntent>): ConciergeIntent => ({ ...makeEmptyIntent(), action: 'edit', ...values });

describe('Catalogue-grounded travel planning', () => {
  it('uses the confirmed AED 250 safari estimate per visitor and calculates two visitors as AED 500', () => {
    const plan = planWith({ regions: ['sir-bani-yas'], days: 1, adults: 2, children: 0, interests: ['wildlife'], party: 'friends' });
    const safari = plan.days.flatMap((day) => day.activities).find((item) => item.sourceId === 'sby-arabian-wildlife');
    expect(safari).toMatchObject({ booking: 'payment', priceAED: 250, priceEstimated: true, costAED: 500 });
    expect(plan.totalEstimatedAED).toBe(500);
  });
  it('keeps free attractions at AED 0 and does not turn them into paid bookings', () => {
    const plan = planWith({ regions: ['mirfa'], days: 1, adults: 3, children: 0, interests: ['coast'], party: 'family' });
    const beach = plan.days.flatMap((day) => day.activities).find((item) => item.sourceId === 'mirfa-beach');
    expect(beach).toMatchObject({ booking: 'none', priceAED: 0, costAED: 0 });
    expect(plan.days[0]?.activities.some((item) => item.booking === 'payment')).toBe(false);
    expect(plan.totalEstimatedAED).toBe(0);
  });
  it('makes the paid first day cheaper and recalculates AED 500 to AED 0', () => {
    const plan = planWith({ regions: ['sir-bani-yas'], days: 2, adults: 2, children: 0, interests: ['wildlife'] });
    expect(plan.days[0]?.totalAED).toBe(500);
    const updated = applyItineraryEdit(plan, editWith({ edit: 'cheaper', day: 1 }), '2026-12-14');
    expect(updated.days[0]?.totalAED).toBe(0);
    expect(updated.days[0]?.activities.some((item) => item.sourceId === 'sby-arabian-wildlife')).toBe(false);
    expect(updated.totalEstimatedAED).toBe(0);
  });
  it('adds a restaurant to an existing day without restarting the itinerary', () => {
    const plan = planWith({ regions: ['liwa'], days: 2, adults: 2, children: 0, interests: ['heritage'] });
    const updated = applyItineraryEdit(plan, editWith({ edit: 'add-restaurant', day: 2 }), '2026-12-14');
    expect(updated.id).toBe(plan.id);
    expect(updated.days[1]?.activities.at(-1)).toMatchObject({ sourceId: 'palm-table', sourceType: 'business' });
    expect(updated.totalEstimatedAED).toBe(90);
  });
  it('removes festival-only scheduling while retaining other discoveries', () => {
    const plan = planWith({ regions: ['liwa'], days: 2, adults: 2, children: 0, interests: ['festivals', 'dates'], arrival: '2026-12-18', departure: '2026-12-19' });
    const updated = applyItineraryEdit(plan, editWith({ edit: 'less-festival' }), '2026-12-14');
    expect(updated.days.flatMap((day) => day.activities).some((item) => item.sourceType === 'event')).toBe(false);
    expect(updated.days.flatMap((day) => day.activities).length).toBeGreaterThan(0);
  });
  it('enforces a clear cheaper-day request even when the language action is empty', () => {
    const detected = fallbackIntent('Make the first day cheaper', true);
    const resolved = reconcileIntent({ ...makeEmptyIntent(), action: 'none', response: 'I’ll revise day one.' }, detected, true);
    expect(resolved).toMatchObject({ action: 'edit', edit: 'cheaper', day: 1 });
  });
  it('finds Khalas Corner through concierge catalogue search', () => {
    const results = searchCatalog('Khalas Corner', '2026-12-14');
    expect(results[0]).toMatchObject({ sourceId: 'khalas-corner', sourceType: 'business' });
  });
  it('extracts visitor count, budget, pace and party from a short fallback message', () => {
    const intent = fallbackIntent('2-day Liwa trip for 2 adults and 1 child, budget AED 1200, relaxed family pace', false);
    expect(intent).toMatchObject({ days: 2, adults: 2, children: 1, budgetAED: 1200, pace: 'relaxed', party: 'family', regions: ['liwa'] });
  });
});
