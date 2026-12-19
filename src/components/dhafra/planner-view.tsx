import { useState } from 'react';
import { t, useLang } from './i18n';
import { Link } from '@tanstack/react-router';
import { ArrowDown, ArrowUp, ArrowRight, ArrowUpRight, Trash2, Bookmark, CalendarDays, Check, CheckCircle2, MapPin, RefreshCw, Sparkles, Ticket, Users, Wallet, X } from 'lucide-react';
import { activityPriceLabel, formatAED, totalVisitors, type CatalogItem, type TripActivity, type TripPlan } from './planner';
import { useDemo } from './shared';
import { DemoTicket } from './events';
import { formatActivityDate } from './events-data';
import type { BookingInput, DemoBooking } from './demo';

export function translateTravel(note: string | undefined) {
  if (!note) return '';
  const hop = note.match(/^From (.+?): (.+?)\. Stops within (.+?) are usually under 30 min apart\.$/);
  if (hop) return t('From {from}: {hop}. Stops within {to} are usually under 30 min apart.', { from: t(hop[1]), hop: t(hop[2]), to: t(hop[3]) });
  const local = note.match(/^Stops within (.+?) are usually under 30 min apart by road\.$/);
  if (local) return t('Stops within {to} are usually under 30 min apart by road.', { to: t(local[1]) });
  return t(note);
}
const dateLabel = (date: string | null) => date ? formatActivityDate(date) : 'Flexible date';
const bookingLabel = (item: TripActivity) => item.booking === 'none' ? t('No booking required') : item.booking === 'payment' ? t('Booking & payment') : item.booking === 'registration' ? t('Registration available') : 'Booking information unavailable';

function PlannerBookingDialog({ plan, item, onClose }: { plan: TripPlan; item: TripActivity; onClose: () => void }) { useLang();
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
  return <div className="modal-backdrop" onClick={onClose}><section className="booking-dialog planner-booking-dialog" role="dialog" aria-modal="true" aria-labelledby="planner-booking-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" aria-label={t('Close booking')} onClick={onClose}><X size={22} /></button>{booking ? <><div className="booking-heading"><p className="eyebrow">{t('BOOKING CONFIRMED')}</p><h2 id="planner-booking-title">{t('You’re all set.')}</h2>{paid && amount !== null && <p>{t('Payment confirmation · {amount} paid', { amount: formatAED(amount) })}</p>}</div><DemoTicket booking={booking} /><div className="booking-actions"><Link to="/visitor/my-dhafra" search={{ tab: 'bookings' }} className="button primary" onClick={onClose}>{t('View in My Dhafra')} <ArrowRight size={16} /></Link><button className="button outline" onClick={onClose}>{t('Done')}</button></div></> : <><div className="booking-heading"><p className="eyebrow">{paid ? t('BOOKING & PAYMENT') : t('VISITOR REGISTRATION')}</p><h2 id="planner-booking-title">{t('Review your booking.')}</h2><p>{t(item.name)}</p></div><dl className="booking-summary"><div><dt>{t('Experience')}</dt><dd>{t(item.name)}</dd></div><div><dt>{t('Date')}</dt><dd>{dateLabel(item.date ?? plan.arrival)}</dd></div><div><dt>{t('Visitors')}</dt><dd>{plan.adults} adults{plan.children ? ` · ${plan.children} children` : ''}</dd></div><div><dt>{t('Price')}</dt><dd>{amount !== null ? `${item.priceEstimated ? t('Estimated ') : ''}${formatAED(amount)} total` : item.priceNote}</dd></div></dl><div className="visitor-fields"><label>{t('Full name')}<input autoComplete="name" value={visitorName} onChange={(event) => setVisitorName(event.target.value)} placeholder={t('Your full name')} /></label><label>{t('Email address')}<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={t('you@example.com')} /></label></div><div className="booking-actions"><button className="button outline" onClick={onClose}>{t('Back to itinerary')}</button><button className="button primary" disabled={!valid} onClick={confirm}>{paid && amount !== null ? `Pay ${formatAED(amount)} & confirm` : t('Confirm registration')} <Check size={16} /></button></div></>}</section></div>;
}

