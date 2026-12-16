# Sripa Foods — වෙබ් අඩවිය upload කිරීමේ මාර්ගෝපදේශය

මෙම folder එකේ Netlify/GitHub වෙත දාන්න සූදානම් static website එක ඇත.

## අඩංගු ෆයිල්

- `index.html` — සිංහල/English වෙබ් අඩවිය, මෙනුව, ඇණවුම් form එක
- `admin.html` — private admin panel
- `defaults.js` — මුල් මෙනුව, මිල, අන්තර්ගතය සහ business settings
- `config.js` — Supabase project URL සහ public anon key (දැනට හිස්)
- `supabase-setup.sql` — database, security rules, media storage එක සකස් කිරීම
- `images/` — ලාංඡනය, ලබාදුන් ඡායාරූප සහ අලුතින් සකස් කළ food photos

## පළමුව දැනගත යුතු දේ

`config.js` හි Supabase තොරතුරු දානතුරු වෙබ් අඩවියේ default මෙනුව පෙන්වයි, ඇණවුම WhatsApp වෙත සකස් කරයි. නමුත් orders database එකට සුරැකීම, admin login/edit කිරීම, user reviews යැවීම සඳහා Supabase සකස් කිරීම අනිවාර්යයි. මෙම demo එකට hosting/backend ගිණුම් වෙත ප්‍රවේශය ලබා දී නැති නිසා දැනටමත් තිබෙන Netlify URL එකට මම සෘජුව publish කළේ නැහැ.

## Supabase free project එක සකස් කිරීම

1. Supabase හි project එකක් සාදන්න.
2. **SQL Editor** → **New query** තෝරා `supabase-setup.sql` හි සම්පූර්ණ අන්තර්ගතය paste කර **Run** කරන්න.
3. **Authentication → Settings / Sign-in** හි public sign-ups (new user signups) අක්‍රිය කරන්න. ඔබට පමණක් admin account එකක් Dashboard හි **Authentication → Users → Add user** මගින් සාදන්න. Admin password එක කිසිවිටෙක website code එකට දාන්න එපා.
4. **Project Settings → API** වෙතින් Project URL සහ `anon` / publishable public key එක ගන්න.
5. `config.js` විවෘත කර `SUPABASE_URL` සහ `SUPABASE_ANON_KEY` හි හිස් තැන් පුරවන්න. `service_role` හෝ secret key එක කිසිවිටෙක දාන්න එපා.
6. `admin.html` වෙත ගොස් ඔබ සාදපු email/password එකෙන් login වන්න. **මෙනුව** → `Default මෙනුව import කරන්න` button එකෙන් මුල් items දාගන්න. Settings tab එකේ Save කර defaults පළමු වරට දාගන්න.

> ආරක්ෂාව: පාරිභෝගික orders වල නම, දුරකථනය, ලිපිනය සහ map pin එක anon/public users ට කියවිය නොහැක. Admin sign-up අක්‍රිය කර තබන්න. `config.js` හි public anon key එක website එකෙන් පෙනීම සාමාන්‍ය දෙයකි; secret/service-role key එකක් නම් කිසිදා publish නොකරන්න.

## GitHub → Netlify

1. GitHub හි `sripa-foods` repository එකට මෙම folder එකේ **ඇතුළත සියලුම files සහ `images/` folder එක** upload කරන්න (`index.html` repository root එකේම තිබිය යුතුයි).
2. Netlify → **Add new site → Import an existing project** → GitHub repo එක තෝරන්න.
3. Build command හිස්ව තබා, Publish directory ලෙස `.` තෝරන්න. Deploy කරන්න.
4. Netlify site settings හි site name `sripa-foods` ලෙස සකස් කළ හැකියි; එවිට `sripa-foods.netlify.app` ලැබේ (නම දැනටමත් වෙනත් කෙනෙකු ගෙන තිබේ නම් වෙන නමක් අවශ්‍ය විය හැක).

## ඡායාරූප සහ ප්‍රසිද්ධ ස්ථානය

- `images/` හි ඇති product photos කිහිපයක් ඔබ ලබාදුන් originals optimize කර ඇත. අලුතින් සාදන ලද hero, මුං ගුලි සහ වැලි තලප photos උසස් තත්ත්වයේ **illustrative AI food images** වේ; ඇත්ත product එකට වෙනස් නම් publish කිරීමට පෙර ඔබේම photos වලින් මාරු කරන්න.
- නිශ්චිත නිවසේ ලිපිනය හෝ coordinates public settings/map එකට දාන්න එපා. Map එකේ public search එක Galloluwa Buddhist Statue landmark එක පමණක් යොදා ගනී. Order එකේ customer pin එක admin/WhatsApp වෙත පමණක් යයි.
- නිවසේ coordinates public නොකරන නිසා website එක දුර ස්වයංක්‍රීයව මැනීමක් නොකරයි. පාරිභෝගිකයා `කි.මී. 3 ඇතුළත` / `ඊට වැඩි` තෝරා map pin එක දෙයි; ඔබ WhatsApp එකෙන් දුර/ගාස්තුව තහවුරු කරන්න.

## වෙනස් කළ හැකි default තොරතුරු

Admin panel එකෙන් menu, offers, videos, reviews approval, business details, social links, announcement strip, hero, FAQ, order days, free-delivery distance/item count, phone/email සහ delivery note වෙනස් කළ හැකියි. Default මිල ගණන් ඔබ ලබාදුන් list එකට අනුව ඇත. Payment methods සහ pickup time තවම සාමාන්‍ය WhatsApp confirmation මත පවතී.
