import { createFileRoute, useRouter } from '@tanstack/react-router';
import { queryOptions, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { z } from 'zod';
import { Eye, EyeOff, ImagePlus, Loader2, Pencil, Plus, X } from 'lucide-react';
import { readListingData, seedCatalog, type ListingData, type ListingKind, type ListingRow } from '../components/dhafra/catalog-store';
import { t, useLang } from '../components/dhafra/i18n';
import { getAdminListings, saveListing, uploadListingImage } from '../lib/admin.functions';

/** Shares the 'listings' key prefix so saving refreshes it together with the visitor catalogue. */
const adminListingsQuery = queryOptions({ queryKey: ['listings', 'admin'], queryFn: () => getAdminListings(), staleTime: 0 });

export const Route = createFileRoute('/admin/content')({
  validateSearch: z.object({ kind: z.string().optional() }),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminListingsQuery),
  component: ContentManager,
});

type Item = { kind: ListingKind; id: string; active: boolean; edited: boolean; data: ListingData };
const kinds: ListingKind[] = ['business', 'destination', 'attraction', 'event'];
const kindLabels: Record<ListingKind, string> = { business: 'Businesses', destination: 'Destinations', attraction: 'Attractions', event: 'Events' };

/** Seed listings plus administrator rows, including deactivated ones. */
function buildItems(kind: ListingKind, rows: ListingRow[]): Item[] {
  const seed = seedCatalog();
  const base: Item[] = kind === 'business' ? seed.businesses.map((item) => ({ kind, id: item.id, active: true, edited: false, data: { name: item.name, description: item.description, category: item.category, location: item.location, image: item.image, phone: item.phone, contactName: item.contactName, ...(item.website ? { website: item.website } : {}) } }))
    : kind === 'destination' ? seed.destinations.map((item) => ({ kind, id: item.id, active: true, edited: false, data: { name: item.name, description: item.description, category: item.category, location: item.location, image: item.image } }))
    : kind === 'attraction' ? Object.entries(seed.attractions).flatMap(([destinationId, list]) => list.map((item) => ({ kind, id: item.id, active: true, edited: false, data: { name: item.name, description: item.description, category: item.category, location: item.location, image: item.image, destinationId, ...(item.priceAED !== undefined ? { priceAED: item.priceAED } : {}) } })))
    : seed.events.map((item) => ({ kind, id: item.id, active: true, edited: false, data: { name: item.name, description: item.description, category: item.category[0] ?? '', location: item.location, image: item.image, date: item.date, ...(item.startDate ? { startDate: item.startDate } : {}), ...(item.endDate ? { endDate: item.endDate } : {}) } }));
  for (const row of rows.filter((item) => item.kind === kind)) {
    const data = readListingData(row.data);
    const index = base.findIndex((item) => item.id === row.id);
    if (index >= 0) base[index] = { ...base[index]!, active: row.active, edited: true, data: { ...base[index]!.data, ...data } };
    else base.push({ kind, id: row.id, active: row.active, edited: true, data });
  }
  return base;
}
const slug = (value: string) => value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

async function toBase64(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale); canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
  return dataUrl.split(',')[1] ?? '';
}

function Field({ label, value, onChange, textarea = false, dir }: { label: string; value: string | undefined; onChange: (value: string) => void; textarea?: boolean; dir?: 'rtl' | 'ltr' }) {
  return <label className="admin-field">{label}{textarea ? <textarea dir={dir} rows={4} value={value ?? ''} onChange={(event) => onChange(event.target.value)} /> : <input dir={dir} value={value ?? ''} onChange={(event) => onChange(event.target.value)} />}</label>;
}

