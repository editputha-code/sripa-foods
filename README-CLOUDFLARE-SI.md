# Sripa Foods — GitHub → Cloudflare Pages + Supabase Upgrade Guide

මේ අලුත් build එක **Netlify watermark නැතුව** Cloudflare Pages වල fast විදියට run කරන්න සහ Advanced Admin Panel එක පාවිච්චි කරන්න සූදානම්.

## 1. ඔයාගේ GitHub Repo (`editputha-code/sripa-foods`) එකේ කරන්න ඕන දේ

**Delete කරන්න එපා:**

* `images/` folder එක (ඒක එහෙමම තියන්න!)

* `config.js` file එක (ඔයා දැනටමත් Supabase keys දාලා තියෙන නිසා ඒක overwrite කරන්න එපා!)

* `favicon.png`

**Replace / Upload කරන්න (මේ අලුත් files ටික):**

* `index.html`

* `admin.html`

* `defaults.js`

* `_headers` (Cloudflare Pages security & caching headers)

* `supabase-upgrade.sql`

## 2. Supabase Database Upgrade (විනාඩි 1ක් යයි)

1. ඔයාගේ Supabase Dashboard (`sripa-foods`) එකට යන්න.

2. **SQL Editor** → **New query** click කරන්න.

3. `supabase-upgrade.sql` එකේ තියෙන සම්පූර්ණ code එක paste කරලා **Run** ඔබන්න.

   * මේකෙන් දැනට තියෙන orders, items, reviews කිසිම එකක් delete වෙන්නේ **නැහැ**.

   * අලුතින් `promo_codes` table එක, `in_stock` toggle එක, Butter Cake (1kg) මිල **රු. 1,100**, සහ public address එක **Near the Galloluwa Buddhist Statue** යාවත්කාලීන වෙනවා.

## 3. Cloudflare Pages වලට Deploy කරන්න (Netlify Watermark නැතුව)

1. [Cloudflare Dashboard](https://www.google.com/search?q=https%3A%2F%2Fdash.cloudflare.com%2F) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.

2. ඔයාගේ `editputha-code/sripa-foods` GitHub repo එක select කරන්න.

3. Build settings මෙහෙම තියන්න:

   * **Framework preset:** `None`

   * **Build command:** *(හිස්ව තියන්න)*

   * **Build output directory:** `/` *(හෝ `.`)*

4. **Save and Deploy** click කරන්න.

5. විනාඩියකින් `https://sripa-foods.pages.dev` වගේ clean, watermark-free URL එකක් ලැබේ!
   (Admin Panel URL එක: `https://sripa-foods.pages.dev/admin.html`)

## 4. Admin Security Tip

Supabase Dashboard → **Authentication → Sign-in / Providers** වල **Allow new users to sign up** කියන එක **OFF** කරලා තියන්න. එතකොට ඔයාට පමණයි admin panel එකට login වෙන්න පුළුවන්.