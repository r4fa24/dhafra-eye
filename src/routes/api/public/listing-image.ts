import { createFileRoute } from '@tanstack/react-router';

/** Serves published listing photos from private storage. Only plain file names inside the listing-images bucket are accepted. */
export const Route = createFileRoute('/api/public/listing-image')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const path = new URL(request.url).searchParams.get('path') ?? '';
        if (!/^[a-f0-9-]{36}\.(jpeg|jpg|png|webp)$/.test(path)) return new Response('Not found', { status: 404 });
        const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
        const { data, error } = await supabaseAdmin.storage.from('listing-images').download(path);
        if (error || !data) return new Response('Not found', { status: 404 });
        return new Response(data, { headers: { 'content-type': data.type || 'image/jpeg', 'cache-control': 'public, max-age=86400' } });
      },
    },
  },
});