function Editor({ item, isNew, onClose }: { item: Item; isNew: boolean; onClose: () => void }) {
  useLang();
  const save = useServerFn(saveListing);
  const upload = useServerFn(uploadListingImage);
  const queryClient = useQueryClient();
  const router = useRouter();
  const [data, setData] = useState<ListingData>(item.data);
  const [id, setId] = useState(item.id);
  const [active, setActive] = useState(item.active);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = (key: keyof ListingData) => (value: string) => setData((current) => ({ ...current, [key]: value }));
  const finalId = isNew ? (id || slug(data.name ?? '')) : item.id;
  const submit = async () => {
    if (!data.name?.trim() || finalId.length < 2) { setError(t('Add an English name before saving.')); return; }
    setBusy(true); setError('');
    const clean = Object.fromEntries(Object.entries(data).filter(([, value]) => value !== '' && value !== undefined)) as ListingData;
    try {
      await save({ data: { kind: item.kind, id: finalId, active, data: clean } });
      await queryClient.invalidateQueries({ queryKey: ['listings'] });
      await router.invalidate();
      onClose();
    } catch { setError(t('Could not save. Please try again.')); }
    setBusy(false);
  };
  const onFile = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true); setError('');
    try { const result = await upload({ data: { fileName: file.name, contentType: 'image/jpeg', base64: await toBase64(file) } }); setData((current) => ({ ...current, image: result.url })); }
    catch { setError(t('Image upload failed.')); }
    setBusy(false);
  };
  return <div className="modal-backdrop" onClick={onClose}><section className="admin-editor" role="dialog" aria-modal="true" aria-labelledby="editor-title" onClick={(event) => event.stopPropagation()}>
    <button className="modal-close" aria-label={t('Close')} onClick={onClose}><X size={20} /></button>
    <h2 id="editor-title">{isNew ? t('Add listing') : t('Edit listing')} · {t(kindLabels[item.kind])}</h2>
    <div className="admin-form-grid">
      <Field label={t('Name (English)')} value={data.name} onChange={set('name')} dir="ltr" />
      <Field label={t('Name (Arabic)')} value={data.nameAr} onChange={set('nameAr')} dir="rtl" />
      {isNew && <Field label={t('Listing ID')} value={id || slug(data.name ?? '')} onChange={(value) => setId(slug(value))} dir="ltr" />}
      <Field label={t('Category')} value={data.category} onChange={set('category')} dir="ltr" />
      <Field label={t('Location (English)')} value={data.location} onChange={set('location')} dir="ltr" />
      <Field label={t('Location (Arabic)')} value={data.locationAr} onChange={set('locationAr')} dir="rtl" />
      <Field label={t('Description (English)')} value={data.description} onChange={set('description')} textarea dir="ltr" />
      <Field label={t('Description (Arabic)')} value={data.descriptionAr} onChange={set('descriptionAr')} textarea dir="rtl" />
      {item.kind === 'business' && <><Field label={t('Contact name')} value={data.contactName} onChange={set('contactName')} /><Field label={t('Phone / WhatsApp')} value={data.phone} onChange={set('phone')} dir="ltr" /><Field label={t('Website')} value={data.website} onChange={set('website')} dir="ltr" /><Field label={t('Opening hours (verified only)')} value={data.hours} onChange={set('hours')} dir="ltr" /><Field label={t('Opening hours (Arabic)')} value={data.hoursAr} onChange={set('hoursAr')} dir="rtl" /></>}
      {item.kind === 'attraction' && <label className="admin-field">{t('Destination')}<select value={data.destinationId ?? 'liwa'} onChange={(event) => set('destinationId')(event.target.value)}>{seedCatalog().destinations.map((destination) => <option key={destination.id} value={destination.id}>{t(destination.name)}</option>)}</select></label>}
      {item.kind === 'event' && <><Field label={t('Date label')} value={data.date} onChange={set('date')} /><label className="admin-field">{t('Start date')}<input type="date" value={data.startDate ?? ''} onChange={(event) => set('startDate')(event.target.value)} /></label><label className="admin-field">{t('End date')}<input type="date" value={data.endDate ?? ''} onChange={(event) => set('endDate')(event.target.value)} /></label></>}
    </div>
    <div className="admin-image-row">{data.image && <img src={data.image} alt="" width="160" height="110" />}<label className="button outline"><ImagePlus size={15} />{data.image ? t('Replace photo') : t('Add photo')}<input type="file" accept="image/*" hidden onChange={(event) => void onFile(event.target.files?.[0])} /></label></div>
    <label className="admin-toggle"><input type="checkbox" checked={active} onChange={(event) => setActive(event.target.checked)} />{item.kind === 'event' ? t('Published') : t('Visible in the visitor app')}</label>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="booking-actions"><button className="button outline" onClick={onClose}>{t('Cancel')}</button><button className="button primary" disabled={busy} onClick={() => void submit()}>{busy && <Loader2 className="spin" size={15} />}{t('Save changes')}</button></div>
  </section></div>;
}

