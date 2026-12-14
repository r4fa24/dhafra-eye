import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import type { ListingRow, ListingValue } from '@/components/dhafra/catalog-store';

/** Public read of admin-managed catalogue changes. Visitors need inactive rows too, to hide removed seed listings. */
export const getListings = createServerFn({ method: 'GET' }).handler(async (): Promise<ListingRow[]> => {
  const key = process.env['SUPABASE_PUBLISHABLE_KEY']!;
  const client = createClient<Database>(process.env['SUPABASE_URL']!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => { const headers = new Headers(init?.headers); if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization'); headers.set('apikey', key); return fetch(input, { ...init, headers }); } },
  });
  const { data, error } = await client.from('listings').select('kind,id,data,active').order('updated_at', { ascending: true }).limit(1000);
  if (error) { console.error('listings read failed', error.message); return []; }
  return (data ?? []).map((row) => ({ kind: row.kind, id: row.id, data: (row.data ?? {}) as Record<string, ListingValue>, active: row.active }));
});
