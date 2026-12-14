import { supabase } from '@/integrations/supabase/client';

const SESSION_KEY = 'dhafra-eye-session';
/** Anonymous per-browser id so the dashboard can count distinct and repeat visitors. */
function sessionId() {
  let id = window.localStorage.getItem(SESSION_KEY);
  if (!id) { id = crypto.randomUUID(); window.localStorage.setItem(SESSION_KEY, id); }
  return id;
}
export type AppEventType = 'page_view' | 'destination_view' | 'business_view' | 'event_view' | 'attraction_view' | 'itinerary_generated' | 'booking_created' | 'sign_in' | 'lens_scan';
/** Records real visitor activity in Lovable Cloud. Failures are ignored so the visitor experience never breaks. */
export function trackEvent(type: AppEventType, targetKind: string | null, targetId: string | null) {
  if (typeof window === 'undefined') return;
  void supabase.from('app_events').insert({ event_type: type, target_kind: targetKind, target_id: targetId, session_id: sessionId() }).then(() => undefined, () => undefined);
}
