import { useState } from 'react';
import { t, useLang } from './i18n';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowUpRight, Bookmark, Camera, CheckCircle2, Coffee, Compass, ExternalLink, Heart, Info, Leaf, MapPin, MessageCircle, Palette, Phone, Send, X } from 'lucide-react';
import type { Listing } from './data';
import { attractions, defaultWhatsAppMessage, mapUrl, type Attraction, type Business, type YouthProfile } from './discovery-data';
import { useDemo } from './shared';

function AttractionCard({ item }: { item: Attraction }) { useLang();
  const [open, setOpen] = useState(false);
  return <article className="discovery-card attraction-card"><div className="card-image"><img src={item.image} alt={`${t(item.name)} — ${item.category.toLowerCase()}`} width="600" height="420" loading="lazy" /><span className="image-tag">{t(item.category)}</span></div><div className="card-body"><span className={`demo-label ${item.kind === 'place' ? 'place-label' : ''}`}>{item.kind === 'place' ? t('Named place') : t('Experience theme')}</span><h3>{t(item.name)}</h3><p className="location"><MapPin size={13} />{t(item.location)}</p><p className="event-card-description">{t(item.description)}</p>{open && <div className="attraction-more"><Info size={14} /><div><p>{item.more}</p><p className="attraction-price">{t(item.priceNote)}</p></div></div>}<div className="attraction-actions"><button className="text-link" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? t('Less information') : t('More information')}</button>{item.mapQuery && <a className="text-link" href={mapUrl(item.mapQuery)} target="_blank" rel="noreferrer"><MapPin size={14} />{t('View on map')}</a>}</div></div></article>;
}

export function DestinationDetail({ item }: { item: Listing }) { useLang();
  const { saved, toggle } = useDemo();
  const list = attractions[item.id] ?? [];
  return <main className="detail-page container"><Link to="/visitor/explore" className="text-link"><ArrowLeft size={15} /> {t('Back to explore')}</Link><img className="detail-photo" src={item.image} alt={t(item.name)} width="1200" height="650" fetchPriority="high" /><div className="page-intro"><p className="eyebrow">{t(item.category)}</p><h1>{t(item.name)}</h1><p className="location"><MapPin size={16} />{t(item.location)} · {t('Al Dhafra')}</p><p>{t(item.description)}</p><button className="button outline" onClick={() => toggle(item.id)}><Bookmark size={17} fill={saved.includes(item.id) ? 'currentColor' : 'none'} />{saved.includes(item.id) ? 'Saved' : t('Save this destination')}</button></div><div className="section-heading"><div><p className="eyebrow">{t('WHAT TO DISCOVER')}</p><h2>{t('Attractions & experiences.')}</h2><p className="section-description">{t('Named places sit alongside carefully scoped experience themes, with access and provider details where available.')}</p></div></div><div className="cards-grid">{list.map((attraction) => <AttractionCard key={attraction.id} item={attraction} />)}</div></main>;
}

function WhatsAppComposer({ business, onClose }: { business: Business; onClose: () => void }) { useLang();
  const [message, setMessage] = useState(defaultWhatsAppMessage);
  const [sent, setSent] = useState(false);
  return <div className="modal-backdrop" onClick={onClose}><section className="reward-dialog whatsapp-dialog" role="dialog" aria-modal="true" aria-labelledby="wa-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" aria-label={t('Close message')} onClick={onClose}><X size={22} /></button><MessageCircle size={32} /><p className="eyebrow">{t('WHATSAPP MESSAGE')}</p><h2 id="wa-title">Message {t(business.name)}</h2>{sent ? <><p className="wa-bubble">{message}</p><p><CheckCircle2 size={16} /> {t('Message sent.')}</p><button className="button primary" onClick={onClose}>{t('Done')}</button></> : <><label className="wa-label">{t('Your message')}<textarea value={message} rows={5} onChange={(event) => setMessage(event.target.value)} /></label><button className="button primary" disabled={!message.trim()} onClick={() => setSent(true)}><Send size={16} />{t('Send Message')}</button></>}</section></div>;
}

