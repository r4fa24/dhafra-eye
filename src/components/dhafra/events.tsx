import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, CalendarDays, Check, CheckCircle2, ExternalLink, Eye, Info, MapPin, QrCode, ShieldCheck, Sparkles, Ticket, Users, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { bookingOptions, formatActivityDate, getActivityStatus, getEventStatus, statusLabel, type EventActivity, type EventItem } from './events-data';
import { demoRewardRules, type BookingInput, type DemoBooking } from './demo';
import { useDemo } from './shared';

export function StatusBadge({ status }: { status: ReturnType<typeof getEventStatus> }) {
  return <span className={`status-badge status-${status}`}>{statusLabel(status)}</span>;
}

export function EventCard({ item }: { item: EventItem }) {
  const { saved, toggle } = useDemo();
  const isSaved = saved.includes(item.id);
  return <article className="discovery-card event-card">
    <div className="card-image"><Link to="/events/$id" params={{ id: item.id }} aria-label={`View ${item.name}`}><img src={item.image} alt={item.name} width="700" height="460" loading="lazy" /></Link><span className="image-tag">{item.category[0]}</span><button className={`save-button ${isSaved ? 'is-saved' : ''}`} aria-label={`${isSaved ? 'Unsave' : 'Save'} ${item.name}`} onClick={() => toggle(item.id)}><Bookmark size={17} fill={isSaved ? 'currentColor' : 'none'} /></button></div>
    <div className="card-body"><div className="event-card-meta"><StatusBadge status={getEventStatus(item)} /><span>{item.featured ? 'Featured festival' : 'Al Dhafra events'}</span></div><p className="event-date"><CalendarDays size={13} />{item.date}</p><Link to="/events/$id" params={{ id: item.id }}><h3>{item.name}<ArrowUpRight size={18} /></h3></Link><p className="location"><MapPin size={13} />{item.location}</p><p className="event-card-description">{item.description}</p><div className="audience-tags">{item.audienceLabels.slice(0, 3).map((label) => <span key={label}>{label}</span>)}</div><Link to="/events/$id" params={{ id: item.id }} className="text-link event-details-link">View details <ArrowRight size={15} /></Link></div>
  </article>;
}

function AudienceInformation({ item }: { item: Pick<EventItem, 'attend' | 'watch' | 'participate' | 'age' | 'ticketing'> }) {
  return <section className="audience-information" id="plan-your-visit"><div className="section-heading"><div><p className="eyebrow">KNOW BEFORE YOU GO</p><h2>Attend, watch or participate.</h2><p className="section-description">Spectator access never implies competition eligibility.</p></div></div><div className="audience-info-grid">
    <div><Users size={20} /><h3>Who can attend?</h3><p>{item.attend}</p></div>
    <div><Eye size={20} /><h3>Who can watch?</h3><p>{item.watch}</p></div>
    <div><ShieldCheck size={20} /><h3>Who can participate?</h3><p>{item.participate}</p></div>
  </div><div className="access-notes"><p><strong>Age restrictions</strong>{item.age}</p><p><strong>Tickets & registration</strong>{item.ticketing}</p></div></section>;
}

function ActivityAudience({ activity }: { activity: EventActivity }) {
  return <div className="activity-audience-grid"><div><Eye size={18} /><strong>Watching</strong><p>{activity.watch}</p></div><div><ShieldCheck size={18} /><strong>Participating</strong><p>{activity.participate}</p></div><div><Users size={18} /><strong>Age restrictions</strong><p>{activity.age}</p></div><div><Ticket size={18} /><strong>Tickets & registration</strong><p>{activity.access}</p></div></div>;
}

