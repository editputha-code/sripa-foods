-- Sripa Foods v4.0 Upgrade SQL (Safe & Idempotent)
-- Adds missing CMS columns for Posts (text-only + badges + EN captions) and Reels (full SI/EN editing)
-- Also syncs the 4 updated item prices (Konda Kavum 70, Mun Kavum 60, Athirasa 60, Kokis 40)

-- Posts CMS columns
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS badge text DEFAULT 'Post';
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS caption_en text DEFAULT '';
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS cta_url text DEFAULT '';
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS show boolean DEFAULT true;
ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS sort_order int DEFAULT 0;

-- Reels table (if not already present) & CMS columns
CREATE TABLE IF NOT EXISTS public.reels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text DEFAULT '',
  title_si text DEFAULT '',
  title_en text DEFAULT '',
  caption_si text DEFAULT '',
  caption_en text DEFAULT '',
  url text DEFAULT '',
  thumb_url text DEFAULT '',
  show boolean DEFAULT true,
  sort int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE public.reels ADD COLUMN IF NOT EXISTS title_si text DEFAULT '';
ALTER TABLE public.reels ADD COLUMN IF NOT EXISTS title_en text DEFAULT '';
ALTER TABLE public.reels ADD COLUMN IF NOT EXISTS caption_si text DEFAULT '';
ALTER TABLE public.reels ADD COLUMN IF NOT EXISTS caption_en text DEFAULT '';
ALTER TABLE public.reels ADD COLUMN IF NOT EXISTS thumb_url text DEFAULT '';
ALTER TABLE public.reels ADD COLUMN IF NOT EXISTS show boolean DEFAULT true;
ALTER TABLE public.reels ADD COLUMN IF NOT EXISTS sort int DEFAULT 0;

ALTER TABLE public.reels ENABLE ROW LEVEL SECURITY;
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'reels' AND policyname = 'reels_public_read') THEN
    CREATE POLICY reels_public_read ON public.reels FOR SELECT USING (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'reels' AND policyname = 'reels_admin_all') THEN
    CREATE POLICY reels_admin_all ON public.reels FOR ALL TO authenticated USING (true) WITH CHECK (true);
  END IF;
END $$;

-- Update the 4 item prices in public.items (if they exist)
UPDATE public.items SET price = 70, variants = '[{"label":"Single (1 pc)","price":70,"qty_step":1},{"label":"25 Pack","price":1750,"pack_qty":25},{"label":"50 Pack","price":3500,"pack_qty":50}]'::jsonb WHERE id = 'konda-kavum';
UPDATE public.items SET price = 60, variants = '[{"label":"Single (1 pc)","price":60,"qty_step":1},{"label":"25 Pack","price":1500,"pack_qty":25},{"label":"50 Pack","price":3000,"pack_qty":50}]'::jsonb WHERE id = 'mun-kavum';
UPDATE public.items SET price = 60, variants = '[{"label":"Single (1 pc)","price":60,"qty_step":1},{"label":"25 Pack","price":1500,"pack_qty":25},{"label":"50 Pack","price":3000,"pack_qty":50}]'::jsonb WHERE id = 'athirasa';
UPDATE public.items SET price = 40, variants = '[{"label":"Single (1 pc)","price":40,"qty_step":1},{"label":"25 Pack","price":1000,"pack_qty":25},{"label":"50 Pack","price":2000,"pack_qty":50}]'::jsonb WHERE id = 'kokis';
