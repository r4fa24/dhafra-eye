import { createServerFn } from '@tanstack/react-start';
import { updateSession, clearSession, setResponseStatus } from '@tanstack/react-start/server';
import { z } from 'zod';
import { adminSessionConfig, readAdmin, requireAdmin, safeEqual } from './admin.server';
import type { ListingRow, ListingValue } from '@/components/dhafra/catalog-store';

export const adminStatus = createServerFn({ method: 'GET' }).handler(async () => {
  const admin = await readAdmin();
  return admin ? { admin: true as const, name: admin.name ?? 'Administrator' } : { admin: false as const };
});

const signInSchema = z.object({ mobile: z.string().regex(/^\+\d{8,16}$/), code: z.string().min(1).max(200) });
/** Simulated UAE Pass mobile step plus a server-checked administrator access code. */
export const adminSignIn = createServerFn({ method: 'POST' })
  .inputValidator((input) => signInSchema.parse(input))
  .handler(async ({ data }) => {
    const expected = process.env['ADMIN_ACCESS_CODE'];
    if (!expected || !safeEqual(data.code, expected)) { setResponseStatus(401); return { ok: false as const }; }
    await updateSession(adminSessionConfig(), { admin: true, mobile: data.mobile, name: 'Rafa' });
    return { ok: true as const };
  });

export const adminSignOut = createServerFn({ method: 'POST' }).handler(async () => {
  await clearSession(adminSessionConfig());
  return { ok: true };
});

const kinds = ['destination', 'attraction', 'business', 'event'] as const;
const listingSchema = z.object({
  kind: z.enum(kinds),
  id: z.string().trim().min(2).max(80).regex(/^[a-z0-9-]+$/),
  active: z.boolean(),
  data: z.object({
    name: z.string().max(200).optional(), nameAr: z.string().max(200).optional(),
    description: z.string().max(4000).optional(), descriptionAr: z.string().max(4000).optional(),
    category: z.string().max(120).optional(), location: z.string().max(200).optional(), locationAr: z.string().max(200).optional(),
    image: z.string().max(500).optional(), destinationId: z.string().max(80).optional(),
    phone: z.string().max(40).optional(), contactName: z.string().max(120).optional(), website: z.string().max(300).optional(),
    hours: z.string().max(300).optional(), hoursAr: z.string().max(300).optional(),
    date: z.string().max(120).optional(), startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(), endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    priceAED: z.number().min(0).max(100000).nullable().optional(),
  }),
});
export const saveListing = createServerFn({ method: 'POST' })
  .inputValidator((input) => listingSchema.parse(input))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { error } = await supabaseAdmin.from('listings').upsert({ kind: data.kind, id: data.id, data: data.data, active: data.active, updated_at: new Date().toISOString() });
    if (error) throw new Error('Could not save listing');
    return { ok: true };
  });

/** Every listing row, hidden ones included, for the content manager only. */
export const getAdminListings = createServerFn({ method: 'GET' }).handler(async (): Promise<ListingRow[]> => {
  await requireAdmin();
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { data, error } = await supabaseAdmin.from('listings').select('kind,id,data,active').order('updated_at', { ascending: true }).order('kind').order('id').limit(1000);
  if (error) throw new Error('Could not load listings');
  return (data ?? []).map((row) => ({ kind: row.kind, id: row.id, data: (row.data ?? {}) as Record<string, ListingValue>, active: row.active }));
});

const uploadSchema = z.object({ fileName: z.string().max(120), contentType: z.string().regex(/^image\/(jpeg|png|webp)$/), base64: z.string().max(11_000_000) });
/** Stores an administrator image in private storage; visitors see it through /api/public/listing-image. */
export const uploadListingImage = createServerFn({ method: 'POST' })
  .inputValidator((input) => uploadSchema.parse(input))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const bytes = Uint8Array.from(atob(data.base64), (char) => char.charCodeAt(0));
    const ext = data.contentType.split('/')[1] ?? 'jpg';
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error } = await supabaseAdmin.storage.from('listing-images').upload(path, bytes, { contentType: data.contentType });
    if (error) throw new Error('Upload failed');
    return { url: `/api/public/listing-image?path=${encodeURIComponent(path)}` };
  });

const rangeSchema = z.object({ from: z.string().datetime(), to: z.string().datetime() });
export type LiveSummary = { total_events: number; active_sessions: number; repeat_sessions: number; by_type: Record<string, number>; top_targets: { type: string; id: string; count: number }[]; daily: { day: string; sessions: number; events: number }[] };
/** Real recorded visitor activity for the chosen period. */
export const getLiveAnalytics = createServerFn({ method: 'POST' })
  .inputValidator((input) => rangeSchema.parse(input))
  .handler(async ({ data }): Promise<LiveSummary> => {
    await requireAdmin();
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { data: summary, error } = await supabaseAdmin.rpc('admin_event_summary', { p_from: data.from, p_to: data.to });
    if (error) throw new Error('Analytics unavailable');
    return summary as unknown as LiveSummary;
  });