export function ItineraryView({ plan, onReplace, onSave, onRemove, onMove, onConfirm, saved = false }: { plan: TripPlan; onReplace?: ((activityName: string) => void) | undefined; onSave?: (() => void) | undefined; onRemove?: ((dayIndex: number, activityIndex: number) => void) | undefined; onMove?: ((dayIndex: number, activityIndex: number, direction: -1 | 1) => void) | undefined; onConfirm?: (() => void) | undefined; saved?: boolean }) { useLang();
  const { bookings } = useDemo();
  const [selected, setSelected] = useState<TripActivity | null>(null);
  const visitors = totalVisitors(plan);
  const bookingFor = (item: TripActivity) => bookings.find((booking) => booking.activityId === (item.activityId ?? item.sourceId) && booking.status === 'Confirmed demo');
  return <div className="itinerary-result planner-result"><div className="itinerary-title"><span className="eyebrow">{t('YOUR AL DHAFRA ITINERARY')}</span><h2>{t(plan.title)}</h2><p>{plan.days.length} {plan.days.length === 1 ? t('day') : t('days')} · {plan.adults} {plan.adults === 1 ? t('adult') : t('adults')}{plan.children > 0 ? ` · ${plan.children} ${plan.children === 1 ? t('child') : t('children')}` : ''} · {plan.pace} pace</p><div className="trip-detail-chips">{plan.accommodation && <span>Staying around {plan.accommodation}</span>}<span>{plan.party === 'unspecified' ? `${visitors} visitors` : `${plan.party} trip`}</span>{plan.interests.slice(0, 3).map((interest) => <span key={interest}>{interest.replaceAll('-', ' ')}</span>)}</div></div><div className="planner-days">{plan.days.map((day, dayIndex) => <section className="planner-day" key={`${t(day.date)}-${dayIndex}`}><div className="planner-day-heading"><div><span>DAY {String(dayIndex + 1).padStart(2, '0')}</span><h3>{t(day.title)}</h3><p><CalendarDays size={14} />{dateLabel(day.date)}</p></div><div><strong>{formatAED(day.totalAED)}</strong><span>{t('Known daily cost')}</span></div></div><div className="planner-periods">{day.activities.map((item, activityIndex) => {
    const existing = bookingFor(item);
    return <article className="planner-activity" key={`${item.key}-${t(item.period)}`}><img src={item.image} alt={t(item.name)} width="240" height="180" loading="lazy" /><div className="planner-activity-main"><span className="period-label">{t(item.period)}</span><h4>{t(item.name)}</h4><p className="location"><MapPin size={13} />{t(item.location)}</p><p className="planner-description">{t(item.description)}</p><div className="planner-tags"><span>{item.family ? t('Family suitable') : t('Adults 18+')}</span><span className={item.booking === 'unavailable' ? 'muted' : ''}>{existing ? `Booked · ${existing.reference}` : bookingLabel(item)}</span></div></div><div className="planner-activity-side"><strong>{activityPriceLabel(item)}</strong><span>{item.costAED !== null && item.costAED > 0 ? `${formatAED(item.costAED)} for ${visitors} visitors` : item.priceAED === null ? t('Not included in known costs') : 'AED 0'}</span><div>{item.booking !== 'none' && item.booking !== 'unavailable' && <button className="button primary" onClick={() => setSelected(item)}><Ticket size={14} />{existing ? t('Book again') : item.booking === 'payment' ? t('Book & pay') : 'Register'}</button>}{onReplace && <button className="text-link" onClick={() => onReplace(item.name)}><RefreshCw size={13} />{t('Replace')}</button>}{(onMove || onRemove) && <span className="activity-edit-controls">{onMove && <><button aria-label={`Move ${t(item.name)} earlier`} disabled={activityIndex === 0} onClick={() => onMove(dayIndex, activityIndex, -1)}><ArrowUp size={13} /></button><button aria-label={`Move ${t(item.name)} later`} disabled={activityIndex === day.activities.length - 1} onClick={() => onMove(dayIndex, activityIndex, 1)}><ArrowDown size={13} /></button></>}{onRemove && <button aria-label={`Remove ${t(item.name)}`} onClick={() => onRemove(dayIndex, activityIndex)}><Trash2 size={13} /></button>}</span>}</div></div></article>;
  })}</div><p className="planner-travel-note">{t('Estimated travel:')} {translateTravel(day.travelNote) || t('Stops are grouped by area to reduce backtracking.')} {t('Times are approximate and depend on your starting point.')}</p></section>)}</div><div className="planner-total"><div><Wallet size={23} /><span>{t('Total known activity cost')}<strong>{formatAED(plan.totalEstimatedAED)}</strong></span></div><div><span>{plan.budgetAED !== null ? `Budget ${formatAED(plan.budgetAED)} · ${plan.totalEstimatedAED <= plan.budgetAED ? 'within budget' : `${formatAED(plan.totalEstimatedAED - plan.budgetAED)} over budget`}` : t('Accommodation, transport and unknown prices excluded')}</span><small>{t('Only activities with a known or clearly estimated amount are included.')}</small></div></div>{plan.confirmedAt && <div className="planner-save-actions"><span className="confirmed-banner"><CheckCircle2 size={16} />Confirmed{plan.orderReference ? ` · Order ${plan.orderReference}` : ''}</span></div>}{onConfirm && !plan.confirmedAt && <div className="planner-save-actions"><button className="button primary" onClick={onConfirm}><CheckCircle2 size={17} />{t('Confirm Itinerary')}</button>{onSave && <button className="text-link" onClick={onSave}>{saved ? t('Draft saved') : t('Save as draft')}</button>}</div>}{!onConfirm && onSave && <div className="planner-save-actions"><button className="button primary" onClick={onSave}>{saved ? <CheckCircle2 size={17} /> : <Bookmark size={17} />}{saved ? t('Itinerary saved') : t('Approve & save itinerary')}</button>{saved && <Link to="/visitor/my-dhafra" search={{ tab: 'itineraries' }} className="text-link">{t('View in My Dhafra')} <ArrowRight size={15} /></Link>}</div>}{selected && <PlannerBookingDialog plan={plan} item={selected} onClose={() => setSelected(null)} />}</div>;
}

