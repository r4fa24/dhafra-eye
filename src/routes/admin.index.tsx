import { createFileRoute } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { Activity, BookOpen, CalendarDays, FlaskConical, MapPinned, Repeat, Store, Ticket, TrendingDown, TrendingUp, Users } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Pie, PieChart, Cell } from 'recharts';
import { buildSampleAnalytics } from '../components/admin/sample-analytics';
import { destinations } from '../components/dhafra/data';
import { attractions, businessProfiles } from '../components/dhafra/discovery-data';
import { events } from '../components/dhafra/events-data';
import { formatNumber, isArabic, t, useLang } from '../components/dhafra/i18n';
import { getLiveAnalytics } from '../lib/admin.functions';

const searchSchema = z.object({ range: z.string().optional(), from: z.string().optional(), to: z.string().optional() });
export const Route = createFileRoute('/admin/')({ validateSearch: searchSchema, component: Dashboard });

const iso = (date: Date) => date.toISOString().slice(0, 10);
const ranges = ['today', '7d', '30d', '12m', 'custom'] as const;
const rangeLabels: Record<string, string> = { today: 'Today', '7d': 'Last 7 days', '30d': 'Last 30 days', '12m': 'Last 12 months', custom: 'Custom range' };
function resolveRange(range: string, from?: string, to?: string) {
  const today = new Date();
  const end = iso(today);
  const back = (days: number) => iso(new Date(today.getTime() - days * 86400000));
  if (range === 'today') return { from: end, to: end };
  if (range === '30d') return { from: back(29), to: end };
  if (range === '12m') return { from: back(364), to: end };
  if (range === 'custom' && from && to && /^\d{4}-\d{2}-\d{2}$/.test(from) && /^\d{4}-\d{2}-\d{2}$/.test(to) && from <= to) return { from, to };
  return { from: back(6), to: end };
}
const colors = ['var(--primary)', 'var(--terracotta)', 'var(--amber)', 'var(--sand)', 'var(--ink)', 'oklch(0.6 0.05 160)', 'oklch(0.7 0.06 40)'];

function Metric({ icon: Icon, label, value, note }: { icon: typeof Users; label: string; value: string; note?: string }) {
  return <div className="admin-metric"><Icon size={18} /><span>{label}</span><strong>{value}</strong>{note && <small>{note}</small>}</div>;
}