export function EventDetail({ item }: { item: EventItem }) {
  const { saved, toggle, interests, toggleInterest } = useDemo();
  const isSaved = saved.includes(item.id);
  const options = bookingOptions(item);
  return <main className="container detail-page event-detail-page">
    <Link to="/events" className="text-link"><ArrowLeft size={15} /> Back to events</Link>
    <div className="event-cover"><img className="detail-photo" src={item.image} alt={item.name} width="1400" height="760" fetchPriority="high" /><StatusBadge status={getEventStatus(item)} /></div>
    <div className="detail-grid"><div><p className="eyebrow">{item.category.join(' · ')}</p><h1>{item.name}</h1><p className="location"><MapPin size={16} />{item.location}</p><p className="event-detail-date"><CalendarDays size={17} />{item.date}</p>{item.organiser && <p className="event-organiser">Organised by {item.organiser}</p>}<p className="detail-description">{item.description}</p><div className="audience-tags">{item.audienceLabels.map((label) => <span key={label}>{label}</span>)}</div>{item.facts && <ul className="event-facts">{item.facts.map((fact) => <li key={fact}><Check size={15} />{fact}</li>)}</ul>}</div>
      <aside className="detail-aside"><p className="eyebrow">YOUR VISIT</p><h3>Make it part of your story.</h3><p>Verified event information is shown separately from optional demonstration actions.</p><button className={`button ${isSaved ? 'primary' : 'outline'}`} onClick={() => toggle(item.id)}><Bookmark size={17} fill={isSaved ? 'currentColor' : 'none'} />{isSaved ? 'Event saved' : 'Save event'}</button>{options.length > 0 ? <DemoBookingButton event={item} /> : item.status !== 'seasonal' && <p className="aside-footnote">This edition has ended. Demo booking is unavailable.</p>}{item.status === 'seasonal' && <button className={`button ${interests.includes(item.id) ? 'primary' : 'outline'}`} onClick={() => toggleInterest(item.id)}><Sparkles size={17} />{interests.includes(item.id) ? 'Interest registered · demo' : 'Register interest · demo'}</button>}{item.id === '20th-al-dhafra-festival' && <a href="#plan-your-visit" className="button outline"><MapPin size={17} />Plan your visit</a>}{item.officialLinks?.map((link) => <a key={link.url} className="button outline" href={link.url} target="_blank" rel="noreferrer">{link.label}<ExternalLink size={15} /></a>)}<small className="aside-footnote">No real booking, availability or reward transaction is created on this website.</small></aside>
    </div>
    {item.stages && <section className="festival-programme"><div className="section-heading"><div><p className="eyebrow">THE FESTIVAL JOURNEY</p><h2>Stages across the season.</h2><p className="section-description">Al Ain stages belong to the wider festival, but are outside Al Dhafra.</p></div></div><div className="stage-list">{item.stages.map((stage) => <article key={stage.id} className={`stage-row ${stage.region === 'Al Ain Region' ? 'outside-region' : ''}`}><div><StatusBadge status={getActivityStatus(stage)} /><h3>{stage.name}</h3><p>{stage.date}</p></div><div><span className="region-label">{stage.region}</span><p><MapPin size={13} />{stage.location}</p></div></article>)}</div></section>}
    {item.activities && item.activities.length > 0 && <section className="festival-programme"><div className="section-heading"><div><p className="eyebrow">DISCOVER THE PROGRAMME</p><h2>{item.id === '20th-al-dhafra-festival' ? 'Finale activities.' : 'Festival activities.'}</h2><p className="section-description">Each activity has its own dates, audience and participation information.</p></div></div><div className="activity-list">{item.activities.map((activity) => <article className="activity-row" key={activity.id}><div className="activity-date-block"><CalendarDays size={18} /><strong>{activity.date}</strong><StatusBadge status={getActivityStatus(activity)} /></div><div><h3>{activity.name}</h3><p><Eye size={14} />{activity.watch}</p><p><ShieldCheck size={14} />{activity.participate}</p></div><Link to="/events/$id/activities/$activityId" params={{ id: item.id, activityId: activity.id }} className="button outline">Activity details <ArrowRight size={15} /></Link></article>)}</div></section>}
    <AudienceInformation item={item} />
    <p className="notice">Event information follows the supplied verified catalogue. Photography is illustrative. Demo bookings, tickets, attendance and rewards are not connected to event organisers.</p>
  </main>;
}