function ContentManager() {
  useLang();
  const { data: rows } = useSuspenseQuery(adminListingsQuery);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const kind = (kinds.includes(search.kind as ListingKind) ? search.kind : 'business') as ListingKind;
  const items = buildItems(kind, rows);
  const [editing, setEditing] = useState<{ item: Item; isNew: boolean } | null>(null);
  const save = useServerFn(saveListing);
  const queryClient = useQueryClient();
  const router = useRouter();
  const toggle = async (item: Item) => {
    await save({ data: { kind: item.kind, id: item.id, active: !item.active, data: Object.fromEntries(Object.entries(rows.find((row) => row.kind === item.kind && row.id === item.id) ? readListingData(rows.find((row) => row.kind === item.kind && row.id === item.id)!.data) : {}).filter(([, value]) => value !== undefined)) as ListingData } });
    await queryClient.invalidateQueries({ queryKey: ['listings'] });
    await router.invalidate();
  };
  return <div className="admin-content">
    <header className="admin-header"><div><p className="eyebrow">{t('CONTENT MANAGEMENT')}</p><h1>{t('Visitor app listings')}</h1><p>{t('Changes publish to Explore, Events and Dhafra AI straight away. Hiding a listing keeps its history and bookings.')}</p></div><button className="button primary" onClick={() => setEditing({ item: { kind, id: '', active: true, edited: true, data: {} }, isNew: true })}><Plus size={16} />{t('Add listing')}</button></header>
    <div className="explore-tabs" role="tablist" aria-label={t('Listing type')}>{kinds.map((item) => <button key={item} role="tab" aria-selected={kind === item} onClick={() => navigate({ search: { kind: item } })}>{t(kindLabels[item])}</button>)}</div>
    <table className="admin-table listings-table"><thead><tr><th>{t('Listing')}</th><th>{t('Category')}</th><th>{t('Location')}</th><th>{t('Status')}</th><th><span className="sr-only">{t('Actions')}</span></th></tr></thead><tbody>
      {items.map((item) => <tr key={item.id} className={item.active ? '' : 'inactive'}><td><span className="listing-cell">{item.data.image && <img src={item.data.image} alt="" width="48" height="36" loading="lazy" />}<span>{item.data.name}{item.data.nameAr && <small dir="rtl">{item.data.nameAr}</small>}</span></span></td><td>{item.data.category}</td><td>{item.data.location}</td><td><span className={`status-pill ${item.active ? 'on' : 'off'}`}>{item.active ? (kind === 'event' ? t('Published') : t('Active')) : (kind === 'event' ? t('Unpublished') : t('Hidden'))}</span>{item.edited && <small className="edited-mark">{t('Edited')}</small>}</td><td className="row-actions"><button className="text-link" onClick={() => setEditing({ item, isNew: false })} aria-label={`${t('Edit')} ${item.data.name ?? ''}`}><Pencil size={14} />{t('Edit')}</button><button className="text-link" onClick={() => void toggle(item)} aria-label={`${item.active ? t('Hide') : t('Show')} ${item.data.name ?? ''}`}>{item.active ? <EyeOff size={14} /> : <Eye size={14} />}{item.active ? (kind === 'event' ? t('Unpublish') : t('Hide')) : (kind === 'event' ? t('Publish') : t('Show'))}</button></td></tr>)}
    </tbody></table>
    {editing && <Editor item={editing.item} isNew={editing.isNew} onClose={() => setEditing(null)} />}
  </div>;
}
