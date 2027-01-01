-- Sripa Foods v4.1 SQL: Remove Single (1 pc) & 500 g options + fix Konda Kavum & Athirasa prices
UPDATE public.items SET price = 70, min_qty = 25,
  variants = '[{"label":"25 Pack","price":1750,"pack_qty":25},{"label":"50 Pack","price":3500,"pack_qty":50}]'::jsonb
  WHERE lower(name_en) LIKE '%konda%';

UPDATE public.items SET price = 60, min_qty = 25,
  variants = '[{"label":"25 Pack","price":1500,"pack_qty":25},{"label":"50 Pack","price":3000,"pack_qty":50}]'::jsonb
  WHERE lower(name_en) LIKE '%mun%kavum%';

UPDATE public.items SET price = 60, min_qty = 25,
  variants = '[{"label":"25 Pack","price":1500,"pack_qty":25},{"label":"50 Pack","price":3000,"pack_qty":50}]'::jsonb
  WHERE lower(name_en) LIKE '%athirasa%';

UPDATE public.items SET price = 60, min_qty = 25,
  variants = '[{"label":"25 Pack","price":1500,"pack_qty":25},{"label":"50 Pack","price":3000,"pack_qty":50}]'::jsonb
  WHERE lower(name_en) LIKE '%aggala%';

UPDATE public.items SET price = 70, min_qty = 25,
  variants = '[{"label":"25 Pack","price":1750,"pack_qty":25},{"label":"50 Pack","price":3500,"pack_qty":50}]'::jsonb
  WHERE lower(name_en) LIKE '%weli%';

UPDATE public.items SET price = 70, min_qty = 25,
  variants = '[{"label":"25 Pack","price":1750,"pack_qty":25},{"label":"50 Pack","price":3500,"pack_qty":50}]'::jsonb
  WHERE lower(name_en) LIKE '%helapa%';

UPDATE public.items SET price = 65, min_qty = 25,
  variants = '[{"label":"25 Pack","price":1625,"pack_qty":25},{"label":"50 Pack","price":3250,"pack_qty":50}]'::jsonb
  WHERE lower(name_en) LIKE '%guli%';

UPDATE public.items SET price = 40, min_qty = 25,
  variants = '[{"label":"25 Pack","price":1000,"pack_qty":25},{"label":"50 Pack","price":2000,"pack_qty":50}]'::jsonb
  WHERE lower(name_en) LIKE '%kokis%';

UPDATE public.items SET price = 100, min_qty = 10,
  variants = '[{"label":"10 Cupcakes","price":1000,"pack_qty":10},{"label":"20 Cupcakes","price":2000,"pack_qty":20}]'::jsonb
  WHERE lower(name_en) LIKE '%cupcake%';

UPDATE public.items SET price = 1100, min_qty = 1,
  variants = '[{"label":"1 kg","price":1100,"weight":"1kg"},{"label":"2 kg","price":2200,"weight":"2kg"}]'::jsonb
  WHERE lower(name_en) LIKE '%butter%';
