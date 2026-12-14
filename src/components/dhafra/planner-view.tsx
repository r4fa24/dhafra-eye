import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Bookmark, CalendarDays, Check, CheckCircle2, MapPin, RefreshCw, Sparkles, Ticket, Users, Wallet, X } from 'lucide-react';
import { activityPriceLabel, formatAED, totalVisitors, type CatalogItem, type TripActivity, type TripPlan } from './planner';
import { useDemo } from './shared';
import { DemoTicket } from './events';
import { formatActivityDate } from './events-data';
import type { BookingInput, DemoBooking } from './demo';

const dateLabel = (date: string | null) => date ? formatActivityDate(date) : 'Flexible date';
const bookingLabel = (item: TripActivity) => item.booking === 'none' ? 'No booking required' : item.booking === 'payment' ? 'Booking & payment' : item.booking === 'registration' ? 'Registration available' : 'Booking information unavailable';

function PlannerBookingDialog({ plan, item, onClose }: { plan: TripPlan; item: TripActivity; onClose: () => void }) {
  const { createBooking, saveItinerary } = useDemo();
  const [visitorName, setVisitorName] = useState('');
  const [email, setEmail] = useState('');
  const [booking, setBooking] = useState<DemoBooking | null>(null);
  const visitors = totalVisitors(plan);
  const date = item.date ?? plan.arrival ?? 'tba';
  const paid = item.booking === 'payment';
  const amount = paid ? item.costAED : null;
  const valid = visitorName.trim().length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const confirm = () => {
    if (!valid) return;
    const input: BookingInput = {
      eventId: item.sourceId, eventName: item.eventName ?? item.location, activityId: item.activityId ?? item.sourceId,
      activityName: item.name, activityEndDate: item.endDate ?? item.date ?? 'tba', date, visitors,
      visitorName: visitorName.trim(), email: email.trim(), visitorType: item.sourceType === 'event' ? 'Spectator' : paid ? 'Visitor' : 'Visitor registration',
      rewardEligible: item.rewardEligible, totalAED: amount ?? null, priceEstimated: item.priceEstimated,
      paymentStatus: paid ? 'Paid' : item.priceAED === 0 ? 'Free' : 'Registration only',
    };
    setBooking(createBooking(input));
    saveItinerary(plan);
  };
  return <div className="modal-backdrop" onClick={onClose}><section className="booking-dialog planner-booking-dialog" role="dialog" aria-modal="true" aria-labelledby="planner-booking-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" aria-label="Close booking" onClick={onClose}><X size={22} /></button>{booking ? <><div className="booking-heading"><p className="eyebrow">BOOKING CONFIRMED</p><h2 id="planner-booking-title">You’re all set.</h2>{paid && amount !== null && <p>Payment confirmation · {formatAED(amount)} paid</p>}</div><DemoTicket booking={booking} /><div className="booking-actions"><Link to="/my-dhafra" search={{ tab: 'bookings' }} className="button primary" onClick={onClose}>View in My Dhafra <ArrowRight size={16} /></Link><button className="button outline" onClick={onClose}>Done</button></div></> : <><div className="booking-heading"><p className="eyebrow">{paid ? 'BOOKING & PAYMENT' : 'VISITOR REGISTRATION'}</p><h2 id="planner-booking-title">Review your booking.</h2><p>{item.name}</p></div><dl className="booking-summary"><div><dt>Experience</dt><dd>{item.name}</dd></div><div><dt>Date</dt><dd>{dateLabel(item.date ?? plan.arrival)}</dd></div><div><dt>Visitors</dt><dd>{plan.adults} adults{plan.children ? ` · ${plan.children} children` : ''}</dd></div><div><dt>Price</dt><dd>{amount !== null ? `${item.priceEstimated ? 'Estimated ' : ''}${formatAED(amount)} total` : item.priceNote}</dd></div></dl><div className="visitor-fields"><label>Full name<input autoComplete="name" value={visitorName} onChange={(event) => setVisitorName(event.target.value)} placeholder="Your full name" /></label><label>Email address<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></label></div><div className="booking-actions"><button className="button outline" onClick={onClose}>Back to itinerary</button><button className="button primary" disabled={!valid} onClick={confirm}>{paid && amount !== null ? `Pay ${formatAED(amount)} & confirm` : 'Confirm registration'} <Check size={16} /></button></div></>}</section></div>;
}

