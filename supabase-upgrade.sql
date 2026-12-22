-- =====================================================================
-- Sripa Foods — Safe Database Upgrade SQL for Supabase
-- Run this in Supabase Dashboard → SQL Editor → New query → Run.
-- Safe to re-run: preserves ALL existing orders, menu items, and reviews!
-- =====================================================================

-- 1. Add stock toggle column to items
ALTER TABLE public.items
  ADD COLUMN IF NOT EXISTS in_stock boolean NOT NULL DEFAULT true;

-- 2. Add promo code & discount columns to orders
ALTER TABLE public.orders
  ADD COLUMN IF NOT EXISTS promo_code text,
  ADD COLUMN IF NOT EXISTS discount_amount numeric(12,2) NOT NULL DEFAULT 0;

-- 3. Create promo_codes table for Offers / Discount Codes
CREATE TABLE IF NOT EXISTS public.promo_codes (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code text NOT NULL UNIQUE CHECK (char_length(trim(code)) BETWEEN 2 AND 32),
  discount_type text NOT NULL DEFAULT 'percent' CHECK (discount_type IN ('percent', 'fixed')),
  value numeric(12,2) NOT NULL CHECK (value > 0),
  min_order numeric(12,2) NOT NULL DEFAULT 0 CHECK (min_order >= 0),
  max_uses integer CHECK (max_uses IS NULL OR max_uses >= 1),
  uses_count integer NOT NULL DEFAULT 0 CHECK (uses_count >= 0),
  expires_at date,
  description text DEFAULT '',
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Force promo codes to be stored uppercase with no leading/trailing spaces
CREATE OR REPLACE FUNCTION public.normalize_promo_code()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.code := upper(trim(NEW.code));
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_normalize_promo_code ON public.promo_codes;
CREATE TRIGGER trg_normalize_promo_code
  BEFORE INSERT OR UPDATE ON public.promo_codes
  FOR EACH ROW EXECUTE FUNCTION public.normalize_promo_code();

-- 4. Security: enable RLS on promo_codes
ALTER TABLE public.promo_codes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "read active promos" ON public.promo_codes;
DROP POLICY IF EXISTS "admin promos" ON public.promo_codes;

CREATE POLICY "read active promos" ON public.promo_codes
  FOR SELECT TO anon, authenticated
  USING (active = true AND (expires_at IS NULL OR expires_at >= current_date));

CREATE POLICY "admin promos" ON public.promo_codes
  FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

-- 5. Safe increment function for promo code usage (called when an order is placed)
CREATE OR REPLACE FUNCTION public.increment_promo_use(p_code text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  UPDATE public.promo_codes
  SET uses_count = uses_count + 1
  WHERE code = upper(trim(p_code))
    AND active = true
    AND (expires_at IS NULL OR expires_at >= current_date)
    AND (max_uses IS NULL OR uses_count < max_uses);
END;
$$;

GRANT EXECUTE ON FUNCTION public.increment_promo_use(text) TO anon, authenticated;

-- 6. Clean up any accidentally saved private shop coordinates
UPDATE public.settings
SET data = data - 'shopLat' - 'shopLng'
WHERE data ? 'shopLat' OR data ? 'shopLng';

-- 7. Update public address to Galloluwa Buddhist Statue (if settings row exists)
UPDATE public.settings
SET data = data || jsonb_build_object(
  'address_si', 'ගල්ලොලුව බුද්ධ ප්‍රතිමාව අසල',
  'address_en', 'Near the Galloluwa Buddhist Statue',
  'mapQuery', 'Galloluwa Buddhist Statue, Sri Lanka'
)
WHERE id = 1;

-- 8. Update existing Butter Cake row price to Rs. 1,100 (optional: safe if row exists)
UPDATE public.items
SET price = 1100
WHERE lower(name_en) LIKE '%butter cake%' OR name_si LIKE '%බටර් කේක්%';

-- 9. Helpful indexes for fast admin dashboard & filtering
CREATE INDEX IF NOT EXISTS orders_created_at_idx ON public.orders(created_at DESC);
CREATE INDEX IF NOT EXISTS orders_status_idx ON public.orders(status);
CREATE INDEX IF NOT EXISTS promo_codes_active_idx ON public.promo_codes(active, code);

-- =====================================================================
-- OPTIONAL EXTRA SECURITY (Recommended):
-- Make sure "Allow new users to sign up" is DISABLED in Supabase:
-- Authentication → Providers / Sign-in settings → disable public sign-ups.
-- =====================================================================
