import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowUpRight, Bookmark, Camera, CheckCircle2, Coffee, Compass, ExternalLink, Heart, Info, Leaf, MapPin, MessageCircle, Palette, Phone, Send, X } from 'lucide-react';
import type { Listing } from './data';
import { attractions, defaultWhatsAppMessage, mapUrl, type Attraction, type Business, type YouthProfile } from './discovery-data';
import { useDemo } from './shared';

function AttractionCard({ item }: { item: Attraction }) {
  const [open, setOpen] = useState(false);
  return <article className="discovery-card attraction-card"><div className="card-image"><img src={item.image} alt={`${item.name} — ${item.category.toLowerCase()}`} width="600" height="420" loading="lazy" /><span className="image-tag">{item.category}</span></div><div className="card-body"><span className={`demo-label ${item.kind === 'place' ? 'place-label' : ''}`}>{item.kind === 'place' ? 'Named place' : 'Experience theme'}</span><h3>{item.name}</h3><p className="location"><MapPin size={13} />{item.location}</p><p className="event-card-description">{item.description}</p>{open && <div className="attraction-more"><Info size={14} /><div><p>{item.more}</p><p className="attraction-price">{item.priceNote}</p></div></div>}<div className="attraction-actions"><button className="text-link" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Less information' : 'More information'}</button>{item.mapQuery && <a className="text-link" href={mapUrl(item.mapQuery)} target="_blank" rel="noreferrer"><MapPin size={14} />View on map</a>}</div></div></article>;
}

export function DestinationDetail({ item }: { item: Listing }) {
  const { saved, toggle } = useDemo();
  const list = attractions[item.id] ?? [];
  return <main className="detail-page container"><Link to="/explore" className="text-link"><ArrowLeft size={15} /> Back to explore</Link><img className="detail-photo" src={item.image} alt={item.name} width="1200" height="650" fetchPriority="high" /><div className="page-intro"><p className="eyebrow">{item.category}</p><h1>{item.name}</h1><p className="location"><MapPin size={16} />{item.location} · Al Dhafra</p><p>{item.description}</p><button className="button outline" onClick={() => toggle(item.id)}><Bookmark size={17} fill={saved.includes(item.id) ? 'currentColor' : 'none'} />{saved.includes(item.id) ? 'Saved' : 'Save this destination'}</button></div><div className="section-heading"><div><p className="eyebrow">WHAT TO DISCOVER</p><h2>Attractions & experiences.</h2><p className="section-description">Named places sit alongside carefully scoped experience themes, with access and provider details where available.</p></div></div><div className="cards-grid">{list.map((attraction) => <AttractionCard key={attraction.id} item={attraction} />)}</div></main>;
}

function WhatsAppComposer({ business, onClose }: { business: Business; onClose: () => void }) {
  const [message, setMessage] = useState(defaultWhatsAppMessage);
  const [sent, setSent] = useState(false);
  return <div className="modal-backdrop" onClick={onClose}><section className="reward-dialog whatsapp-dialog" role="dialog" aria-modal="true" aria-labelledby="wa-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" aria-label="Close message" onClick={onClose}><X size={22} /></button><MessageCircle size={32} /><p className="eyebrow">WHATSAPP MESSAGE</p><h2 id="wa-title">Message {business.name}</h2>{sent ? <><p className="wa-bubble">{message}</p><p><CheckCircle2 size={16} /> Message sent.</p><button className="button primary" onClick={onClose}>Done</button></> : <><label className="wa-label">Your message<textarea value={message} rows={5} onChange={(event) => setMessage(event.target.value)} /></label><button className="button primary" disabled={!message.trim()} onClick={() => setSent(true)}><Send size={16} />Send Message</button></>}</section></div>;
}

export function BusinessProfile({ item }: { item: Business }) {
  const { saved, toggle } = useDemo();
  const [open, setOpen] = useState(false);
  return <main className="detail-page container"><Link to="/explore" search={{ tab: 'businesses' }} className="text-link"><ArrowLeft size={15} /> Back to businesses</Link><img className="detail-photo" src={item.image} alt={item.name} width="1200" height="650" fetchPriority="high" /><div className="detail-grid"><div><span className={`demo-label ${item.verified ? 'place-label' : ''}`}>{item.verified ? 'Public business information' : 'Illustrative business'}</span><p className="eyebrow">{item.category}</p><h1>{item.name}</h1><p className="location"><MapPin size={16} />{item.location} · Al Dhafra</p><p className="detail-description">{item.description}</p><h2>Products & services</h2><ul className="event-facts">{item.products.map((product) => <li key={product}><CheckCircle2 size={15} />{product}</li>)}</ul><p className="notice">{item.sourceNote}</p></div><aside className="detail-aside"><h3>Contact</h3><p><Phone size={15} /> {item.phoneSimulated ? 'Contact number not listed' : item.phone}</p><button className="button primary" onClick={() => setOpen(true)}><MessageCircle size={17} />Contact on WhatsApp</button>{item.website && <a className="button outline" href={item.website} target="_blank" rel="noreferrer">Official website <ExternalLink size={15} /></a>}<button className="button outline" onClick={() => toggle(item.id)}><Bookmark size={17} />{saved.includes(item.id) ? 'Saved' : 'Save business'}</button></aside></div>{open && <WhatsAppComposer business={item} onClose={() => setOpen(false)} />}</main>;
}

const youthIcons = { compass: Compass, heart: Heart, palette: Palette, camera: Camera, coffee: Coffee, leaf: Leaf };
export function YouthAvatar({ profile, large = false }: { profile: YouthProfile; large?: boolean }) {
  const Icon = youthIcons[profile.avatar];
  return <span className={`youth-avatar ${large ? 'large' : ''}`} aria-hidden="true"><Icon size={large ? 42 : 30} strokeWidth={1.4} /></span>;
}

export function YouthProfileCard({ item }: { item: YouthProfile }) {
  return <article className="discovery-card youth-card"><Link to="/explore/$id" params={{ id: item.id }} className="youth-card-top"><YouthAvatar profile={item} /><span className="demo-label">Illustrative profile</span></Link><div className="card-body"><p className="eyebrow">{item.category}</p><Link to="/explore/$id" params={{ id: item.id }}><h3>{item.name}<ArrowUpRight size={18} /></h3></Link><p className="location"><MapPin size={13} />{item.location}</p><p className="event-card-description">{item.intro}</p><div className="audience-tags">{item.skills.slice(0, 3).map((skill) => <span key={skill}>{skill}</span>)}</div></div></article>;
}

export function YouthProfileDetail({ item }: { item: YouthProfile }) {
  return <main className="detail-page container"><Link to="/explore" search={{ tab: 'community' }} className="text-link"><ArrowLeft size={15} /> Back to youth & community</Link><div className="detail-grid"><div><span className="demo-label">Illustrative profile</span><p className="eyebrow">{item.category}</p><h1>{item.name}</h1><p className="location"><MapPin size={16} />{item.location} · Al Dhafra</p><p className="detail-description">{item.intro}</p><h2>Skills & interests</h2><div className="audience-tags">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div><h2>Areas of contribution</h2><ul className="event-facts">{item.contributions.map((contribution) => <li key={contribution}><CheckCircle2 size={15} />{contribution}</li>)}</ul><h2>Community involvement</h2><ul className="event-facts">{item.offers.map((offer) => <li key={offer}><CheckCircle2 size={15} />{offer}</li>)}</ul></div><aside className="detail-aside youth-detail-aside"><YouthAvatar profile={item} large /><h3>Youth Committee</h3><p>Discovery-focused community profile with skills, interests and areas of contribution.</p></aside></div></main>;
}
