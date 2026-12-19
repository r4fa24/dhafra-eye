import { useEffect, useState } from 'react';
import { t, useLang } from './i18n';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, CreditCard, Info, Loader2, Lock, QrCode, Ticket, Wallet } from 'lucide-react';
import { buildCheckout, formatAED, type CheckoutLine, type TripPlan } from './planner';
import { useDemo } from './shared';
import { DemoTicket } from './events';
import { formatActivityDate } from './events-data';
import { useUaePassDemo } from './uae-pass';
import { trackEvent } from './analytics';
import type { BookingInput, DemoBooking } from './demo';

type Stage = 'review' | 'processing' | 'done';
const methods = [{ id: 'wallet', label: 'Dhafra demo wallet', note: 'Fictional balance for this preview' }, { id: 'card', label: 'Demo card •••• 0000', note: 'Fictional card — no details requested' }] as const;
const lineDate = (line: CheckoutLine, plan: TripPlan) => line.item.date ?? plan.days[line.dayIndex]?.date ?? null;

function LineRow({ line, plan, value }: { line: CheckoutLine; plan: TripPlan; value: string }) { useLang();
  const date = lineDate(line, plan);
  return <li className="checkout-line"><div><strong>{t(line.item.name)}</strong><small>Day {line.dayIndex + 1} · {date ? formatActivityDate(date) : t('Flexible date')} · {t(line.item.period)}</small></div><span className="checkout-qty">× {line.quantity}</span><span className="checkout-amount">{t(value)}</span></li>;
}

