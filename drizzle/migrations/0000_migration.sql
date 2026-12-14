CREATE TABLE public.listings (
  kind text NOT NULL,
  id text NOT NULL,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  active boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (kind, id)
);
GRANT SELECT ON public.listings TO anon, authenticated;
GRANT ALL ON public.listings TO service_role;
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read listings" ON public.listings FOR SELECT TO anon, authenticated USING (true);

CREATE TABLE public.app_events (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  event_type text NOT NULL,
  target_kind text,
  target_id text,
  session_id text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX app_events_created_idx ON public.app_events (created_at desc);
GRANT INSERT ON public.app_events TO anon, authenticated;
GRANT ALL ON public.app_events TO service_role;
ALTER TABLE public.app_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can record app events" ON public.app_events FOR INSERT TO anon, authenticated
  WITH CHECK (char_length(event_type) <= 40 AND coalesce(char_length(target_id),0) <= 120 AND coalesce(char_length(target_kind),0) <= 40 AND coalesce(char_length(session_id),0) <= 80);