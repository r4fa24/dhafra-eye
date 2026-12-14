CREATE INDEX IF NOT EXISTS app_events_type_created_idx ON public.app_events (event_type, created_at desc);

CREATE OR REPLACE FUNCTION public.admin_event_summary(p_from timestamptz, p_to timestamptz)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  WITH ev AS (
    SELECT * FROM public.app_events WHERE created_at >= p_from AND created_at < p_to
  ),
  per_session AS (
    SELECT session_id, count(DISTINCT date_trunc('day', created_at)) AS days FROM ev WHERE session_id IS NOT NULL GROUP BY session_id
  )
  SELECT jsonb_build_object(
    'total_events', (SELECT count(*) FROM ev),
    'active_sessions', (SELECT count(DISTINCT session_id) FROM ev),
    'repeat_sessions', (SELECT count(*) FROM per_session WHERE days > 1),
    'by_type', COALESCE((SELECT jsonb_object_agg(event_type, c) FROM (SELECT event_type, count(*) c FROM ev GROUP BY event_type) t), '{}'::jsonb),
    'top_targets', COALESCE((SELECT jsonb_agg(jsonb_build_object('type', event_type, 'id', target_id, 'count', c) ORDER BY c DESC) FROM (SELECT event_type, target_id, count(*) c FROM ev WHERE target_id IS NOT NULL GROUP BY event_type, target_id ORDER BY c DESC LIMIT 60) t), '[]'::jsonb),
    'daily', COALESCE((SELECT jsonb_agg(jsonb_build_object('day', d, 'sessions', s, 'events', c) ORDER BY d) FROM (SELECT to_char(date_trunc('day', created_at), 'YYYY-MM-DD') d, count(DISTINCT session_id) s, count(*) c FROM ev GROUP BY 1) t), '[]'::jsonb)
  );
$$;
REVOKE EXECUTE ON FUNCTION public.admin_event_summary(timestamptz, timestamptz) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_event_summary(timestamptz, timestamptz) TO service_role;