function Dashboard() {
  useLang();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const range = ranges.includes((search.range ?? '7d') as typeof ranges[number]) ? search.range ?? '7d' : '7d';
  const period = resolveRange(range, search.from, search.to);
  const sample = buildSampleAnalytics(period.from, period.to, { destinations, attractions, businesses: businessProfiles, events });
  const live = useServerFn(getLiveAnalytics);
  const liveQuery = useQuery({ queryKey: ['admin-live', period.from, period.to], queryFn: () => live({ data: { from: `${period.from}T00:00:00.000Z`, to: new Date(Date.parse(`${period.to}T00:00:00Z`) + 86400000).toISOString() } }) });
  const rtl = isArabic();
  const change = sample.activeUsers - sample.previousActiveUsers;
  const pct = Math.round((change / Math.max(1, sample.previousActiveUsers)) * 100);
  const categoryCounts = Object.entries(businessProfiles.reduce<Record<string, number>>((acc, item) => { acc[item.category] = (acc[item.category] ?? 0) + 1; return acc; }, {})).map(([name, value]) => ({ name: t(name), value }));
  const destName = (id: string) => t(destinations.find((item) => item.id === id)?.name ?? id);
  const liveData = liveQuery.data;
  const liveByTarget = (type: string) => (liveData?.top_targets ?? []).filter((item) => item.type === type).slice(0, 5);
  return <div className="admin-dashboard">
    <header className="admin-header"><div><p className="eyebrow">{t('TOURISM INTELLIGENCE')}</p><h1>{t('Al Dhafra platform overview')}</h1><p>{t('Engagement across destinations, events and local businesses.')}</p></div>
      <div className="admin-filters" role="group" aria-label={t('Date range')}>{ranges.map((item) => <button key={item} aria-pressed={range === item} onClick={() => navigate({ search: (prev) => ({ ...prev, range: item }) })}>{t(rangeLabels[item])}</button>)}
        {range === 'custom' && <span className="admin-custom"><label>{t('From')}<input type="date" value={search.from ?? period.from} onChange={(event) => navigate({ search: (prev) => ({ ...prev, from: event.target.value }) })} /></label><label>{t('To')}<input type="date" value={search.to ?? period.to} onChange={(event) => navigate({ search: (prev) => ({ ...prev, to: event.target.value }) })} /></label></span>}
      </div></header>
    <div className="sample-banner" role="note"><FlaskConical size={18} /><span><strong>{t('Sample analytics')}</strong> {t('The figures below are illustrative examples showing how the dashboard will look with real data. They are not official tourism statistics.')}</span></div>
    <p className="admin-period"><CalendarDays size={14} />{period.from} → {period.to} · {t('{n} days', { n: sample.days })}</p>
    <section className="admin-metrics">
      <Metric icon={Users} label={t('Active users (sample)')} value={formatNumber(sample.activeUsers)} note={`${pct >= 0 ? '+' : ''}${pct}% ${t('vs previous period')}`} />
      <Metric icon={Users} label={t('Registered users (sample)')} value={formatNumber(sample.registeredUsers)} />
      <Metric icon={Activity} label={t('Application users (sample)')} value={formatNumber(sample.appUsers)} />
      <Metric icon={BookOpen} label={t('Itineraries generated (sample)')} value={formatNumber(sample.itineraries)} />
      <Metric icon={Ticket} label={t('Bookings created (sample)')} value={formatNumber(sample.bookings)} />
      <Metric icon={Store} label={t('Business profile views (sample)')} value={formatNumber(sample.businessProfileViews)} />
      <Metric icon={Repeat} label={t('Repeat visitors (sample)')} value={`${Math.round(sample.repeatRate * 100)}%`} />
      <Metric icon={MapPinned} label={t('Businesses listed')} value={formatNumber(businessProfiles.length)} note={t('Current directory')} />
    </section>
    <section className="admin-grid">
      <div className="admin-panel wide"><h2>{t('Visitor activity trend')}<span className="sample-tag">{t('Sample')}</span></h2><div className="chart-box"><ResponsiveContainer width="100%" height={240}><LineChart data={sample.series}><CartesianGrid strokeDasharray="3 3" stroke="var(--border)" /><XAxis dataKey="day" reversed={rtl} tick={{ fontSize: 10 }} /><YAxis orientation={rtl ? 'right' : 'left'} tick={{ fontSize: 10 }} /><Tooltip /><Line type="monotone" dataKey="users" name={t('Active users')} stroke="var(--primary)" strokeWidth={2} dot={false} /></LineChart></ResponsiveContainer></div></div>
      <div className="admin-panel wide"><h2>{t('Destination interest')}<span className="sample-tag">{t('Sample')}</span></h2><p className="panel-note">{t('Interest means visitors viewed or selected a destination in the app. It does not confirm a physical visit.')}</p><div className="chart-box"><ResponsiveContainer width="100%" height={260}><BarChart data={sample.destinationInterest.map((item) => ({ ...item, label: destName(item.id) }))} layout="vertical" margin={{ left: 20, right: 20 }}><CartesianGrid strokeDasharray="3 3" stroke="var(--border)" /><XAxis type="number" reversed={rtl} tick={{ fontSize: 10 }} /><YAxis type="category" dataKey="label" width={150} orientation={rtl ? 'right' : 'left'} tick={{ fontSize: 11 }} /><Tooltip /><Bar dataKey="views" name={t('Destination views')} fill="var(--terracotta)" radius={3} /></BarChart></ResponsiveContainer></div>
        <table className="admin-table"><thead><tr><th>{t('Destination')}</th><th>{t('Interest (views)')}</th><th>{t('Change')}</th><th>{t('Most popular attractions')}</th></tr></thead><tbody>{sample.destinationInterest.map((item) => <tr key={item.id}><td>{destName(item.id)}</td><td>{formatNumber(item.views)}</td><td className={item.change >= 0 ? 'up' : 'down'}>{item.change >= 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}{item.change}%</td><td>{item.top.map((top) => t(top.name)).join('، ') || '—'}</td></tr>)}</tbody></table></div>
      <div className="admin-panel"><h2>{t('Most viewed events')}<span className="sample-tag">{t('Sample')}</span></h2><ol className="admin-ranking">{sample.eventViews.slice(0, 6).map((item) => <li key={item.id}><span>{t(item.name)}</span><strong>{formatNumber(item.views)}</strong></li>)}</ol></div>
      <div className="admin-panel"><h2>{t('Most discovered businesses')}<span className="sample-tag">{t('Sample')}</span></h2><ol className="admin-ranking">{sample.businessViews.slice(0, 6).map((item) => <li key={item.id}><span>{t(item.name)}<small>{t(item.category)}</small></span><strong>{formatNumber(item.views)}</strong></li>)}</ol></div>
      <div className="admin-panel"><h2>{t('Business category distribution')}<span className="live-tag">{t('Directory data')}</span></h2><div className="chart-box"><ResponsiveContainer width="100%" height={220}><PieChart><Pie data={categoryCounts} dataKey="value" nameKey="name" innerRadius={45} outerRadius={80}>{categoryCounts.map((entry, index) => <Cell key={entry.name} fill={colors[index % colors.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div><ul className="legend">{categoryCounts.map((item, index) => <li key={item.name}><i style={{ background: colors[index % colors.length] }} />{item.name} · {item.value}</li>)}</ul></div>
      <div className="admin-panel"><h2>{t('Recorded platform activity')}<span className="live-tag">{t('Live')}</span></h2><p className="panel-note">{t('Real activity recorded by this prototype in the selected period, kept separate from the sample figures.')}</p>{liveQuery.isPending ? <p>{t('Loading…')}</p> : liveQuery.isError || !liveData ? <p className="form-error">{t('Recorded activity could not be loaded.')}</p> : <><dl className="live-stats"><div><dt>{t('Distinct visitor browsers')}</dt><dd>{formatNumber(liveData.active_sessions)}</dd></div><div><dt>{t('Repeat visitor browsers')}</dt><dd>{formatNumber(liveData.repeat_sessions)}</dd></div><div><dt>{t('Destination views')}</dt><dd>{formatNumber(liveData.by_type['destination_view'] ?? 0)}</dd></div><div><dt>{t('Business profile views')}</dt><dd>{formatNumber(liveData.by_type['business_view'] ?? 0)}</dd></div><div><dt>{t('Event views')}</dt><dd>{formatNumber(liveData.by_type['event_view'] ?? 0)}</dd></div><div><dt>{t('Itineraries generated')}</dt><dd>{formatNumber(liveData.by_type['itinerary_generated'] ?? 0)}</dd></div><div><dt>{t('Bookings created')}</dt><dd>{formatNumber(liveData.by_type['booking_created'] ?? 0)}</dd></div><div><dt>{t('Dhafra Lens scans')}</dt><dd>{formatNumber(liveData.by_type['lens_scan'] ?? 0)}</dd></div></dl>{liveByTarget('destination_view').length > 0 && <><h3>{t('Top destinations (recorded)')}</h3><ol className="admin-ranking">{liveByTarget('destination_view').map((item) => <li key={item.id}><span>{destName(item.id)}</span><strong>{item.count}</strong></li>)}</ol></>}</>}<p className="panel-note">{t('Physical visits are not measured: the platform has no verified check-in data yet.')}</p></div>
    </section>
  </div>;
}