export function CheckoutView({ plan, onBack, onComplete }: { plan: TripPlan; onBack: () => void; onComplete: (plan: TripPlan) => void }) { useLang();
  const { createOrder, saveItinerary } = useDemo();
  const [uaeUser] = useUaePassDemo();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [method, setMethod] = useState<(typeof methods)[number]['id']>('wallet');
  const [stage, setStage] = useState<Stage>('review');
  const [order, setOrder] = useState<{ orderReference: string; bookings: DemoBooking[] } | null>(null);
  const [openTicket, setOpenTicket] = useState('');
  useEffect(() => { if (uaeUser && !name) setName(uaeUser); }, [uaeUser, name]);
  const checkout = buildCheckout(plan);
  const registrations = checkout.free.filter((line) => line.item.booking === 'registration');
  const ticketed = [...checkout.paid, ...registrations];
  const valid = name.trim().length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const mustPay = checkout.totalAED > 0;

  useEffect(() => {
    if (stage !== 'processing') return;
    const timer = window.setTimeout(() => {
      const inputs: BookingInput[] = ticketed.map((line) => {
        const date = lineDate(line, plan) ?? 'tba';
        const paid = line.item.booking === 'payment';
        return {
          eventId: line.item.sourceId, eventName: line.item.eventName ?? line.item.location, activityId: line.item.activityId ?? line.item.sourceId,
          activityName: line.item.name, activityEndDate: line.item.endDate ?? date, date, visitors: line.quantity, visitorName: name.trim(), email: email.trim(),
          visitorType: line.item.sourceType === 'event' ? 'Spectator' : paid ? 'Visitor' : 'Visitor registration', rewardEligible: line.item.rewardEligible,
          totalAED: paid ? line.subtotalAED : null, priceEstimated: line.item.priceEstimated, paymentStatus: paid ? 'Paid' : 'Registration only', timeSlot: line.item.period,
        };
      });
      const created = createOrder(inputs);
      for (const booking of created.bookings) trackEvent('booking_created', 'activity', booking.activityId);
      const confirmed: TripPlan = { ...plan, confirmedAt: new Date().toISOString(), orderReference: created.orderReference };
      saveItinerary(confirmed);
      setOrder(created);
      setStage('done');
      onComplete(confirmed);
    }, 1800);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  if (stage === 'processing') return <section className="checkout-panel checkout-processing" aria-live="polite"><Loader2 className="spin" size={38} /><h2>{mustPay ? t('Processing payment…') : t('Confirming bookings…')}</h2><p>{mustPay ? `Authorising ${formatAED(checkout.totalAED)} with ${methods.find((m) => m.id === method)?.label}.` : t('Confirming your registrations.')}</p><small><Lock size={12} /> {t('Simulated transaction — no money is charged.')}</small></section>;

  if (stage === 'done' && order) return <section className="checkout-panel"><div className="checkout-success"><CheckCircle2 size={40} /><p className="eyebrow">{mustPay ? t('PAYMENT SUCCESSFUL') : t('BOOKING CONFIRMED')}</p><h2>{t('Your Al Dhafra trip is confirmed.')}</h2><p>{t('Order reference')} <strong>{order.orderReference}</strong>{mustPay && <> · {checkout.estimated ? t('Estimated ') : ''}{formatAED(checkout.totalAED)} paid (simulated)</>}</p></div><h3 className="checkout-subtitle">{t('Your tickets')} <span>{order.bookings.length}</span></h3>{order.bookings.length ? <ul className="checkout-tickets">{order.bookings.map((booking) => <li key={booking.reference}><div className="checkout-ticket-row"><span><Ticket size={15} /><strong>{t(booking.activityName)}</strong><small>{booking.reference} · {booking.visitors} {booking.visitors === 1 ? t('ticket') : t('tickets')}</small></span><button className="button outline" onClick={() => setOpenTicket(openTicket === booking.reference ? '' : booking.reference)}><QrCode size={14} />{openTicket === booking.reference ? t('Hide ticket') : t('View ticket')}</button></div>{openTicket === booking.reference && <DemoTicket booking={booking} />}</li>)}</ul> : <p className="booking-empty-line">{t('No activities in this itinerary need tickets.')}</p>}<div className="booking-actions"><Link to="/visitor/my-dhafra" search={{ tab: 'bookings' }} className="button primary">{t('My tickets in My Dhafra')} <ArrowRight size={16} /></Link><Link to="/visitor/my-dhafra" search={{ tab: 'itineraries' }} className="button outline">{t('Saved itinerary')}</Link></div></section>;

  return <section className="checkout-panel" aria-labelledby="checkout-title"><button className="text-link" onClick={onBack}><ArrowLeft size={14} />{t('Back to itinerary')}</button><p className="eyebrow">{t('CHECKOUT')}</p><h2 id="checkout-title">{t('Review and pay.')}</h2><p className="checkout-intro">{plan.days.length} days · {checkout.quantity} {checkout.quantity === 1 ? t('visitor') : t('visitors')} ({plan.adults} adults{plan.children ? `, ${plan.children} children` : ''}). Ticket quantities follow your party size.</p>
    <h3 className="checkout-subtitle">{t('Tickets to pay')} <span>{checkout.paid.length}</span></h3>{checkout.paid.length ? <ul className="checkout-lines">{checkout.paid.map((line) => <LineRow key={line.item.key} line={line} plan={plan} value={`${line.item.priceEstimated ? t('Est. ') : ''}${formatAED(line.unitAED ?? 0)} each · ${formatAED(line.subtotalAED ?? 0)}`} />)}</ul> : <p className="booking-empty-line">{t('No paid tickets in this itinerary.')}</p>}
    <h3 className="checkout-subtitle">{t('Free & registration')} <span>{checkout.free.length}</span></h3>{checkout.free.length ? <ul className="checkout-lines">{checkout.free.map((line) => <LineRow key={line.item.key} line={line} plan={plan} value={line.item.booking === 'registration' ? t('Free registration · ticket issued') : t('Free · no ticket needed')} />)}</ul> : <p className="booking-empty-line">{t('None.')}</p>}
    {checkout.needsConfirmation.length > 0 && <><h3 className="checkout-subtitle">{t('Price to be confirmed')} <span>{checkout.needsConfirmation.length}</span></h3><ul className="checkout-lines">{checkout.needsConfirmation.map((line) => <LineRow key={line.item.key} line={line} plan={plan} value="Not charged · confirm with provider" />)}</ul></>}
    {checkout.onSite.length > 0 && <><h3 className="checkout-subtitle">Pay on site (estimates) <span>{checkout.onSite.length}</span></h3><ul className="checkout-lines">{checkout.onSite.map((line) => <LineRow key={line.item.key} line={line} plan={plan} value={t('About {amount} · not charged now', { amount: formatAED(line.subtotalAED ?? 0) })} />)}</ul></>}
    <div className="checkout-total"><span>Total due now{checkout.estimated && <small>{t('Includes estimated prices')}</small>}</span><strong>{formatAED(checkout.totalAED)}</strong></div>
    <div className="visitor-fields checkout-fields"><label>{t('Lead visitor name')}<input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder={t('Your full name')} /></label><label>{t('Email for tickets')}<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={t('you@example.com')} /></label></div>
    {mustPay && <fieldset className="payment-methods"><legend>{t('Payment method')}</legend>{methods.map((item) => <label key={item.id} className={method === item.id ? 'selected' : ''}><input type="radio" name="payment-method" checked={method === item.id} onChange={() => setMethod(item.id)} />{item.id === 'wallet' ? <Wallet size={18} /> : <CreditCard size={18} />}<span>{t(item.label)}<small>{t(item.note)}</small></span>{method === item.id && <Check size={16} />}</label>)}</fieldset>}
    <p className="checkout-notice"><Info size={14} />{t('This is a simulated transaction. No card or bank details are collected and no money is charged.')}</p>
    <div className="booking-actions"><button className="button outline" onClick={onBack}>{t('Edit itinerary')}</button><button className="button primary pay-now" disabled={!valid} onClick={() => setStage('processing')}>{mustPay ? t('Pay Now · {amount}', { amount: formatAED(checkout.totalAED) }) : t('Confirm bookings')} <Lock size={15} /></button></div></section>;
}
