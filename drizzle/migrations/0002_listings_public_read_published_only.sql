DROP POLICY IF EXISTS "Anyone can read listings" ON public.listings;
CREATE POLICY "Anyone can read published listings" ON public.listings FOR SELECT TO anon, authenticated USING (active);