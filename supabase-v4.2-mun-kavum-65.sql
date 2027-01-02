-- Sripa Foods v4.2 SQL: Update Mun Kavum to Rs. 65 (25 Pack = 1625, 50 Pack = 3250)
UPDATE public.items SET price = 65, min_qty = 25,
  variants = '[{"label":"25 Pack","price":1625,"pack_qty":25},{"label":"50 Pack","price":3250,"pack_qty":50}]'::jsonb
  WHERE lower(name_en) LIKE '%mun%kavum%';

UPDATE public.posts SET caption_si = 'Rs. 65 · අවම ඇණවුම 25', caption_en = 'Rs. 65 per piece · Min. order: 25'
  WHERE lower(title_en) LIKE '%mun%kavum%';
