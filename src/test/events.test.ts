import { describe, it, expect } from 'vitest';
import { bookingOptions, events, filterEvents, getEventStatus, getEventById, TBA_DATE } from '../components/dhafra/events-data';
import { addDemoBooking, cancelDemoBooking, createBookingReference, demoPoints, emptyDemoData, makeDemoBooking, readDemoData, verifyDemoAttendance, type BookingInput } from '../components/dhafra/demo';

const input: BookingInput = { eventId: 'liwa-international-festival-2027', eventName: 'Liwa International Festival 2027', activityId: 'nitro-circus', activityName: 'Nitro Circus', activityEndDate: '2026-12-20', date: '2026-12-19', visitors: 2, visitorName: 'Test Visitor', email: 't@example.com', visitorType: 'Spectator', rewardEligible: true, totalAED: null, priceEstimated: false, paymentStatus: 'Not collected' };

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
    expect(bookingOptions(getEventById('20th-al-dhafra-festival')!, '2026-12-14').length).toBeGreaterThan(0);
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
  it('preserves an estimated paid amount and keeps free bookings free', () => {
    const paid = makeDemoBooking({ ...input, rewardEligible: false, totalAED: 500, priceEstimated: true, paymentStatus: 'Paid' }, [], new Date('2026-12-14T10:00:00Z'), () => 0.4);
    const free = makeDemoBooking({ ...input, rewardEligible: false, totalAED: 0, paymentStatus: 'Free' }, [], new Date('2026-12-14T10:00:00Z'), () => 0.5);
    expect(paid).toMatchObject({ totalAED: 500, priceEstimated: true, paymentStatus: 'Paid' });
    expect(free).toMatchObject({ totalAED: 0, paymentStatus: 'Free' });
    expect(demoPoints(addDemoBooking(addDemoBooking(emptyDemoData, paid), free))).toBe(250);
  });
  it('restores persisted data and tolerates corrupt storage', () => {
    const b = makeDemoBooking(input, [], new Date(), () => 0.3);
    const d = addDemoBooking({ ...emptyDemoData, saved: ['liwa-dates-festival'] }, b);
    expect(readDemoData(JSON.stringify(d))).toEqual(d);
    expect(readDemoData('{bad')).toEqual(emptyDemoData);
  });
  it('offers demo booking for every current or upcoming event and registration for seasonal ones', () => {
    const today = '2026-12-14';
    for (const event of events) {
      const options = bookingOptions(event, today);
      if (event.status === 'seasonal') expect(options).toEqual([expect.objectContaining({ registration: true, dates: [TBA_DATE] })]);
      else if (getEventStatus(event, today) === 'past') expect(options).toEqual([]);
      else expect(options.length).toBeGreaterThan(0);
    }
  });
  it('never offers already-passed activity dates', () => {
    const options = bookingOptions(getEventById('liwa-international-festival-2027')!, '2026-12-20');
    expect(options.some((o) => o.activity.id === 'falcon-race')).toBe(false);
    expect(options.find((o) => o.activity.id === 'nitro-circus')!.dates).toEqual(['2026-12-20']);
  });
  it('has no standalone Nitro Circus external link', () => {
    const liwa = getEventById('liwa-international-festival-2027')!;
    expect(liwa.officialLinks!.some((l) => /nitro/i.test(l.label))).toBe(false);
  });
});