export function ActivityDetail({ event, activity }: { event: EventItem; activity: EventActivity }) {
  return <main className="container detail-page event-detail-page"><Link to="/events/$id" params={{ id: event.id }} className="text-link"><ArrowLeft size={15} /> Back to {event.name}</Link><div className="event-cover"><img className="detail-photo" src={event.image} alt={`${event.name} — illustrative cover`} width="1400" height="760" fetchPriority="high" /><StatusBadge status={getActivityStatus(activity)} /></div><div className="detail-grid"><div><p className="eyebrow">{event.name} · ACTIVITY</p><h1>{activity.name}</h1><p className="location"><MapPin size={16} />{event.location}</p><p className="event-detail-date"><CalendarDays size={17} />{activity.date}</p>{activity.description && <p className="detail-description">{activity.description}</p>}<div className="audience-tags">{activity.audiences.map((audience) => <span key={audience}>{audience}</span>)}</div></div><aside className="detail-aside"><p className="eyebrow">CHOOSE YOUR EXPERIENCE</p><h3>Watch, attend or participate?</h3><p>Review the activity rules before choosing an action.</p>{bookingOptions(event).some((o) => o.activity.id === activity.id) && <DemoBookingButton event={event} activity={activity} />}{activity.officialUrl && <a href={activity.officialUrl} target="_blank" rel="noreferrer" className="button primary">Book on Official Website <ExternalLink size={15} /></a>}<Link to="/events/$id" params={{ id: event.id }} className="button outline">Full festival programme <ArrowRight size={15} /></Link></aside></div><section className="audience-information"><div className="section-heading"><div><p className="eyebrow">ACTIVITY INFORMATION</p><h2>What to expect.</h2></div></div><ActivityAudience activity={activity} /></section><p className="notice">Visitor demo bookings are for spectators only. No competitor or performer registration is offered.</p></main>;
}

export function DemoBookingButton({ event, activity }: { event: EventItem; activity?: EventActivity | undefined }) {
  const [open, setOpen] = useState(false);
  return <><button className="button primary" onClick={() => setOpen(true)}><Ticket size={17} />{event.status === 'seasonal' ? 'Register now · demo' : activity ? 'Book demo ticket' : 'Book demo tickets'}</button>{open && <BookingDialog event={event} activity={activity} onClose={() => setOpen(false)} />}</>;
}

