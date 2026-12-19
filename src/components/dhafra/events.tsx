import { useState } from 'react';
import { t, useLang } from './i18n';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, CalendarDays, Check, CheckCircle2, ExternalLink, Eye, MapPin, QrCode, ShieldCheck, Sparkles, Ticket, Users, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { bookingOptions, formatActivityDate, getActivityStatus, getEventStatus, statusLabel, type EventActivity, type EventItem } from './events-data';
import { demoRewardRules, formatBookingStatus, type BookingInput, type DemoBooking } from './demo';
import { useDemo } from './shared';

export function StatusBadge({ status }: { status: ReturnType<typeof getEventStatus> }) { useLang();
  return <span className={`status-badge status-${status}`}>{statusLabel(status)}</span>;
}

export function EventCard({ item }: { item: EventItem }) { useLang();
  const { saved, toggle } = useDemo();
  const isSaved = saved.includes(item.id);
  return <article className="discovery-card event-card">
    <div className="card-image"><Link to="/visitor/events/$id" params={{ id: item.id }} aria-label={`View ${t(item.name)}`}><img src={item.image} alt={t(item.name)} width="700" height="460" loading="lazy" /></Link><span className="image-tag">{item.category[0]}</span><button className={`save-button ${isSaved ? 'is-saved' : ''}`} aria-label={`${isSaved ? 'Unsave' : 'Save'} ${t(item.name)}`} onClick={() => toggle(item.id)}><Bookmark size={17} fill={isSaved ? 'currentColor' : 'none'} /></button></div>
    <div className="card-body"><div className="event-card-meta"><StatusBadge status={getEventStatus(item)} /><span>{item.featured ? t('Featured festival') : t('Al Dhafra events')}</span></div><p className="event-date"><CalendarDays size={13} />{t(item.date)}</p><Link to="/visitor/events/$id" params={{ id: item.id }}><h3>{t(item.name)}<ArrowUpRight size={18} /></h3></Link><p className="location"><MapPin size={13} />{t(item.location)}</p><p className="event-card-description">{t(item.description)}</p><div className="audience-tags">{item.audienceLabels.slice(0, 3).map((label) => <span key={label}>{t(label)}</span>)}</div><Link to="/visitor/events/$id" params={{ id: item.id }} className="text-link event-details-link">{t('View details')} <ArrowRight size={15} /></Link></div>
  </article>;
}

function AudienceInformation({ item }: { item: Pick<EventItem, 'attend' | 'watch' | 'participate' | 'age' | 'ticketing'> }) { useLang();
  return <section className="audience-information" id="plan-your-visit"><div className="section-heading"><div><p className="eyebrow">{t('KNOW BEFORE YOU GO')}</p><h2>{t('Attend, watch or participate.')}</h2><p className="section-description">{t('Spectator access never implies competition eligibility.')}</p></div></div><div className="audience-info-grid">
    <div><Users size={20} /><h3>{t('Who can attend?')}</h3><p>{t(item.attend)}</p></div>
    <div><Eye size={20} /><h3>{t('Who can watch?')}</h3><p>{t(item.watch)}</p></div>
    <div><ShieldCheck size={20} /><h3>{t('Who can participate?')}</h3><p>{t(item.participate)}</p></div>
  </div><div className="access-notes"><p><strong>{t('Age restrictions')}</strong>{t(item.age)}</p><p><strong>{t('Tickets & registration')}</strong>{t(item.ticketing)}</p></div></section>;
}

function ActivityAudience({ activity }: { activity: EventActivity }) { useLang();
  return <div className="activity-audience-grid"><div><Eye size={18} /><strong>{t('Watching')}</strong><p>{t(activity.watch)}</p></div><div><ShieldCheck size={18} /><strong>{t('Participating')}</strong><p>{t(activity.participate)}</p></div><div><Users size={18} /><strong>{t('Age restrictions')}</strong><p>{t(activity.age)}</p></div><div><Ticket size={18} /><strong>{t('Tickets & registration')}</strong><p>{t(activity.access)}</p></div></div>;
}

