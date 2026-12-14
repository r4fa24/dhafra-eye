import { useEffect, useState } from 'react';
import { t, useLang, isArabic } from '../components/dhafra/i18n';
import { createFileRoute } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { ArrowUp, Compass, Sparkles } from 'lucide-react';
import { pageHead } from '../components/dhafra/data';
import { useDemo, PageIntro } from '../components/dhafra/shared';
import { applyItineraryEdit, buildItinerary, moveActivity, removeActivity, fallbackIntent, reconcileIntent, searchCatalog, type CatalogItem, type ConciergeIntent, type TripPlan } from '../components/dhafra/planner';
import { interpretConcierge } from '../components/dhafra/planner.functions';
import { CatalogSearchResults, ItineraryView } from '../components/dhafra/planner-view';
import { trackEvent } from '../components/dhafra/analytics';
import { CheckoutView } from '../components/dhafra/checkout';

export const Route = createFileRoute('/dhafra-ai')({ head: () => pageHead(t('Dhafra AI'), t('Build and personalise an Al Dhafra itinerary with catalogue-grounded AI planning, bookings and trip costs.')), component: DhafraAI });
type Message = { id: number; role: 'user' | 'assistant'; text: string };
const asDraft = ({ confirmedAt: _c, orderReference: _o, ...rest }: TripPlan): TripPlan => rest;
const stayQuestion = (plan: TripPlan) => plan.accommodation ? '' : ` ${t('Where will you be staying? Tell me and I’ll tighten the travel times.')}`;
const planSummary = (plan: TripPlan | null) => plan ? JSON.stringify({ arrival: plan.arrival, departure: plan.departure, adults: plan.adults, children: plan.children, budgetAED: plan.budgetAED, accommodation: plan.accommodation, pace: plan.pace, party: plan.party, interests: plan.interests, days: plan.days.map((day, index) => ({ day: index + 1, date: day.date, destination: day.destinationId, activities: day.activities.map((item) => item.name) })) }) : '';