function BookingDialog({ event, activity, onClose }: { event: EventItem; activity?: EventActivity | undefined; onClose: () => void }) {
  const { createBooking } = useDemo();
  const options = bookingOptions(event);
  const registration = options[0]?.registration === true;
  const preset = activity?.id ?? (options.length === 1 ? options[0]!.activity.id : '');
  const [step, setStep] = useState(preset ? 2 : 1);
  const [activityId, setActivityId] = useState(preset);
  const option = options.find((item) => item.activity.id === activityId);
  const selected = option?.activity;
  const [date, setDate] = useState(registration ? 'tba' : '');
  const [visitors, setVisitors] = useState(1);
  const [visitorName, setVisitorName] = useState('');
  const [email, setEmail] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [booking, setBooking] = useState<DemoBooking | null>(null);
  const detailsValid = visitorName.trim().length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && visitors >= 1 && visitors <= 6;
  const canContinue = step === 1 ? Boolean(selected) : step === 2 ? Boolean(date) : step === 3 ? detailsValid : true;
  const next = () => { if (canContinue) setStep((current) => Math.min(6, current + 1)); };
  const confirmBooking = () => {
    if (!selected || !confirmed) return;
    const input: BookingInput = { eventId: event.id, eventName: event.name, activityId: selected.id, activityName: selected.name, activityEndDate: selected.endDate || 'tba', date, visitors, visitorName: visitorName.trim(), email: email.trim(), visitorType: registration ? 'Visitor registration' : 'Spectator', rewardEligible: selected.rewardEligible === true };
    setBooking(createBooking(input));
    setStep(7);
  };
  return <div className="modal-backdrop booking-backdrop" onClick={onClose}><section className="booking-dialog" role="dialog" aria-modal="true" aria-labelledby="booking-title" onClick={(click) => click.stopPropagation()}><button className="modal-close" aria-label="Close demo booking" onClick={onClose}><X size={22} /></button><div className="booking-heading"><p className="eyebrow">{registration ? 'SIMULATED REGISTRATION' : 'SIMULATED SPECTATOR BOOKING'}</p><h2 id="booking-title">{step === 7 ? 'Your digital demo ticket.' : 'Plan your event experience.'}</h2><p>{event.name}</p></div><div className="booking-progress" aria-label={`Booking step ${step} of 7`}>{[1, 2, 3, 4, 5, 6, 7].map((number) => <span key={number} className={number <= step ? 'complete' : ''}>{number < step ? <Check size={12} /> : number}</span>)}</div>
    <div className="booking-content">
      {step === 1 && <div className="booking-step"><h3>1. Select experience</h3><p>Choose any listed activity with upcoming verified dates.</p><label>Event activity<select value={activityId} onChange={(change) => { setActivityId(change.target.value); setDate(''); }}><option value="">Choose an activity</option>{options.map((o) => <option key={o.activity.id} value={o.activity.id}>{o.activity.name} · {o.activity.date}</option>)}</select></label></div>}
      {step === 2 && option && <div className="booking-step"><h3>2. Choose date/session</h3><p>{registration ? 'Dates have not been announced. This demo registration uses a labelled placeholder date.' : 'Only the supplied verified dates that have not passed are available. No session times have been verified.'}</p><div className="date-options">{option.dates.map((option) => <label key={option} className={date === option ? 'selected' : ''}><input type="radio" name="booking-date" value={option} checked={date === option} onChange={() => setDate(option)} /><CalendarDays size={18} /><span>{formatActivityDate(option)}</span><CheckCircle2 size={17} /></label>)}</div></div>}
      {step === 3 && <div className="booking-step"><h3>3. Visitor information</h3><p>Stored only in this browser for your demo ticket. No payment information is collected.</p><label>Number of visitors<select value={visitors} onChange={(change) => setVisitors(Number(change.target.value))}>{[1, 2, 3, 4, 5, 6].map((count) => <option key={count} value={count}>{count} {count === 1 ? 'visitor' : 'visitors'}</option>)}</select></label><label>Full name<input autoComplete="name" value={visitorName} onChange={(change) => setVisitorName(change.target.value)} placeholder="Your full name" /></label><label>Email address<input type="email" autoComplete="email" value={email} onChange={(change) => setEmail(change.target.value)} placeholder="you@example.com" /></label></div>}
      {step === 4 && <div className="booking-step"><h3>4. Visitor type</h3><p>This flow creates a {registration ? 'visitor registration' : 'spectator'} demonstration only.</p><div className="visitor-type selected"><Users size={21} /><div><strong>{registration ? 'Visitor registration' : 'Spectator'}</strong><p>Watch the activity, subject to organiser access and ticket conditions.</p></div><CheckCircle2 size={19} /></div><div className="visitor-type disabled"><ShieldCheck size={21} /><div><strong>Eligible participant</strong><p>Unavailable. No verified eligibility or competition registration is supplied.</p></div></div></div>}
      {step === 5 && selected && <div className="booking-step"><h3>5. Booking summary</h3><dl className="booking-summary"><div><dt>Event</dt><dd>{event.name}</dd></div><div><dt>Activity</dt><dd>{selected.name}</dd></div><div><dt>Date</dt><dd>{formatActivityDate(date)}</dd></div><div><dt>Visitors</dt><dd>{visitors}</dd></div><div><dt>Visitor type</dt><dd>{registration ? 'Visitor registration' : 'Spectator'}</dd></div><div><dt>Price</dt><dd>Price information not available</dd></div></dl>{selected.rewardEligible && <p className="reward-rule"><Sparkles size={17} />Eligible demo booking: +{demoRewardRules.eligibleBooking} simulated points.</p>}</div>}
      {step === 6 && <div className="booking-step confirmation-step"><Ticket size={32} /><h3>6. Confirm your simulation</h3><p>This creates a local demonstration record and digital demo ticket. It does not reserve a place, purchase a ticket or contact the organiser.</p><label className="confirmation-check"><input type="checkbox" checked={confirmed} onChange={(change) => setConfirmed(change.target.checked)} /><span>I understand this is not a valid ticket.</span></label></div>}
      {step === 7 && booking && <DemoTicket booking={booking} />}
    </div>
    {step < 7 && <div className="booking-actions">{step > (preset ? 2 : 1) ? <button className="button outline" onClick={() => setStep((current) => current - 1)}>Back</button> : <span />}{step < 6 ? <button className="button primary" disabled={!canContinue} onClick={next}>Continue <ArrowRight size={16} /></button> : <button className="button primary" disabled={!confirmed} onClick={confirmBooking}>Confirm demo booking <Check size={16} /></button>}</div>}{step === 7 && <div className="booking-actions"><Link to="/my-dhafra" search={{ tab: 'bookings' }} className="button primary" onClick={onClose}>View in My Dhafra <ArrowRight size={16} /></Link><button className="button outline" onClick={onClose}>Done</button></div>}
  </section></div>;
}