export function EventDetail({ item }: { item: EventItem }) { useLang();
  const { saved, toggle, interests, toggleInterest } = useDemo();
  const isSaved = saved.includes(item.id);
  const options = bookingOptions(item);
  return <main className="container detail-page event-detail-page">
    <Link to="/visitor/events" className="text-link"><ArrowLeft size={15} /> {t('Back to events')}</Link>
    <div className="event-cover"><img className="detail-photo" src={item.image} alt={t(item.name)} width="1400" height="760" fetchPriority="high" /><StatusBadge status={getEventStatus(item)} /></div>
    <div className="detail-grid"><div><p className="eyebrow">{item.category.join(' · ')}</p><h1>{t(item.name)}</h1><p className="location"><MapPin size={16} />{t(item.location)}</p><p className="event-detail-date"><CalendarDays size={17} />{t(item.date)}</p>{item.organiser && <p className="event-organiser">Organised by {t(item.organiser)}</p>}<p className="detail-description">{t(item.description)}</p><div className="audience-tags">{item.audienceLabels.map((label) => <span key={label}>{t(label)}</span>)}</div>{item.facts && <ul className="event-facts">{item.facts.map((fact) => <li key={fact}><Check size={15} />{fact}</li>)}</ul>}</div>
      <aside className="detail-aside"><p className="eyebrow">{t('YOUR VISIT')}</p><h3>{t('Make it part of your story.')}</h3><p>{t('Choose an activity, review your visit details and keep your confirmation in My Dhafra.')}</p><button className={`button ${isSaved ? 'primary' : 'outline'}`} onClick={() => toggle(item.id)}><Bookmark size={17} fill={isSaved ? 'currentColor' : 'none'} />{isSaved ? t('Event saved') : t('Save event')}</button>{options.length > 0 ? <BookingButton event={item} /> : item.status !== 'seasonal' && <p className="aside-footnote">{t('This edition has ended. Booking is unavailable.')}</p>}{item.status === 'seasonal' && <button className={`button ${interests.includes(item.id) ? 'primary' : 'outline'}`} onClick={() => toggleInterest(item.id)}><Sparkles size={17} />{interests.includes(item.id) ? t('Interest registered') : t('Register interest')}</button>}{item.id === '20th-al-dhafra-festival' && <a href="#plan-your-visit" className="button outline"><MapPin size={17} />{t('Plan your visit')}</a>}{item.officialLinks?.map((link) => <a key={link.url} className="button outline" href={link.url} target="_blank" rel="noreferrer">{t(link.label)}<ExternalLink size={15} /></a>)}</aside>
    </div>
    {item.stages && <section className="festival-programme"><div className="section-heading"><div><p className="eyebrow">{t('THE FESTIVAL JOURNEY')}</p><h2>{t('Stages across the season.')}</h2><p className="section-description">{t('Al Ain stages belong to the wider festival, but are outside Al Dhafra.')}</p></div></div><div className="stage-list">{item.stages.map((stage) => <article key={stage.id} className={`stage-row ${stage.region === 'Al Ain Region' ? 'outside-region' : ''}`}><div><StatusBadge status={getActivityStatus(stage)} /><h3>{t(stage.name)}</h3><p>{t(stage.date)}</p></div><div><span className="region-label">{stage.region}</span><p><MapPin size={13} />{t(stage.location)}</p></div></article>)}</div></section>}
    {item.activities && item.activities.length > 0 && <section className="festival-programme"><div className="section-heading"><div><p className="eyebrow">{t('DISCOVER THE PROGRAMME')}</p><h2>{item.id === '20th-al-dhafra-festival' ? t('Finale activities.') : t('Festival activities.')}</h2><p className="section-description">{t('Each activity has its own dates, audience and participation information.')}</p></div></div><div className="activity-list">{item.activities.map((activity) => <article className="activity-row" key={activity.id}><div className="activity-date-block"><CalendarDays size={18} /><strong>{t(activity.date)}</strong><StatusBadge status={getActivityStatus(activity)} /></div><div><h3>{t(activity.name)}</h3><p><Eye size={14} />{t(activity.watch)}</p><p><ShieldCheck size={14} />{t(activity.participate)}</p></div><Link to="/visitor/events/$id/activities/$activityId" params={{ id: item.id, activityId: activity.id }} className="button outline">{t('Activity details')} <ArrowRight size={15} /></Link></article>)}</div></section>}
    <AudienceInformation item={item} />
  </main>;
}