function CatalogLink({ item }: { item: CatalogItem }) { useLang();
  if (item.sourceType === 'business') return <Link to="/visitor/explore/$id" params={{ id: item.sourceId }} className="text-link">{t('Open business profile')} <ArrowUpRight size={14} /></Link>;
  if (item.sourceType === 'event') return item.activityId ? <Link to="/visitor/events/$id/activities/$activityId" params={{ id: item.sourceId, activityId: item.activityId }} className="text-link">{t('View activity')} <ArrowUpRight size={14} /></Link> : <Link to="/visitor/events/$id" params={{ id: item.sourceId }} className="text-link">{t('View event')} <ArrowUpRight size={14} /></Link>;
  return <Link to="/visitor/explore/$id" params={{ id: item.destinationId }} className="text-link">{t('Explore destination')} <ArrowUpRight size={14} /></Link>;
}

export function CatalogSearchResults({ results }: { results: CatalogItem[] }) { useLang();
  return <div className="catalog-results">{results.length ? <div className="cards-grid">{results.map((item) => <article className="discovery-card" key={item.key}><div className="card-image"><img src={item.image} alt={t(item.name)} width="600" height="420" loading="lazy" /><span className="image-tag">{item.sourceType}</span></div><div className="card-body"><h3>{t(item.name)}</h3><p className="location"><MapPin size={13} />{t(item.location)}</p><p className="event-card-description">{t(item.description)}</p><p className="catalog-price">{activityPriceLabel(item)}</p><CatalogLink item={item} /></div></article>)}</div> : <div className="empty-state"><Sparkles /><h3>{t('No matching discoveries.')}</h3><p>{t('Try a place, event, activity or business name from Al Dhafra.')}</p></div>}</div>;
}