export function BusinessProfile({ item }: { item: Business }) { useLang();
  const { saved, toggle } = useDemo();
  const [open, setOpen] = useState(false);
  return <main className="detail-page container"><Link to="/visitor/explore" search={{ tab: 'businesses' }} className="text-link"><ArrowLeft size={15} /> {t('Back to businesses')}</Link><img className="detail-photo" src={item.image} alt={t(item.name)} width="1200" height="650" fetchPriority="high" /><div className="detail-grid"><div><span className={`demo-label ${item.verified ? 'place-label' : ''}`}>{item.verified ? t('Public business information') : t('Illustrative business')}</span><p className="eyebrow">{t(item.category)}</p><h1>{t(item.name)}</h1><p className="location"><MapPin size={16} />{t(item.location)} · {t('Al Dhafra')}</p><p className="detail-description">{t(item.description)}</p><h2>{t('Products & services')}</h2><ul className="event-facts">{item.products.map((product) => <li key={product}><CheckCircle2 size={15} />{t(product)}</li>)}</ul><p className="notice">{item.sourceNote}</p></div><aside className="detail-aside"><h3>{t('Contact')}</h3><p><Phone size={15} /> {item.phoneSimulated ? t('Contact number not listed') : item.phone}</p><button className="button primary" onClick={() => setOpen(true)}><MessageCircle size={17} />{t('Contact on WhatsApp')}</button>{item.website && <a className="button outline" href={item.website} target="_blank" rel="noreferrer">{t('Official website')} <ExternalLink size={15} /></a>}<button className="button outline" onClick={() => toggle(item.id)}><Bookmark size={17} />{saved.includes(item.id) ? 'Saved' : t('Save business')}</button></aside></div>{open && <WhatsAppComposer business={item} onClose={() => setOpen(false)} />}</main>;
}

const youthIcons = { compass: Compass, heart: Heart, palette: Palette, camera: Camera, coffee: Coffee, leaf: Leaf };
export function YouthAvatar({ profile, large = false }: { profile: YouthProfile; large?: boolean }) { useLang();
  const Icon = youthIcons[profile.avatar];
  return <span className={`youth-avatar ${large ? 'large' : ''}`} aria-hidden="true"><Icon size={large ? 42 : 30} strokeWidth={1.4} /></span>;
}

export function YouthProfileCard({ item }: { item: YouthProfile }) { useLang();
  return <article className="discovery-card youth-card"><Link to="/visitor/explore/$id" params={{ id: item.id }} className="youth-card-top"><YouthAvatar profile={item} /><span className="demo-label">{t('Illustrative profile')}</span></Link><div className="card-body"><p className="eyebrow">{t(item.category)}</p><Link to="/visitor/explore/$id" params={{ id: item.id }}><h3>{t(item.name)}<ArrowUpRight size={18} /></h3></Link><p className="location"><MapPin size={13} />{t(item.location)}</p><p className="event-card-description">{item.intro}</p><div className="audience-tags">{item.skills.slice(0, 3).map((skill) => <span key={skill}>{t(skill)}</span>)}</div></div></article>;
}

export function YouthProfileDetail({ item }: { item: YouthProfile }) { useLang();
  return <main className="detail-page container"><Link to="/visitor/explore" search={{ tab: 'community' }} className="text-link"><ArrowLeft size={15} /> {t('Back to youth & community')}</Link><div className="detail-grid"><div><span className="demo-label">{t('Illustrative profile')}</span><p className="eyebrow">{t(item.category)}</p><h1>{t(item.name)}</h1><p className="location"><MapPin size={16} />{t(item.location)} · {t('Al Dhafra')}</p><p className="detail-description">{item.intro}</p><h2>{t('Skills & interests')}</h2><div className="audience-tags">{item.skills.map((skill) => <span key={skill}>{t(skill)}</span>)}</div><h2>{t('Areas of contribution')}</h2><ul className="event-facts">{item.contributions.map((contribution) => <li key={contribution}><CheckCircle2 size={15} />{t(contribution)}</li>)}</ul><h2>{t('Community involvement')}</h2><ul className="event-facts">{item.offers.map((offer) => <li key={offer}><CheckCircle2 size={15} />{t(offer)}</li>)}</ul></div><aside className="detail-aside youth-detail-aside"><YouthAvatar profile={item} large /><h3>{t('Youth Committee')}</h3><p>{t('Discovery-focused community profile with skills, interests and areas of contribution.')}</p></aside></div></main>;
}