export function ActivityDetail({ event, activity }: { event: EventItem; activity: EventActivity }) { useLang();
  return <main className="container detail-page event-detail-page"><Link to="/visitor/events/$id" params={{ id: event.id }} className="text-link"><ArrowLeft size={15} /> Back to {t(event.name)}</Link><div className="event-cover"><img className="detail-photo" src={event.image} alt={`${t(event.name)} cover`} width="1400" height="760" fetchPriority="high" /><StatusBadge status={getActivityStatus(activity)} /></div><div className="detail-grid"><div><p className="eyebrow">{t(event.name)} · {t('ACTIVITY')}</p><h1>{t(activity.name)}</h1><p className="location"><MapPin size={16} />{t(event.location)}</p><p className="event-detail-date"><CalendarDays size={17} />{t(activity.date)}</p>{activity.description && <p className="detail-description">{t(activity.description)}</p>}<div className="audience-tags">{activity.audiences.map((audience) => <span key={audience}>{t(audience)}</span>)}</div></div><aside className="detail-aside"><p className="eyebrow">{t('CHOOSE YOUR EXPERIENCE')}</p><h3>{t('Watch, attend or participate?')}</h3><p>{t('Review the activity rules before choosing an action.')}</p>{bookingOptions(event).some((option) => option.activity.id === activity.id) && <BookingButton event={event} activity={activity} />}{activity.officialUrl && <a href={activity.officialUrl} target="_blank" rel="noreferrer" className="button primary">{t('Book on Official Website')} <ExternalLink size={15} /></a>}<Link to="/visitor/events/$id" params={{ id: event.id }} className="button outline">{t('Full festival programme')} <ArrowRight size={15} /></Link></aside></div><section className="audience-information"><div className="section-heading"><div><p className="eyebrow">{t('ACTIVITY INFORMATION')}</p><h2>{t('What to expect.')}</h2></div></div><ActivityAudience activity={activity} /></section></main>;
}

export function BookingButton({ event, activity }: { event: EventItem; activity?: EventActivity | undefined }) { useLang();
  const [open, setOpen] = useState(false);
  return <><button className="button primary" onClick={() => setOpen(true)}><Ticket size={17} />{event.status === 'seasonal' ? t('Register now') : t('Book now')}</button>{open && <BookingDialog event={event} activity={activity} onClose={() => setOpen(false)} />}</>;
}

