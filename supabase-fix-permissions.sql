-- =====================================================================
-- Sripa Foods — Fix "permission denied for table ..." + Complete Grants
-- Paste ALL of this into Supabase Dashboard → SQL Editor → Run.
-- Safe to re-run: preserves ALL existing data, orders, and reviews!
-- =====================================================================

-- 1. Schema usage grants
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- 2. Public (customer / anon) permissions:
--    Read public catalog/content; insert orders & reviews only.
GRANT SELECT ON public.settings, public.items, public.offers, public.reels, public.reviews, public.promo_codes TO anon;
GRANT INSERT ON public.orders, public.reviews TO anon;

-- 3. Authenticated (Admin) full permissions on all tables
GRANT SELECT, INSERT, UPDATE, DELETE ON public.settings, public.items, public.offers, public.reels, public.reviews, public.orders, public.promo_codes TO authenticated;

-- 4. Sequence permissions (required for IDENTITY inserts)
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

-- 5. Make sure required columns exist
ALTER TABLE public.items ADD COLUMN IF NOT EXISTS in_stock boolean NOT NULL DEFAULT true;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS promo_code text;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS discount_amount numeric(12,2) NOT NULL DEFAULT 0;

-- 6. Re-enable & cleanly recreate RLS policies for every table
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promo_codes ENABLE ROW LEVEL SECURITY;

-- Settings
DROP POLICY IF EXISTS "read settings" ON public.settings;
DROP POLICY IF EXISTS "admin settings" ON public.settings;
CREATE POLICY "read settings" ON public.settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admin settings" ON public.settings FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Items (public sees visible items; admin sees & edits ALL items)
DROP POLICY IF EXISTS "read items" ON public.items;
DROP POLICY IF EXISTS "admin items" ON public.items;
CREATE POLICY "read items" ON public.items FOR SELECT TO anon USING (show = true);
CREATE POLICY "admin items" ON public.items FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Offers
DROP POLICY IF EXISTS "read offers" ON public.offers;
DROP POLICY IF EXISTS "admin offers" ON public.offers;
CREATE POLICY "read offers" ON public.offers FOR SELECT TO anon USING (active = true);
CREATE POLICY "admin offers" ON public.offers FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Reels
DROP POLICY IF EXISTS "read reels" ON public.reels;
DROP POLICY IF EXISTS "admin reels" ON public.reels;
CREATE POLICY "read reels" ON public.reels FOR SELECT TO anon USING (show = true);
CREATE POLICY "admin reels" ON public.reels FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Reviews
DROP POLICY IF EXISTS "read reviews" ON public.reviews;
DROP POLICY IF EXISTS "send review" ON public.reviews;
DROP POLICY IF EXISTS "admin reviews" ON public.reviews;
CREATE POLICY "read reviews" ON public.reviews FOR SELECT TO anon USING (approved = true);
CREATE POLICY "send review" ON public.reviews FOR INSERT TO anon WITH CHECK (approved = false);
CREATE POLICY "admin reviews" ON public.reviews FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Orders (customers can submit only; NEVER read others' orders!)
DROP POLICY IF EXISTS "send order" ON public.orders;
DROP POLICY IF EXISTS "admin orders" ON public.orders;
CREATE POLICY "send order" ON public.orders FOR INSERT TO anon WITH CHECK (status = 'new');
CREATE POLICY "admin orders" ON public.orders FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Promo codes
DROP POLICY IF EXISTS "read active promos" ON public.promo_codes;
DROP POLICY IF EXISTS "admin promos" ON public.promo_codes;
CREATE POLICY "read active promos" ON public.promo_codes FOR SELECT TO anon
  USING (active = true AND (expires_at IS NULL OR expires_at >= current_date));
CREATE POLICY "admin promos" ON public.promo_codes FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 7. Storage bucket "media" policies (for 1 GB free image storage)
INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "read media" ON storage.objects;
DROP POLICY IF EXISTS "admin add media" ON storage.objects;
DROP POLICY IF EXISTS "admin edit media" ON storage.objects;
DROP POLICY IF EXISTS "admin delete media" ON storage.objects;

CREATE POLICY "read media" ON storage.objects FOR SELECT USING (bucket_id = 'media');
CREATE POLICY "admin add media" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'media');
CREATE POLICY "admin edit media" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'media') WITH CHECK (bucket_id = 'media');
CREATE POLICY "admin delete media" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'media');