export function ItineraryView({ plan, onReplace, onSave, saved = false }: { plan: TripPlan; onReplace?: ((activityName: string) => void) | undefined; onSave?: (() => void) | undefined; saved?: boolean }) {
  const { bookings } = useDemo();
  const [selected, setSelected] = useState<TripActivity | null>(null);
  const visitors = totalVisitors(plan);
  const bookingFor = (item: TripActivity) => bookings.find((booking) => booking.activityId === (item.activityId ?? item.sourceId) && booking.status === 'Confirmed demo');
  return <div className="itinerary-result planner-result"><div className="itinerary-title"><span className="eyebrow">YOUR AL DHAFRA ITINERARY</span><h2>{plan.title}</h2><p>{plan.days.length} {plan.days.length === 1 ? 'day' : 'days'} · {plan.adults} {plan.adults === 1 ? 'adult' : 'adults'}{plan.children > 0 ? ` · ${plan.children} ${plan.children === 1 ? 'child' : 'children'}` : ''} · {plan.pace} pace</p><div className="trip-detail-chips">{plan.accommodation && <span>Staying around {plan.accommodation}</span>}<span>{plan.party === 'unspecified' ? `${visitors} visitors` : `${plan.party} trip`}</span>{plan.interests.slice(0, 3).map((interest) => <span key={interest}>{interest.replaceAll('-', ' ')}</span>)}</div></div><div className="planner-days">{plan.days.map((day, dayIndex) => <section className="planner-day" key={`${day.date}-${dayIndex}`}><div className="planner-day-heading"><div><span>DAY {String(dayIndex + 1).padStart(2, '0')}</span><h3>{day.title}</h3><p><CalendarDays size={14} />{dateLabel(day.date)}</p></div><div><strong>{formatAED(day.totalAED)}</strong><span>Known daily cost</span></div></div><div className="planner-periods">{day.activities.map((item) => {
    const existing = bookingFor(item);
    return <article className="planner-activity" key={`${item.key}-${item.period}`}><img src={item.image} alt={item.name} width="240" height="180" loading="lazy" /><div className="planner-activity-main"><span className="period-label">{item.period}</span><h4>{item.name}</h4><p className="location"><MapPin size={13} />{item.location}</p><p className="planner-description">{item.description}</p><div className="planner-tags"><span>{item.family ? 'Family suitable' : 'Adults 18+'}</span><span className={item.booking === 'unavailable' ? 'muted' : ''}>{existing ? `Booked · ${existing.reference}` : bookingLabel(item)}</span></div></div><div className="planner-activity-side"><strong>{activityPriceLabel(item)}</strong><span>{item.costAED !== null && item.costAED > 0 ? `${formatAED(item.costAED)} for ${visitors} visitors` : item.priceAED === null ? 'Not included in known costs' : 'AED 0'}</span><div>{item.booking !== 'none' && item.booking !== 'unavailable' && <button className="button primary" onClick={() => setSelected(item)}><Ticket size={14} />{existing ? 'Book again' : item.booking === 'payment' ? 'Book & pay' : 'Register'}</button>}{onReplace && <button className="text-link" onClick={() => onReplace(item.name)}><RefreshCw size={13} />Replace</button>}</div></div></article>;
  })}</div><p className="planner-travel-note">Stops are grouped by area to reduce backtracking. Exact travel distance and time depend on your starting point and chosen transport.</p></section>)}</div><div className="planner-total"><div><Wallet size={23} /><span>Total known activity cost<strong>{formatAED(plan.totalEstimatedAED)}</strong></span></div><div><span>{plan.budgetAED !== null ? `Budget ${formatAED(plan.budgetAED)} · ${plan.totalEstimatedAED <= plan.budgetAED ? 'within budget' : `${formatAED(plan.totalEstimatedAED - plan.budgetAED)} over budget`}` : 'Accommodation, transport and unknown prices excluded'}</span><small>Only activities with a known or clearly estimated amount are included.</small></div></div>{onSave && <div className="planner-save-actions"><button className="button primary" onClick={onSave}>{saved ? <CheckCircle2 size={17} /> : <Bookmark size={17} />}{saved ? 'Itinerary saved' : 'Approve & save itinerary'}</button>{saved && <Link to="/my-dhafra" search={{ tab: 'itineraries' }} className="text-link">View in My Dhafra <ArrowRight size={15} /></Link>}</div>}{selected && <PlannerBookingDialog plan={plan} item={selected} onClose={() => setSelected(null)} />}</div>;
}

function CatalogLink({ item }: { item: CatalogItem }) {
  if (item.sourceType === 'business') return <Link to="/explore/$id" params={{ id: item.sourceId }} className="text-link">Open business profile <ArrowUpRight size={14} /></Link>;
  if (item.sourceType === 'event') return item.activityId ? <Link to="/events/$id/activities/$activityId" params={{ id: item.sourceId, activityId: item.activityId }} className="text-link">View activity <ArrowUpRight size={14} /></Link> : <Link to="/events/$id" params={{ id: item.sourceId }} className="text-link">View event <ArrowUpRight size={14} /></Link>;
  return <Link to="/explore/$id" params={{ id: item.destinationId }} className="text-link">Explore destination <ArrowUpRight size={14} /></Link>;
}

export function CatalogSearchResults({ results }: { results: CatalogItem[] }) {
  return <div className="catalog-results">{results.length ? <div className="cards-grid">{results.map((item) => <article className="discovery-card" key={item.key}><div className="card-image"><img src={item.image} alt={item.name} width="600" height="420" loading="lazy" /><span className="image-tag">{item.sourceType}</span></div><div className="card-body"><h3>{item.name}</h3><p className="location"><MapPin size={13} />{item.location}</p><p className="event-card-description">{item.description}</p><p className="catalog-price">{activityPriceLabel(item)}</p><CatalogLink item={item} /></div></article>)}</div> : <div className="empty-state"><Sparkles /><h3>No matching discoveries.</h3><p>Try a place, event, activity or business name from Al Dhafra.</p></div>}</div>;
}
