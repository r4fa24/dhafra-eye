import type { TripPlan } from './planner';

export const demoRewardRules = { eligibleBooking: 50, verifiedAttendance: 100, startingPoints: 250 } as const;
export type PaymentStatus = 'Paid' | 'Free' | 'Registration only' | 'Not collected';
export const formatBookingStatus = (status: DemoBooking['status']) => status === 'Confirmed demo' ? 'Confirmed' : 'Cancelled';
export type DemoBooking = {
  reference: string;
  eventId: string;
  eventName: string;
  activityId: string;
  activityName: string;
  activityEndDate: string;
  date: string;
  visitors: number;
  visitorName: string;
  email: string;
  visitorType: 'Spectator' | 'Visitor registration' | 'Visitor';
  status: 'Confirmed demo' | 'Cancelled demo';
  rewardEligible: boolean;
  attendanceVerified: boolean;
  createdAt: string;
  totalAED: number | null;
  priceEstimated: boolean;
  paymentStatus: PaymentStatus;
  orderReference?: string;
  timeSlot?: string;
};
export type PassTransaction = { id: string; label: string; points: number; bookingReference: string; kind: 'booking' | 'attendance' | 'reversal' };
export type DemoData = {
  saved: string[];
  itinerary: boolean;
  trip: TripPlan | null;
  bookings: DemoBooking[];
  interests: string[];
  transactions: PassTransaction[];
};
export type BookingInput = Omit<DemoBooking, 'reference' | 'status' | 'attendanceVerified' | 'createdAt'>;
export const emptyDemoData: DemoData = { saved: [], itinerary: false, trip: null, bookings: [], interests: [], transactions: [] };
export const demoPoints = (data: Pick<DemoData, 'transactions'>) => demoRewardRules.startingPoints + data.transactions.reduce((sum, transaction) => sum + transaction.points, 0);

export function createBookingReference(existing: string[], year: number, random: () => number) {
  let reference = '';
  do reference = `DFE-${year}-${String(Math.floor(random() * 1_000_000)).padStart(6, '0')}`;
  while (existing.includes(reference));
  return reference;
}
export function makeDemoBooking(input: BookingInput, existing: DemoBooking[], now: Date, random: () => number): DemoBooking {
  return { ...input, reference: createBookingReference(existing.map((booking) => booking.reference), now.getUTCFullYear(), random), status: 'Confirmed demo', attendanceVerified: false, createdAt: now.toISOString() };
}
/** Creates several bookings with unique references, all sharing one order reference. */
export function makeOrderBookings(inputs: BookingInput[], existing: DemoBooking[], now: Date, random: () => number) {
  const orderReference = createBookingReference(existing.map((booking) => booking.orderReference ?? '').filter(Boolean), now.getUTCFullYear(), random).replace('DFE-', 'ORD-');
  const created: DemoBooking[] = [];
  for (const input of inputs) created.push(makeDemoBooking({ ...input, orderReference }, [...existing, ...created], now, random));
  return { orderReference, bookings: created };
}
export function addDemoBooking(data: DemoData, booking: DemoBooking): DemoData {
  const transactions = booking.rewardEligible ? [...data.transactions, { id: `booking-${booking.reference}`, label: `Eligible booking · ${booking.activityName}`, points: demoRewardRules.eligibleBooking, bookingReference: booking.reference, kind: 'booking' as const }] : data.transactions;
  return { ...data, bookings: [booking, ...data.bookings], transactions };
}
export function cancelDemoBooking(data: DemoData, reference: string): DemoData {
  const booking = data.bookings.find((item) => item.reference === reference);
  if (!booking || booking.status === 'Cancelled demo') return data;
  const reversals = data.transactions.filter((item) => item.bookingReference === reference && item.points > 0).filter((item) => !data.transactions.some((existing) => existing.id === `reversal-${item.id}`)).map((item): PassTransaction => ({ id: `reversal-${item.id}`, label: `Reversed reward · ${booking.activityName}`, points: -item.points, bookingReference: reference, kind: 'reversal' }));
  return { ...data, bookings: data.bookings.map((item) => item.reference === reference ? { ...item, status: 'Cancelled demo' } : item), transactions: [...data.transactions, ...reversals] };
}
export function verifyDemoAttendance(data: DemoData, reference: string): DemoData {
  const booking = data.bookings.find((item) => item.reference === reference);
  if (!booking || booking.status === 'Cancelled demo' || booking.attendanceVerified || !booking.rewardEligible) return data;
  return { ...data, bookings: data.bookings.map((item) => item.reference === reference ? { ...item, attendanceVerified: true } : item), transactions: [...data.transactions, { id: `attendance-${reference}`, label: `Verified attendance · ${booking.activityName}`, points: demoRewardRules.verifiedAttendance, bookingReference: reference, kind: 'attendance' }] };
}
export function readDemoData(raw: string | null): DemoData {
  if (!raw) return emptyDemoData;
  try {
    const value = JSON.parse(raw) as Partial<DemoData>;
    const bookings = Array.isArray(value.bookings) ? value.bookings as DemoBooking[] : [];
    return {
      saved: Array.isArray(value.saved) ? value.saved.filter((item): item is string => typeof item === 'string') : [],
      itinerary: value.itinerary === true || Boolean(value.trip),
      trip: value.trip && typeof value.trip === 'object' && value.trip.version === 1 && Array.isArray(value.trip.days) ? value.trip : null,
      bookings: bookings.map((booking) => ({ ...booking, totalAED: typeof booking.totalAED === 'number' ? booking.totalAED : null, priceEstimated: booking.priceEstimated === true, paymentStatus: booking.paymentStatus ?? 'Not collected' })),
      interests: Array.isArray(value.interests) ? value.interests.filter((item): item is string => typeof item === 'string') : [],
      transactions: Array.isArray(value.transactions) ? (value.transactions as PassTransaction[]).map((transaction) => ({ ...transaction, label: transaction.label.replace(/\b(?:demo|simulated)\b/gi, '').replace(/\s{2,}/g, ' ').replace(/\s·\s·/g, ' · ') })) : [],
    };
  } catch { return emptyDemoData; }
}