function BookingDialog({ event, activity, onClose }: { event: EventItem; activity?: EventActivity | undefined; onClose: () => void }) { useLang();
  const { createBooking } = useDemo();
  const options = bookingOptions(event);
  const registration = options[0]?.registration === true;
  const [activityId, setActivityId] = useState(activity?.id ?? (options.length === 1 ? options[0]!.activity.id : ''));
  const option = options.find((item) => item.activity.id === activityId);
  const selected = option?.activity;
  const [date, setDate] = useState(registration ? 'tba' : '');
  const [visitors, setVisitors] = useState(1);
  const [visitorName, setVisitorName] = useState('');
  const [email, setEmail] = useState('');
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState<DemoBooking | null>(null);
  const detailsValid = visitorName.trim().length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const canContinue = step === 1 ? Boolean(selected && date) : step === 2 ? detailsValid : true;
  const confirmBooking = () => {
    if (!selected) return;
    const input: BookingInput = {
      eventId: event.id, eventName: event.name, activityId: selected.id, activityName: selected.name,
      activityEndDate: selected.endDate || 'tba', date, visitors, visitorName: visitorName.trim(), email: email.trim(),
      visitorType: registration ? 'Visitor registration' : 'Spectator', rewardEligible: selected.rewardEligible === true,
      totalAED: null, priceEstimated: false, paymentStatus: registration ? 'Registration only' : 'Not collected',
    };
    setBooking(createBooking(input));
    setStep(4);
  };
  return <div className="modal-backdrop booking-backdrop" onClick={onClose}><section className="booking-dialog" role="dialog" aria-modal="true" aria-labelledby="booking-title" onClick={(click) => click.stopPropagation()}><button className="modal-close" aria-label={t('Close booking')} onClick={onClose}><X size={22} /></button><div className="booking-heading"><p className="eyebrow">{registration ? t('VISITOR REGISTRATION') : t('EVENT BOOKING')}</p><h2 id="booking-title">{step === 4 ? t('Your booking is confirmed.') : t('Plan your event experience.')}</h2><p>{t(event.name)}</p></div>{step < 4 && <div className="booking-progress" aria-label={t('Booking step {step} of 3', { step })}>{[1, 2, 3].map((number) => <span key={number} className={number <= step ? 'complete' : ''}>{number < step ? <Check size={12} /> : number}</span>)}</div>}
    <div className="booking-content">
      {step === 1 && <div className="booking-step"><h3>{t('1. Booking details')}</h3><p>{t('Choose your experience, date and party size.')}</p><label>{t('Event activity')}<select value={activityId} onChange={(change) => { setActivityId(change.target.value); setDate(registration ? 'tba' : ''); }}><option value="">{t('Choose an activity')}</option>{options.map((item) => <option key={item.activity.id} value={item.activity.id}>{t(item.activity.name)} · {t(item.activity.date)}</option>)}</select></label>{option && <><label>{t('Date or session')}<select value={date} onChange={(change) => setDate(change.target.value)}><option value="">{t('Choose a date')}</option>{option.dates.map((dateOption) => <option key={dateOption} value={dateOption}>{formatActivityDate(dateOption)}</option>)}</select></label><label>{t('Number of visitors')}<select value={visitors} onChange={(change) => setVisitors(Number(change.target.value))}>{[1, 2, 3, 4, 5, 6].map((count) => <option key={count} value={count}>{count} {count === 1 ? t('visitor') : t('visitors')}</option>)}</select></label></>}</div>}
      {step === 2 && <div className="booking-step"><h3>{t('2. Visitor information')}</h3><p>{t('Add the details to show on your confirmation.')}</p><label>{t('Full name')}<input autoComplete="name" value={visitorName} onChange={(change) => setVisitorName(change.target.value)} placeholder={t('Your full name')} /></label><label>{t('Email address')}<input type="email" autoComplete="email" value={email} onChange={(change) => setEmail(change.target.value)} placeholder={t('you@example.com')} /></label></div>}
      {step === 3 && selected && <div className="booking-step"><h3>{t('3. Review and confirm')}</h3><dl className="booking-summary"><div><dt>{t('Event')}</dt><dd>{t(event.name)}</dd></div><div><dt>{t('Activity')}</dt><dd>{t(selected.name)}</dd></div><div><dt>{t('Date')}</dt><dd>{formatActivityDate(date)}</dd></div><div><dt>{t('Visitors')}</dt><dd>{visitors}</dd></div><div><dt>{t('Visitor type')}</dt><dd>{registration ? t('Visitor registration') : 'Spectator'}</dd></div><div><dt>{t('Price')}</dt><dd>{t('Price information unavailable · no payment collected')}</dd></div></dl>{selected.rewardEligible && <p className="reward-rule"><Sparkles size={17} />{t('Eligible booking: +{n} points.', { n: demoRewardRules.eligibleBooking })}</p>}</div>}
      {step === 4 && booking && <DemoTicket booking={booking} />}
    </div>
    {step < 4 && <div className="booking-actions">{step > 1 ? <button className="button outline" onClick={() => setStep((current) => current - 1)}>{t('Back')}</button> : <span />}{step < 3 ? <button className="button primary" disabled={!canContinue} onClick={() => canContinue && setStep((current) => current + 1)}>{t('Continue')} <ArrowRight size={16} /></button> : <button className="button primary" onClick={confirmBooking}>{registration ? t('Complete registration') : t('Confirm booking')} <Check size={16} /></button>}</div>}{step === 4 && <div className="booking-actions"><Link to="/visitor/my-dhafra" search={{ tab: 'bookings' }} className="button primary" onClick={onClose}>{t('View in My Dhafra')} <ArrowRight size={16} /></Link><button className="button outline" onClick={onClose}>{t('Done')}</button></div>}
  </section></div>;
}

