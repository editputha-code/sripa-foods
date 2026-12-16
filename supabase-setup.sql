-- Sripa Foods setup — paste the full script into Supabase SQL Editor and Run.
-- Customer order details are NOT publicly readable. Disable public sign-ups
-- in Supabase Authentication settings; create only the owner's admin account.

create table if not exists public.settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb
);
create table if not exists public.items (
  id bigint generated always as identity primary key,
  name_si text not null default '', name_en text default '', cat text not null default 'sweet',
  price numeric(12,2), unit_si text default '', unit_en text default '',
  desc_si text default '', desc_en text default '', image_url text,
  min_qty int not null default 1, bulk boolean not null default true,
  show boolean not null default true, sort int not null default 0,
  check (cat in ('sweet','cake')), check (price is null or price >= 0), check (min_qty >= 1)
);
create table if not exists public.offers (
  id bigint generated always as identity primary key,
  title_si text default '', title_en text default '', body_si text default '', body_en text default '',
  image_url text, active boolean not null default true, sort int not null default 0
);
create table if not exists public.reels (
  id bigint generated always as identity primary key,
  title_si text default '', title_en text default '', kind text not null default 'Reel',
  platform text not null default 'YouTube', url text not null, thumb_url text,
  show boolean not null default true, sort int not null default 0
);
create table if not exists public.reviews (
  id bigint generated always as identity primary key,
  name text not null check (char_length(trim(name)) between 2 and 60),
  rating int not null default 5 check (rating between 1 and 5),
  text text not null check (char_length(trim(text)) between 2 and 500),
  approved boolean not null default false, created_at timestamptz not null default now()
);
create table if not exists public.orders (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null, phone text not null, email text, occasion text, people int,
  items jsonb not null, total_qty int not null, est_total numeric(12,2),
  method text not null, address text, date text not null, time text, notes text, allergy text,
  lat double precision, lng double precision, status text not null default 'new'
);

-- Upgrade older tables from the previous project version without deleting orders.
alter table public.items add column if not exists min_qty int not null default 1;
alter table public.items add column if not exists bulk boolean not null default true;
alter table public.orders add column if not exists lat double precision;
alter table public.orders add column if not exists lng double precision;
alter table public.orders add column if not exists status text not null default 'new';

-- Bounds/checks for anonymous submissions (not a substitute for a server-side rate limit).
do $$ begin
  if not exists (select 1 from pg_constraint where conname='orders_name_length') then
    alter table public.orders add constraint orders_name_length check (name is not null and char_length(trim(name)) between 2 and 80);
  end if;
  if not exists (select 1 from pg_constraint where conname='orders_phone_sl') then
    alter table public.orders add constraint orders_phone_sl check (phone is not null and phone ~ '^0[0-9]{9}$');
  end if;
  if not exists (select 1 from pg_constraint where conname='orders_email_length') then
    alter table public.orders add constraint orders_email_length check (email is null or char_length(email) <= 254);
  end if;
  if not exists (select 1 from pg_constraint where conname='orders_valid_method') then
    alter table public.orders add constraint orders_valid_method check (method is not null and method in ('free','far','pickup'));
  end if;
  if not exists (select 1 from pg_constraint where conname='orders_items_array') then
    alter table public.orders add constraint orders_items_array check (items is not null and jsonb_typeof(items)='array' and jsonb_array_length(items) between 1 and 50);
  end if;
  if not exists (select 1 from pg_constraint where conname='orders_total_qty') then
    alter table public.orders add constraint orders_total_qty check (total_qty is not null and total_qty between 1 and 9999);
  end if;
  if not exists (select 1 from pg_constraint where conname='orders_delivery_pin') then
    alter table public.orders add constraint orders_delivery_pin check (
      method='pickup' or (char_length(trim(coalesce(address,''))) between 12 and 300
      and lat is not null and lng is not null and lat between -90 and 90 and lng between -180 and 180)
    );
  end if;
  if not exists (select 1 from pg_constraint where conname='orders_status_values') then
    alter table public.orders add constraint orders_status_values check (status is not null and status in ('new','confirmed','delivered','cancelled'));
  end if;
  if not exists (select 1 from pg_constraint where conname='orders_date_format') then
    alter table public.orders add constraint orders_date_format check (date is not null and date ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$');
  end if;
  if not exists (select 1 from pg_constraint where conname='orders_notes_length') then
    alter table public.orders add constraint orders_notes_length check ((notes is null or char_length(notes)<=500) and (allergy is null or char_length(allergy)<=300));
  end if;
end $$;

-- Remove coordinates accidentally stored by any older settings version.
update public.settings set data = data - 'shopLat' - 'shopLng' where data ? 'shopLat' or data ? 'shopLng';

alter table public.settings enable row level security;
alter table public.items enable row level security;
alter table public.offers enable row level security;
alter table public.reels enable row level security;
alter table public.reviews enable row level security;
alter table public.orders enable row level security;

-- Re-runnable policy definitions.
drop policy if exists "read settings" on public.settings;
drop policy if exists "admin settings" on public.settings;
drop policy if exists "read items" on public.items;
drop policy if exists "admin items" on public.items;
drop policy if exists "read offers" on public.offers;
drop policy if exists "admin offers" on public.offers;
drop policy if exists "read reels" on public.reels;
drop policy if exists "admin reels" on public.reels;
drop policy if exists "read reviews" on public.reviews;
drop policy if exists "send review" on public.reviews;
drop policy if exists "admin reviews" on public.reviews;
drop policy if exists "send order" on public.orders;
drop policy if exists "admin orders" on public.orders;

create policy "read settings" on public.settings for select to anon, authenticated using (true);
create policy "admin settings" on public.settings for all to authenticated using (true) with check (true);
create policy "read items" on public.items for select to anon, authenticated using (show=true);
create policy "admin items" on public.items for all to authenticated using (true) with check (true);
create policy "read offers" on public.offers for select to anon, authenticated using (active=true);
create policy "admin offers" on public.offers for all to authenticated using (true) with check (true);
create policy "read reels" on public.reels for select to anon, authenticated using (show=true);
create policy "admin reels" on public.reels for all to authenticated using (true) with check (true);
create policy "read reviews" on public.reviews for select to anon, authenticated using (approved=true);
create policy "send review" on public.reviews for insert to anon, authenticated with check (approved=false);
create policy "admin reviews" on public.reviews for all to authenticated using (true) with check (true);
-- Anonymous customers can submit an order, but cannot read, update, or delete orders.
create policy "send order" on public.orders for insert to anon, authenticated with check (status='new');
create policy "admin orders" on public.orders for all to authenticated using (true) with check (true);

-- Product/media images are public; no customer data is stored in this bucket.
insert into storage.buckets(id,name,public) values('media','media',true) on conflict (id) do update set public=true;
drop policy if exists "read media" on storage.objects;
drop policy if exists "admin add media" on storage.objects;
drop policy if exists "admin edit media" on storage.objects;
drop policy if exists "admin delete media" on storage.objects;
create policy "read media" on storage.objects for select using (bucket_id='media');
create policy "admin add media" on storage.objects for insert to authenticated with check (bucket_id='media');
create policy "admin edit media" on storage.objects for update to authenticated using (bucket_id='media') with check (bucket_id='media');
create policy "admin delete media" on storage.objects for delete to authenticated using (bucket_id='media');

create index if not exists orders_created_at_idx on public.orders(created_at desc);
create index if not exists reviews_approved_created_at_idx on public.reviews(approved, created_at desc);