function DhafraAI() { useLang();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [plan, setPlan] = useState<TripPlan | null>(null);
  const [results, setResults] = useState<CatalogItem[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const { trip: savedTrip, saveItinerary } = useDemo();
  const interpret = useServerFn(interpretConcierge);
  useEffect(() => { if (!plan && savedTrip) setPlan(savedTrip); }, [plan, savedTrip]);
  const submit = async (rawValue: string) => {
    const value = rawValue.trim();
    if (!value || busy) return;
    const stamp = Date.now();
    setMessages((current) => [...current, { id: stamp, role: 'user', text: value }]);
    setInput('');
    setBusy(true);
    const detected = fallbackIntent(value, Boolean(plan));
    setCheckout(false);
    if (plan && detected.edit !== 'none') {
      setPlan(asDraft(applyItineraryEdit(plan, detected)));
      setResults(null);
      setMessages((current) => [...current, { id: stamp + 1, role: 'assistant', text: t(detected.response) }]);
      setBusy(false);
      return;
    }
    const response = await interpret({ data: { message: value, planSummary: planSummary(plan), lang: isArabic() ? 'ar' : 'en' } }).catch(() => ({ ok: false as const }));
    const intent: ConciergeIntent = response.ok ? reconcileIntent(response.intent, detected, Boolean(plan)) : detected;
    const fallbackNote = response.ok ? '' : ` ${t('The language service is unavailable, so the built-in planner handled this request.')}`;
    if (intent.action === 'search') {
      setResults(searchCatalog(intent.searchQuery ?? value));
    } else if (intent.action === 'edit' && plan) {
      setPlan(asDraft(applyItineraryEdit(plan, intent)));
      setResults(null);
    } else if (intent.action === 'plan' || (intent.action === 'edit' && !plan)) {
      const next = buildItinerary(intent);
      setPlan(next);
      trackEvent('itinerary_generated', 'destination', next.days[0]?.destinationId ?? null);
      setResults(null);
      setMessages((current) => [...current, { id: stamp + 1, role: 'assistant', text: `${t(intent.response)}${fallbackNote}${stayQuestion(next)}` }]);
      setBusy(false);
      return;
    }
    setMessages((current) => [...current, { id: stamp + 1, role: 'assistant', text: `${t(intent.response)}${fallbackNote}` }]);
    setBusy(false);
  };
  const saved = Boolean(plan && savedTrip === plan);
  return <main className="container ai-page"><PageIntro eyebrow={t('A LITTLE LOCAL WISDOM')} title={t('Every great journey starts with curiosity.')}>{t('Meet your Al Dhafra travel companion. Tell me your dates, party, budget and interests in your own words.')}</PageIntro><div className="chat-layout"><aside className="chat-sidebar"><Sparkles size={28} /><h3>{t('Your journey,')}<br />{t('not just an itinerary.')}</h3><p>{t('Built from the same places, events and businesses you can explore across the app.')}</p><span className="demo-label">{t('AI concierge · Catalogue connected')}</span><hr /><h4>{t('Start with a short message')}</h4>{['3-day family trip for the Liwa Festival, 18 to 20 December 2026, 2 adults and 1 child, budget AED 1500. Heritage, nature and local businesses too.', t('2-day Sir Bani Yas wildlife and coast trip for 2 adults, budget AED 1200.'), t('Find Khalas Corner')].map((suggestion) => <button key={suggestion} onClick={() => void submit(suggestion)}><Compass size={16} />{suggestion}</button>)}<p className="sidebar-note">{t('After planning, ask for a cheaper day, a slower pace, a restaurant, more local businesses or a replacement activity.')}</p></aside><section className="chat-panel"><div className="chat-header"><Sparkles size={21} /><strong>{t('Dhafra AI')}</strong><span>{t('Personal travel concierge')}</span></div><div className="chat-body"><div className="assistant-message"><span className="chat-avatar"><Sparkles size={19} /></span><div><h3>{t('Ahlan. Where shall we go?')}</h3><p>{t('Try “Two days in Liwa for two adults and a child, relaxed pace, AED 1,000 budget.” I’ll plan the days, calculate known costs and identify what needs booking.')}</p></div></div>{messages.map((message) => message.role === 'user' ? <div className="user-message" key={message.id}>{t(message.text)}</div> : <div className="assistant-message" key={message.id}><span className="chat-avatar"><Sparkles size={17} /></span><div><p>{t(message.text)}</p></div></div>)}{busy && <div className="assistant-message"><span className="chat-avatar"><Sparkles size={17} /></span><div><p className="planning-status">{t('Searching the catalogue and shaping your journey…')}</p></div></div>}{!busy && results && <CatalogSearchResults results={results} />}{!busy && !results && plan && checkout && <CheckoutView plan={plan} onBack={() => setCheckout(false)} onComplete={setPlan} />}{!busy && !results && plan && !checkout && <><ItineraryView plan={plan} saved={saved} onSave={() => saveItinerary(plan)} onConfirm={() => setCheckout(true)} onRemove={(day, index) => setPlan(asDraft(removeActivity(plan, day, index)))} onMove={(day, index, direction) => setPlan(asDraft(moveActivity(plan, day, index, direction)))} onReplace={(name) => void submit(`Replace ${name} with another suitable activity`)} /><div className="edit-suggestions"><span>{t('Does this work? Ask for a change:')}</span>{['Make the second day cheaper', t('Add a restaurant'), t('More local businesses'), t('A more relaxed itinerary'), t('Less time at the festival')].map((suggestion) => <button key={suggestion} onClick={() => void submit(suggestion)}>{suggestion}</button>)}</div></>}</div><form className="chat-form" onSubmit={(event) => { event.preventDefault(); void submit(input); }}><input aria-label={t('Tell Dhafra AI about your trip')} value={input} onChange={(event) => setInput(event.target.value)} placeholder={t('Dates, visitors, budget, interests—or a change to your trip…')} /><button type="submit" disabled={!input.trim() || busy} aria-label={t('Send message')}><ArrowUp size={20} /></button></form><p className="chat-disclaimer">{t('Recommendations use the existing Al Dhafra catalogue. Estimated and confirmed prices are labelled separately.')}</p></section></div></main>;
}