export function DemoTicket({ booking }: { booking: DemoBooking }) { useLang();
  return <div className="demo-ticket"><div className="ticket-main"><div><p className="eyebrow">{t('DHAFRA EYE · DIGITAL TICKET')}</p><h3>{t(booking.eventName)}</h3><p className="ticket-activity">{t(booking.activityName)}</p><dl><div><dt>{t('Date')}</dt><dd>{formatActivityDate(booking.date)}</dd></div><div><dt>{t('Visitors')}</dt><dd>{booking.visitors}</dd></div><div><dt>{t('Visitor')}</dt><dd>{booking.visitorName}</dd></div><div><dt>{t('Type')}</dt><dd>{t(booking.visitorType)}</dd></div>{booking.timeSlot && <div><dt>{t('Time')}</dt><dd>{booking.timeSlot}</dd></div>}{booking.orderReference && <div><dt>{t('Order')}</dt><dd>{booking.orderReference}</dd></div>}<div><dt>{t('Payment')}</dt><dd>{booking.totalAED !== null && booking.paymentStatus === 'Paid' ? `AED ${booking.totalAED} · Paid` : booking.paymentStatus}</dd></div></dl></div><div className="ticket-qr"><QRCodeSVG value={booking.reference} size={142} level="M" marginSize={2} title={`Booking reference ${booking.reference}`} /><span>{t('Booking reference')}</span></div></div><div className="ticket-footer"><span><small>{t('Booking reference')}</small><strong>{booking.reference}</strong></span><span className={booking.status === 'Cancelled demo' ? 'cancelled-text' : ''}><small>{t('Booking status')}</small><strong>{formatBookingStatus(booking.status)}</strong></span></div></div>;
}

export function BookingsPanel() { useLang();
  const { bookings, cancelBooking, verifyAttendance } = useDemo();
  const [selectedReference, setSelectedReference] = useState('');
  const selected = bookings.find((booking) => booking.reference === selectedReference);
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = bookings.filter((booking) => booking.status === 'Confirmed demo' && booking.activityEndDate >= today);
  const past = bookings.filter((booking) => !upcoming.includes(booking));
  const renderBooking = (booking: DemoBooking) => <article className="booking-row" key={booking.reference}><div className="booking-row-title"><span className="demo-label">{formatBookingStatus(booking.status)}</span><h3>{t(booking.activityName)}</h3><p>{t(booking.eventName)}</p></div><div className="booking-row-details"><p><CalendarDays size={14} />{formatActivityDate(booking.date)}</p><p><Users size={14} />{booking.visitors} {booking.visitors === 1 ? t('visitor') : t('visitors')}</p><p><QrCode size={14} />{booking.reference}</p>{booking.orderReference && <p>Order {booking.orderReference}</p>}<p><Ticket size={14} />{booking.paymentStatus === 'Paid' && booking.totalAED !== null ? `AED ${booking.totalAED} · Paid` : booking.paymentStatus}</p></div><div className="booking-row-actions"><button className="button outline" onClick={() => setSelectedReference(booking.reference)}><QrCode size={15} />{t('View ticket')}</button>{booking.rewardEligible && !booking.attendanceVerified && booking.status === 'Confirmed demo' && <button className="button outline" onClick={() => verifyAttendance(booking.reference)}><Sparkles size={15} />{t('Verify attendance')}</button>}{booking.attendanceVerified && booking.status === 'Confirmed demo' && <span className="points-earned"><Check size={14} />{t('Attendance verified')}</span>}{booking.status === 'Confirmed demo' && <button className="text-link cancel-link" onClick={() => cancelBooking(booking.reference)}>{t('Cancel booking')}</button>}</div></article>;
  return <section className="bookings-area"><div className="section-heading"><div><p className="eyebrow">{t('YOUR EVENT PLANS')}</p><h2>{t('Event bookings.')}</h2><p className="section-description">{t('Review visitor details, payment confirmations and digital tickets.')}</p></div><Link to="/visitor/events" className="text-link">{t('Discover events')} <ArrowRight size={15} /></Link></div>{!bookings.length ? <div className="empty-state"><Ticket /><h3>{t('Your tickets will appear here.')}</h3><p>{t('Choose an event activity or book through your itinerary.')}</p><Link to="/visitor/events" className="button outline">{t('Explore events')}</Link></div> : <><h3 className="booking-group-title">{t('Upcoming bookings')} <span>{upcoming.length}</span></h3>{upcoming.length ? upcoming.map(renderBooking) : <p className="booking-empty-line">{t('No upcoming bookings.')}</p>}<h3 className="booking-group-title">{t('Past & cancelled bookings')} <span>{past.length}</span></h3>{past.length ? past.map(renderBooking) : <p className="booking-empty-line">{t('No past or cancelled bookings.')}</p>}</>}{selected && <div className="modal-backdrop" onClick={() => setSelectedReference('')}><section className="ticket-dialog" role="dialog" aria-modal="true" aria-label={t('Digital ticket')} onClick={(click) => click.stopPropagation()}><button className="modal-close" aria-label={t('Close ticket')} onClick={() => setSelectedReference('')}><X size={22} /></button><DemoTicket booking={selected} /></section></div>}</section>;
}
