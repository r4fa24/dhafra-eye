import { afterEach, describe, expect, it } from 'vitest';
import { applyListings } from '../components/dhafra/catalog-store';
import { businessProfiles } from '../components/dhafra/discovery-data';
import { events } from '../components/dhafra/events-data';
import { isValidMobile, DEMO_ACCOUNT_NAME } from '../components/dhafra/uae-pass';
import { safeEqual } from '../lib/admin.server';
import { t } from '../components/dhafra/i18n';

afterEach(() => applyListings([]));
describe('Administrator catalogue changes', () => {
  it('hides a deactivated business from the visitor directory and restores it when reactivated', () => {
    const id = businessProfiles[0]!.id;
    applyListings([{ kind: 'business', id, data: {}, active: false }]);
    expect(businessProfiles.some((item) => item.id === id)).toBe(false);
    applyListings([{ kind: 'business', id, data: {}, active: true }]);
    expect(businessProfiles.some((item) => item.id === id)).toBe(true);
  });
  it('adds a new business and edits an existing event', () => {
    applyListings([{ kind: 'business', id: 'new-cafe', data: { name: 'New Café', category: 'Food & drink', hours: '8am–10pm' }, active: true }, { kind: 'event', id: events[0]!.id, data: { name: 'Renamed event' }, active: true }]);
    expect(businessProfiles.find((item) => item.id === 'new-cafe')).toMatchObject({ name: 'New Café', hours: '8am–10pm' });
    expect(events[0]!.name).toBe('Renamed event');
  });
  it('unpublishes an event without touching other events', () => {
    const count = events.length; const id = events[1]!.id;
    applyListings([{ kind: 'event', id, data: {}, active: false }]);
    expect(events).toHaveLength(count - 1);
  });
});
describe('Sign-in rules', () => {
  it('accepts 7–12 digit mobile numbers only', () => { expect(isValidMobile('501234567')).toBe(true); expect(isValidMobile('123')).toBe(false); expect(isValidMobile('50abc4567')).toBe(false); });
  it('always signs the visitor in as Rafa in the prototype', () => { expect(DEMO_ACCOUNT_NAME).toBe('Rafa'); });
  it('compares the administrator code exactly', () => { expect(safeEqual('abc123', 'abc123')).toBe(true); expect(safeEqual('abc123', 'abc124')).toBe(false); expect(safeEqual('abc', 'abc123')).toBe(false); });
  it('falls back to English text when no translation exists', () => { expect(t('Untranslated sentence here')).toBe('Untranslated sentence here'); });
});
