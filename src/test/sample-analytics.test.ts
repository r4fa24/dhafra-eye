import { describe, expect, it } from 'vitest';
import { buildSampleAnalytics, daysBetween, sampleActiveUsers } from '../components/admin/sample-analytics';
const catalog = { destinations: [{ id: 'liwa', name: 'Liwa' }, { id: 'delma', name: 'Delma' }], attractions: { liwa: [{ id: 'a', name: 'A' }] }, businesses: [{ id: 'b', name: 'B', category: 'Food' }], events: [{ id: 'e', name: 'E' }] };
describe('Sample dashboard analytics', () => {
  it('shows 1,248 active users for the last 7 days', () => { expect(sampleActiveUsers(7)).toBe(1248); expect(buildSampleAnalytics('2026-12-08', '2026-12-14', catalog).activeUsers).toBe(1248); });
  it('counts inclusive days in a range', () => { expect(daysBetween('2026-12-14', '2026-12-14')).toBe(1); expect(daysBetween('2026-11-15', '2026-12-14')).toBe(30); });
  it('is deterministic and ranks Liwa above Delma', () => {
    const a = buildSampleAnalytics('2026-12-08', '2026-12-14', catalog); const b = buildSampleAnalytics('2026-12-08', '2026-12-14', catalog);
    expect(a).toEqual(b); expect(a.destinationInterest[0]?.id).toBe('liwa');
  });
});