export function DemoTicket({ booking }: { booking: DemoBooking }) {
  return <div className="demo-ticket"><div className="ticket-warning">DEMO TICKET — NOT VALID FOR ENTRY. No real ticket has been purchased.</div><div className="ticket-main"><div><p className="eyebrow">DHAFRA EYE · DIGITAL DEMO TICKET</p><h3>{booking.eventName}</h3><p className="ticket-activity">{booking.activityName}</p><dl><div><dt>Date</dt><dd>{formatActivityDate(booking.date)}</dd></div><div><dt>Visitors</dt><dd>{booking.visitors}</dd></div><div><dt>Visitor</dt><dd>{booking.visitorName}</dd></div><div><dt>Type</dt><dd>{booking.visitorType}</dd></div></dl></div><div className="ticket-qr"><QRCodeSVG value={booking.reference} size={142} level="M" marginSize={2} title={`Demo booking reference ${booking.reference}`} /><span>Scan to reveal demo reference</span></div></div><div className="ticket-footer"><span><small>Booking reference</small><strong>{booking.reference}</strong></span><span className={booking.status === 'Cancelled demo' ? 'cancelled-text' : ''}><small>Booking status</small><strong>{booking.status}</strong></span></div></div>;
}

export function BookingsPanel() {
  const { bookings, cancelBooking, verifyAttendance } = useDemo();
  const [selectedReference, setSelectedReference] = useState('');
  const [cancelReference, setCancelReference] = useState('');
  const selected = bookings.find((booking) => booking.reference === selectedReference);
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = bookings.filter((booking) => booking.status === 'Confirmed demo' && booking.activityEndDate >= today);
  const past = bookings.filter((booking) => !upcoming.includes(booking));
  const renderBooking = (booking: DemoBooking) => <article className="booking-row" key={booking.reference}><div className="booking-row-title"><span className="demo-label">{booking.status}</span><h3>{booking.activityName}</h3><p>{booking.eventName}</p></div><div className="booking-row-details"><p><CalendarDays size={14} />{formatActivityDate(booking.date)}</p><p><Users size={14} />{booking.visitors} {booking.visitors === 1 ? 'visitor' : 'visitors'}</p><p><QrCode size={14} />{booking.reference}</p></div><div className="booking-row-actions"><button className="button outline" onClick={() => setSelectedReference(booking.reference)}><QrCode size={15} />View demo ticket</button>{booking.rewardEligible && !booking.attendanceVerified && booking.status === 'Confirmed demo' && <button className="button outline" onClick={() => verifyAttendance(booking.reference)}><Sparkles size={15} />Simulate verified attendance</button>}{booking.attendanceVerified && booking.status === 'Confirmed demo' && <span className="points-earned"><Check size={14} />Attendance demo verified</span>}{booking.status === 'Confirmed demo' && (cancelReference === booking.reference ? <div className="cancel-confirm"><span>Cancel this demo?</span><button onClick={() => { cancelBooking(booking.reference); setCancelReference(''); }}>Yes, cancel</button><button onClick={() => setCancelReference('')}>Keep</button></div> : <button className="text-link cancel-link" onClick={() => setCancelReference(booking.reference)}>Cancel demo booking</button>)}</div></article>;
  return <section className="bookings-area"><div className="section-heading"><div><p className="eyebrow">YOUR DEMO EVENT PLANS</p><h2>Event bookings.</h2><p className="section-description">DEMO BOOKINGS — not valid tickets. Stored in this browser only.</p></div><Link to="/events" className="text-link">Discover events <ArrowRight size={15} /></Link></div>{!bookings.length ? <div className="empty-state"><Ticket /><h3>Your demo tickets will appear here.</h3><p>Try the spectator booking journey on an eligible festival activity.</p><Link to="/events" className="button outline">Explore events</Link></div> : <><h3 className="booking-group-title">Upcoming bookings <span>{upcoming.length}</span></h3>{upcoming.length ? upcoming.map(renderBooking) : <p className="booking-empty-line">No upcoming demo bookings.</p>}<h3 className="booking-group-title">Past & cancelled bookings <span>{past.length}</span></h3>{past.length ? past.map(renderBooking) : <p className="booking-empty-line">No past or cancelled demo bookings.</p>}</>}{selected && <div className="modal-backdrop" onClick={() => setSelectedReference('')}><section className="ticket-dialog" role="dialog" aria-modal="true" aria-label="Digital demo ticket" onClick={(click) => click.stopPropagation()}><button className="modal-close" aria-label="Close demo ticket" onClick={() => setSelectedReference('')}><X size={22} /></button><DemoTicket booking={selected} /></section></div>}</section>;
}
