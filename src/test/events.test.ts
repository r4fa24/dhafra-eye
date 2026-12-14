import { describe, it, expect } from 'vitest';
import { events, filterEvents, getEventStatus, getEventById } from '../components/dhafra/events-data';
import { addDemoBooking, cancelDemoBooking, createBookingReference, demoPoints, emptyDemoData, makeDemoBooking, readDemoData, verifyDemoAttendance, type BookingInput } from '../components/dhafra/demo';

const input: BookingInput = { eventId: 'liwa-international-festival-2027', eventName: 'Liwa International Festival 2027', activityId: 'nitro-circus', activityName: 'Nitro Circus', activityEndDate: '2026-12-20', date: '2026-12-19', visitors: 2, visitorName: 'Test Visitor', email: 't@example.com', visitorType: 'Spectator', rewardEligible: true };

describe('Event catalogue rules', () => {
  it('calculates status from verified dates', () => {
    const liwa = getEventById('liwa-international-festival-2027')!;
    expect(getEventStatus(liwa, '2026-12-14')).toBe('happening');
    expect(getEventStatus(liwa, '2026-12-01')).toBe('upcoming');
    expect(getEventStatus(liwa, '2027-01-03')).toBe('past');
  });
  it('never shows unannounced events as upcoming', () => {
    const tba = events.filter(e => e.date === 'Dates to be announced');
    expect(tba.length).toBe(7);
    expect(tba.every(e => getEventStatus(e, '2026-12-14') === 'seasonal')).toBe(true);
    expect(filterEvents(events, '', 'All', 'Upcoming', 'All', '2026-12-14')).toEqual([]);
  });
  it('keeps Sweihan and Razeen marked as Al Ain Region stages', () => {
    const stages = getEventById('20th-al-dhafra-festival')!.stages!;
    expect(stages.filter(s => s.region === 'Al Ain Region').map(s => s.name)).toEqual(['Sweihan Mazayna', 'Razeen Mazayna']);
  });
  it('offers no demo booking for Al Dhafra Festival competitions', () => {
    expect(getEventById('20th-al-dhafra-festival')!.activities!.some(a => a.demoBookable)).toBe(false);
  });
  it('combines search, category and audience filters', () => {
    expect(filterEvents(events, 'dalma', 'Festivals & Heritage', 'All', 'All').map(e => e.id)).toEqual(['historic-dalma-race-festival']);
    expect(filterEvents(events, '', 'All', 'All', 'Adult-Only').map(e => e.id)).toEqual(['20th-al-dhafra-festival']);
  });
});

describe('Demo bookings and rewards', () => {
  it('creates unique references in the DFE-YYYY-NNNNNN format', () => {
    let n = 0; const seq = [0.008421, 0.008421, 0.5];
    const ref = createBookingReference(['DFE-2026-008421'], 2026, () => seq[n++]!);
    expect(ref).toBe('DFE-2026-500000');
  });
  it('awards 50 points for an eligible booking and 100 for verified attendance, reversing on cancel', () => {
    const b = makeDemoBooking(input, [], new Date('2026-12-14T10:00:00Z'), () => 0.1);
    let d = addDemoBooking(emptyDemoData, b);
    expect(demoPoints(d)).toBe(300);
    d = verifyDemoAttendance(d, b.reference); d = verifyDemoAttendance(d, b.reference);
    expect(demoPoints(d)).toBe(400);
    d = cancelDemoBooking(d, b.reference);
    expect(demoPoints(d)).toBe(250);
    expect(d.bookings[0]!.status).toBe('Cancelled demo');
  });
  it('does not award points for ineligible bookings', () => {
    const b = makeDemoBooking({ ...input, rewardEligible: false }, [], new Date(), () => 0.2);
    const d = verifyDemoAttendance(addDemoBooking(emptyDemoData, b), b.reference);
    expect(demoPoints(d)).toBe(250);
  });
  it('restores persisted data and tolerates corrupt storage', () => {
    const b = makeDemoBooking(input, [], new Date(), () => 0.3);
    const d = addDemoBooking({ ...emptyDemoData, saved: ['liwa-dates-festival'] }, b);
    expect(readDemoData(JSON.stringify(d))).toEqual(d);
    expect(readDemoData('{bad')).toEqual(emptyDemoData);
  });
});
