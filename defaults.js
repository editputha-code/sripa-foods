/* Sripa Foods v3 — Default Settings & Menu
   Safe fallback data used before Supabase loads (or if offline).
   Butter Cake (1 kg) = Rs. 1,100 | Email: sripafoods77@gmail.com
   Public landmark only (no home address). */
window.SRIPA_DEFAULTS = {
  settings: {
    minDaysAhead: 3,
    freeKm: 3,
    freeDeliveryMinQty: 100,
    deliveryFeePerKm: 60,
    maxDailyOrders: 8,
    shopStatus: "open", // open | busy | vacation
    shopStatusNote_si: "දැන් ඇණවුම් භාරගනී · දින 3කට කලින් දැනුම් දෙන්න",
    shopStatusNote_en: "Accepting orders now · Please order 3 days ahead",
    themePreset: "emerald", // emerald | avurudu | vesak | christmas
    countdownEnabled: false,
    countdownTitle_si: "අවුරුදු විශේෂ ඇණවුම් අවසන් වීමට තව",
    countdownTitle_en: "Seasonal pre-orders close in",
    countdownEnd: "",
    socialProofEnabled: true,
    promoEnabled: false,
    currencyRates: { LKR: 1, USD: 0.0033, GBP: 0.0026, AUD: 0.0051 },
    blackoutDates: [],
    mapQuery: "Galloluwa Buddhist Statue, Sri Lanka",
    phones: [
      { label: "WhatsApp / ඇණවුම්", number: "0770692016", whatsapp: true }
    ],
    emails: [
      { label: "Email", address: "sripafoods77@gmail.com" }
    ],
    socials: [
      { name: "Facebook", url: "https://www.facebook.com/sripafoods" }
    ],
    waTemplates: {
      confirm: "ආයුබෝවන් {name}! ඔබගේ Sripa Foods ඇණවුම ({order_id}) තහවුරු කළා. දිනය: {date}. මුළු මුදල: Rs. {total}. Advance: Rs. {advance}. ඉතිරි මුදල: Rs. {balance}.",
      advance: "ආයුබෝවන් {name}! {order_id} ඇණවුම තහවුරු කිරීමට කරුණාකර advance ගෙවීමේ slip photo එක මේ WhatsApp එකට එවන්න. මුළු මුදල: Rs. {total}.",
      ready: "ආයුබෝවන් {name}! ඔබගේ ඇණවුම ({order_id}) සූදානම්! ලබාගැනීමේ / delivery වේලාව තහවුරු කරන්න. ඉතිරි මුදල: Rs. {balance}.",
      thanks: "ස්තූතියි {name}! Sripa Foods කැවිලි රසවිඳින්න. ඔබේ අදහස වෙබ් අඩවියේ Review එකක් විදිහට දාන්න පුළුවන්: https://sripafoods.pages.dev/#reviews"
    },
    hero_images: [
      { url: "images/hero-assorted-sweets.jpg?v=4" },
      { url: "images/konda-kavum.jpg?v=3" },
      { url: "images/mun-kavum.jpg?v=3" },
      { url: "images/butter-cake.jpg?v=3" }
    ],
    hero_a_si: "සැබෑ රසට,",
    hero_b_si: "දොරකඩටම.",
    hero_a_en: "Authentic taste,",
    hero_b_en: "at your door.",
    hero_lead_si: "උසස් තත්ත්වයේ අමුද්‍රව්‍ය යොදා සම්ප්‍රදායික වට්ටෝරුවට අනුව නැවුම්ව සාදන කැවිලි සහ කේක්. කැමති දේ තෝරා WhatsApp එකෙන් ඇණවුම් කරන්න.",
    hero_lead_en: "Traditional Sri Lankan sweets and cakes, freshly crafted to order with premium ingredients. Pick your favourites and order through WhatsApp.",
    welcome_si: "ආයුබෝවන්! Sripa Foods ගැන විස්තර දැනගන්න කැමතියි.",
    welcome_en: "Hello Sripa Foods! I'd like to know more about your sweets and cakes.",
    address_si: "ගල්ලොලුව බුද්ධ ප්‍රතිමාව අසල",
    address_en: "Near the Galloluwa Buddhist Statue",
    address_note_si: "නිශ්චිත ලබාගැනීමේ වේලාව සහ මග සලකුණු WhatsApp එකෙන් තහවුරු කරනවා.",
    address_note_en: "Exact pickup time and directions are confirmed on WhatsApp.",
    hours_si: "පෙ.ව. 8.00 – ප.ව. 8.00 (WhatsApp ඇණවුම්)",
    hours_en: "8:00 AM – 8:00 PM (WhatsApp orders)",
    announce_si: "සම්ප්‍රදායික ලාංකීය කැවිලි සහ කේක් · ඇණවුම් දින {d}කට කලින් දැනුම් දෙන්න",
    announce_en: "Authentic Sri Lankan sweets & cakes, freshly crafted to order · Please order {d} days ahead",
    strip: [
      { si: "ඇණවුම අනුව නැවුම්ව සාදන ලදී", en: "Freshly crafted to order" },
      { si: "අයිතම {q}+ නම් කි.මී. {km}ක් ඇතුළත නොමිලේ ගෙනැවිත් දීම", en: "Free delivery within {km} km for {q}+ items" },
      { si: "ඇණවුම් දින {d}කට කලින් දැනුම් දෙන්න", en: "Please order {d} days ahead" }
    ],
    why: [
      { si: "උසස් ප්‍රමිතියෙන් නැවුම්ව සාදන කැවිලි සහ කේක්", en: "Freshly crafted sweets and cakes" },
      { si: "සම්ප්‍රදායික ලාංකීය රස", en: "Traditional Sri Lankan flavours" },
      { si: "ඇණවුම අනුව සාදන නිසා අලුත්", en: "Made to order, so always fresh" },
      { si: "අයිතම {q}+ නම් කි.මී. {km}ක් ඇතුළත නොමිලේ ගෙනැවිත් දීම", en: "Free delivery within {km} km for {q}+ items" },
      { si: "WhatsApp මගින් පහසු ඇණවුම්", en: "Easy ordering on WhatsApp" },
      { si: "විශාල ඇණවුම් සහ උත්සව ඇණවුම් භාර ගන්නවා", en: "Large and function orders welcome" }
    ],
    steps: [
      {
        h_si: "කැමති දේ තෝරන්න",
        h_en: "Choose what you like",
        p_si: "මෙනුවෙන්, Gift Box builder එකෙන් හෝ ඇණවුම් පෝරමයෙන් අයිතම තෝරන්න.",
        p_en: "Pick items from the menu, Gift Box builder, or the order form."
      },
      {
        h_si: "WhatsApp එකෙන් යවන්න",
        h_en: "Send it on WhatsApp",
        p_si: "නම, ස්ථානය, දිනය සහ (අවශ්‍ය නම්) payment slip photo එක WhatsApp එකෙන් එවන්න.",
        p_en: "Fill in your name, location, date, and optional payment slip photo, then send straight to our WhatsApp."
      },
      {
        h_si: "අපි තහවුරු කරලා ගෙනැවිත් දෙනවා",
        h_en: "We confirm and deliver",
        p_si: "අපි WhatsApp එකෙන් ඇණවුම තහවුරු කරලා, නැවුම්ව සාදා ඔබ තෝරපු දිනට ලබාදෙනවා.",
        p_en: "We confirm your order on WhatsApp, craft it fresh, and deliver on your chosen date."
      }
    ],
    faq: [
      {
        q_si: "ඇණවුම් කලින් දැනුම් දිය යුතුද?",
        q_en: "Do I need to order in advance?",
        a_si: "ඔව්, සෑම ඇණවුමක්ම නැවුම්ව සාදන නිසා අවම වශයෙන් දින {d}කට කලින් දැනුම් දෙන්න.",
        a_en: "Yes, every order is freshly crafted to order, so please order at least {d} days ahead."
      },
      {
        q_si: "Payment slip photo එක යවන්නේ කොහොමද?",
        q_en: "How do I send my payment slip photo?",
        a_si: "Order form එකෙන් slip photo එක upload කරන්නත් පුළුවන්, ඒක WhatsApp message එකට link එකක් විදිහට auto එනවා. නැත්නම් කෙලින්ම WhatsApp chat එකට attach කරලා එවන්න පුළුවන්.",
        a_en: "You can upload your slip in the order form (its link is auto-added to your WhatsApp message), or attach the photo directly inside our WhatsApp chat."
      },
      {
        q_si: "කැවිලි කී දවසක් නැවුම්ව තියාගන්න පුළුවන්ද?",
        q_en: "How long do the sweets stay fresh?",
        a_si: "කොණ්ඩ කැවුම්, මුං කැවුම්, කොකිස් වාතය නොයන භාජනයක දින 7–14ක් නැවුම්ව තියාගන්න පුළුවන්. කේක් සහ හෙලප දින 3–5ක් ඇතුළත ආහාරයට ගැනීම වඩාත් සුදුසුයි.",
        a_en: "Kavum and kokis stay fresh 7–14 days in an airtight container. Cakes and helapa are best enjoyed within 3–5 days."
      },
      {
        q_si: "ගෙනැවිත් දීම කොහොමද?",
        q_en: "How does delivery work?",
        a_si: "කි.මී. {km}ක් ඇතුළත අයිතම {q}ක් හෝ ඊට වැඩි ඇණවුම් නොමිලේ ගෙනැවිත් දෙනවා. අඩු ඇණවුම් සහ වැඩි දුර සඳහා ගාස්තුව WhatsApp එකෙන් දන්වනවා.",
        a_en: "Delivery within {km} km is free for orders of {q} or more items. For smaller orders and longer distances we'll confirm the charge on WhatsApp."
      },
      {
        q_si: "විශාල මංගල / දානේ ඇණවුම් භාර ගන්නවද?",
        q_en: "Do you take wedding or almsgiving bulk orders?",
        a_si: "ඔව්! අපේ Bulk Quote Calculator එකෙන් estimated මුදල බලලා හැකි තරම් කලින් WhatsApp එකෙන් දන්වන්න.",
        a_en: "Yes! Use our Bulk Quote Calculator to estimate quantities and cost, then contact us early on WhatsApp."
      },
      {
        q_si: "අමුද්‍රව්‍ය / අසාත්මිකතා ගැන දැනගන්න පුළුවන්ද?",
        q_en: "Can I find out about ingredients and allergies?",
        a_si: "එක් එක් අයිතමය click කළාම ingredients සහ shelf-life බලන්න පුළුවන්. විශේෂ සීමා ඇත්නම් sripafoods77@gmail.com හෝ WhatsApp එකෙන් අසන්න.",
        a_en: "Tap any item to see ingredients and shelf life. For special dietary needs, message us on WhatsApp or email sripafoods77@gmail.com."
      }
    ]
  },
  offers: [
    {
      id: "d1",
      title_si: "නොමිලේ ගෙනැවිත් දීමේ සේවාව (අයිතම 100+)",
      title_en: "Free delivery for 100+ items",
      body_si: "කි.මී. 3ක් ඇතුළත, අයිතම 100ක් හෝ ඊට වැඩි ඇණවුම් සඳහා ගෙනැවිත් දීම සම්පූර්ණයෙන්ම නොමිලේ. ඇණවුම් දින 3කට කලින් දැනුම් දෙන්න.",
      body_en: "Delivery within 3 km is completely free for orders of 100 or more items. Please order 3 days ahead.",
      image_url: "",
      active: true
    }
  ],
  posts: [
  {
    "image_url": "images/posts/post-00-full-menu.jpg",
    "title_si": "සම්පූර්ණ මෙනුව",
    "title_en": "Our Traditional Sweets & Cakes",
    "caption_si": "ගෙදරදීම අලුතින් සාදන කැවිලි සහ කේක්.",
    "caption_en": "Freshly homemade. Order 3 days in advance."
  },
  {
    "image_url": "images/posts/post-00-cakes-offer.jpg",
    "title_si": "කේක් විශේෂ දීමනාව",
    "title_en": "Special Offer — Homemade Cakes",
    "caption_si": "Butter Cake Rs. 1,100 · Cupcake Rs. 100",
    "caption_en": "Save Rs. 200 on Butter Cake & Rs. 20 on Cupcakes!"
  },
  {
    "image_url": "images/posts/post-07-konda-kavum.jpg",
    "title_si": "කොණ්ඩ කැවුම්",
    "title_en": "Konda Kavum",
    "caption_si": "Rs. 90 · අවම ඇණවුම 25",
    "caption_en": "Rs. 90 per piece · Min. order: 25"
  },
  {
    "image_url": "images/posts/post-08-mun-kavum.jpg",
    "title_si": "මුං කැවුම්",
    "title_en": "Mun Kavum",
    "caption_si": "Rs. 80 · අවම ඇණවුම 25",
    "caption_en": "Rs. 80 per piece · Min. order: 25"
  },
  {
    "image_url": "images/posts/post-10-athirasa.jpg",
    "title_si": "අතිරස",
    "title_en": "Athirasa",
    "caption_si": "Rs. 70 · අවම ඇණවුම 25",
    "caption_en": "Rs. 70 per piece · Min. order: 25"
  },
  {
    "image_url": "images/posts/post-09-weli-thalapa.jpg",
    "title_si": "වැලි තලප",
    "title_en": "Weli Thalapa",
    "caption_si": "Rs. 70 · අවම ඇණවුම 25",
    "caption_en": "Rs. 70 per piece · Min. order: 25"
  },
  {
    "image_url": "images/posts/post-05-helapa.jpg",
    "title_si": "හෙලප",
    "title_en": "Helapa",
    "caption_si": "Rs. 70 · අවම ඇණවුම 25",
    "caption_en": "Rs. 70 per piece · Min. order: 25"
  },
  {
    "image_url": "images/posts/post-06-mung-guli.jpg",
    "title_si": "මුං ගුලි",
    "title_en": "Mung Guli",
    "caption_si": "Rs. 65 · අවම ඇණවුම 25",
    "caption_en": "Rs. 65 per piece · Min. order: 25"
  },
  {
    "image_url": "images/posts/post-03-aggala.jpg",
    "title_si": "අග්ගලා",
    "title_en": "Aggala",
    "caption_si": "Rs. 60 · අවම ඇණවුම 25",
    "caption_en": "Rs. 60 per piece · Min. order: 25"
  },
  {
    "image_url": "images/posts/post-02-kokis.jpg",
    "title_si": "කොකිස්",
    "title_en": "Kokis",
    "caption_si": "Rs. 50 · අවම ඇණවුම 25",
    "caption_en": "Rs. 50 per piece · Min. order: 25"
  },
  {
    "image_url": "images/posts/post-04-butter-cake.jpg",
    "title_si": "බටර් කේක් (1kg)",
    "title_en": "Butter Cake (1 kg)",
    "caption_si": "Rs. 1,100 · අවම ඇණවුම 1 kg",
    "caption_en": "Rs. 1,100 · 1 kg · Min. order: 1 kg"
  },
  {
    "image_url": "images/posts/post-01-cupcake.jpg",
    "title_si": "කප්කේක්",
    "title_en": "Cupcake",
    "caption_si": "Rs. 100 · අවම ඇණවුම 10",
    "caption_en": "Rs. 100 per piece · Min. order: 10"
  }
],
  items: [
    {
      id: "konda-kavum", cat: "sweet", img: "images/konda-kavum.jpg?v=3", price: 90, min: 25, in_stock: true, bulk: true, show: true,
      tags: ["traditional", "eggless"],
      shelf_life: "10–14 days",
      ingredients: "Rice flour, kithul treacle, wheat flour, coconut oil, salt",
      cost_price: 50,
      variants: [
        { label: "Single (1 pc)", price: 90, qty_step: 1 },
        { label: "25 Pack", price: 2250, pack_qty: 25 },
        { label: "50 Pack", price: 4500, pack_qty: 50 }
      ],
      n: { si: "කොණ්ඩ කැවුම්", en: "Konda Kavum" },
      u: { si: "කැවුම", en: "kavum" },
      d: { si: "කිතුල් පැණි සහ හාල්පිටි වලින් බැදගත්, උඩින් කොණ්ඩයක් වැනි හැඩයක් සහිත සම්ප්‍රදායික කැවුම.", en: "Traditional oil cake fried in treacle and rice-flour batter, with its signature topknot." }
    },
    {
      id: "mun-kavum", cat: "sweet", img: "images/mun-kavum.jpg?v=3", price: 80, min: 25, in_stock: true, bulk: true, show: true,
      tags: ["traditional", "eggless"],
      shelf_life: "10–14 days",
      ingredients: "Mung bean flour, rice flour, kithul treacle, turmeric, coconut oil",
      cost_price: 45,
      variants: [
        { label: "Single (1 pc)", price: 80, qty_step: 1 },
        { label: "25 Pack", price: 2000, pack_qty: 25 },
        { label: "50 Pack", price: 4000, pack_qty: 50 }
      ],
      n: { si: "මුං කැවුම්", en: "Mun Kavum" },
      u: { si: "කැවුම", en: "kavum" },
      d: { si: "මුං ඇට පිටි සහ පැණි වලින් සාදන, දියමන්ති හැඩැති මෘදු කැවුම.", en: "Diamond-shaped, soft and sweet kavum made with mung bean flour and treacle." }
    },
    {
      id: "athirasa", cat: "sweet", img: "images/athirasa.jpg?v=3", price: 70, min: 25, in_stock: true, bulk: true, show: true,
      tags: ["traditional", "eggless"],
      shelf_life: "7–10 days",
      ingredients: "Rice flour, jaggery/treacle, cardamom, coconut oil",
      cost_price: 38,
      variants: [
        { label: "Single (1 pc)", price: 70, qty_step: 1 },
        { label: "25 Pack", price: 1750, pack_qty: 25 },
        { label: "50 Pack", price: 3500, pack_qty: 50 }
      ],
      n: { si: "අතිරස", en: "Athirasa" },
      u: { si: "අතිරස", en: "athirasa" },
      d: { si: "හාල්පිටි සහ පැණි වලින් සාදා බැදගත්, සුවඳ මුසු මෘදු පැණි රස අතිරසය.", en: "Soft, fragrant rice flour and jaggery disc, fried until golden." }
    },
    {
      id: "aggala", cat: "sweet", img: "images/aggala.jpg?v=3", price: 60, min: 25, in_stock: true, bulk: true, show: true,
      tags: ["traditional", "eggless", "less-sugar"],
      shelf_life: "10–14 days",
      ingredients: "Roasted rice flour, jaggery, pepper, scraped coconut",
      cost_price: 30,
      variants: [
        { label: "Single (1 pc)", price: 60, qty_step: 1 },
        { label: "25 Pack", price: 1500, pack_qty: 25 }
      ],
      n: { si: "අග්ගලා", en: "Aggala" },
      u: { si: "අග්ගලා ගෙඩියක්", en: "aggala ball" },
      d: { si: "බැදපු සහල් පිටි සහ පැණි වලින් සාදන, පරම්පරාගත රසැති අග්ගලා ගෙඩි.", en: "Traditional sweet balls made with roasted rice flour and jaggery." }
    },
    {
      id: "welithalapa", cat: "sweet", img: "images/weli-thalapa.jpg?v=3", price: 70, min: 25, in_stock: true, bulk: true, show: true,
      tags: ["traditional", "eggless"],
      shelf_life: "4–6 days",
      ingredients: "Rice flour, fresh coconut, kithul treacle, cardamom",
      cost_price: 38,
      variants: [
        { label: "Single (1 pc)", price: 70, qty_step: 1 },
        { label: "25 Pack", price: 1750, pack_qty: 25 }
      ],
      n: { si: "වැලි තලප", en: "Weli Thalapa" },
      u: { si: "කෑල්ල", en: "piece" },
      d: { si: "හාල්පිටි, පොල් සහ පැණි මිශ්‍ර කර තම්බා සාදන සම්ප්‍රදායික රසකැවිල්ල.", en: "A traditional steamed sweet of rice flour, coconut and jaggery." }
    },
    {
      id: "helapa", cat: "sweet", img: "images/helapa.jpg?v=3", price: 70, min: 25, in_stock: true, bulk: true, show: true,
      tags: ["traditional", "eggless", "less-sugar"],
      shelf_life: "2–3 days",
      ingredients: "Kurakkan flour, rice flour, coconut, jaggery, wrapped in kenda leaf",
      cost_price: 38,
      variants: [
        { label: "Single (1 pc)", price: 70, qty_step: 1 },
        { label: "25 Pack", price: 1750, pack_qty: 25 }
      ],
      n: { si: "හෙලප", en: "Helapa" },
      u: { si: "හෙලප", en: "helapa" },
      d: { si: "කොළයක ඔතා තම්බා ගන්නා, පොල් සහ පැණි පුරවපු සුවඳ කැවිල්ල.", en: "A leaf-wrapped steamed sweet filled with coconut and jaggery." }
    },
    {
      id: "mung-guli", cat: "sweet", img: "images/mung-guli.jpg?v=3", price: 65, min: 25, in_stock: true, bulk: true, show: true,
      tags: ["traditional", "eggless"],
      shelf_life: "7–10 days",
      ingredients: "Roasted green gram, kithul treacle, wheat flour batter, coconut oil",
      cost_price: 35,
      variants: [
        { label: "Single (1 pc)", price: 65, qty_step: 1 },
        { label: "25 Pack", price: 1625, pack_qty: 25 }
      ],
      n: { si: "මුං ගුලි", en: "Mung Guli" },
      u: { si: "ගුලියක්", en: "guli" },
      d: { si: "බැදපු මුං ඇට සහ කිතුල් පැණි වලින් සාදා, ලා පිටි මිශ්‍රණයක ගල්වා බැදගත්, උඩින් කුරකුරු ඇතුළතින් මෘදු කැවිල්ල.", en: "A roasted green gram and kithul treacle filling coated in a light batter and deep-fried: crisp outside, soft inside." }
    },
    {
      id: "kokis", cat: "sweet", img: "images/kokis.jpg?v=3", price: 50, min: 25, in_stock: true, bulk: true, show: true,
      tags: ["traditional", "eggless"],
      shelf_life: "14–21 days",
      ingredients: "Rice flour, thick coconut milk, turmeric, salt, coconut oil",
      cost_price: 25,
      variants: [
        { label: "Single (1 pc)", price: 50, qty_step: 1 },
        { label: "25 Pack", price: 1250, pack_qty: 25 },
        { label: "50 Pack", price: 2500, pack_qty: 50 }
      ],
      n: { si: "කොකිස්", en: "Kokis" },
      u: { si: "කොකිස්", en: "kokis" },
      d: { si: "හාල්පිටි සහ පොල්කිරි වලින් සාදා, මල් හැඩැති අච්චුවකින් බැදගත් කුරකුරු කොකිස්.", en: "Crisp, flower-shaped rice flour and coconut milk fritters, fried in a traditional mould." }
    },
    {
      id: "cupcake", cat: "cake", img: "images/cupcake.jpg?v=3", price: 100, min: 10, in_stock: true, bulk: false, show: true,
      tags: ["fresh"],
      shelf_life: "3–5 days",
      ingredients: "Butter, sugar, eggs, wheat flour, vanilla, milk",
      cost_price: 55,
      variants: [
        { label: "10 Cupcakes", price: 1000, pack_qty: 10 },
        { label: "20 Cupcakes", price: 2000, pack_qty: 20 }
      ],
      n: { si: "කප්කේක්", en: "Cupcakes" },
      u: { si: "කප්කේක්", en: "cupcake" },
      d: { si: "ක්‍රීම් අයිසින් නැති, මෘදු සහ සුවඳ සාමාන්‍ය කප්කේක්.", en: "Soft, fluffy plain cupcakes, baked fresh (no icing)." }
    },
    {
      id: "butter-cake", cat: "cake", img: "images/butter-cake.jpg?v=3", price: 1100, min: 1, in_stock: true, bulk: false, show: true,
      tags: ["fresh"],
      shelf_life: "4–5 days",
      ingredients: "Pure butter, sugar, eggs, wheat flour, vanilla",
      cost_price: 680,
      variants: [
        { label: "500 g", price: 600, weight: "500g" },
        { label: "1 kg", price: 1100, weight: "1kg" },
        { label: "2 kg", price: 2200, weight: "2kg" }
      ],
      n: { si: "බටර් කේක්", en: "Butter Cake" },
      u: { si: "කේක් (කිලෝ 1)", en: "cake (1 kg)" },
      d: { si: "බටර් සුවඳින් පිරුණු, මෘදු සහ තෙත් බටර් කේක්. ප්‍රමාණය සහ සැරසිලි ගැන WhatsApp එකෙන් අසන්න.", en: "Rich, moist butter cake sold as a whole 1 kg cake. Ask us on WhatsApp for sizes and decoration." }
    }
  ]
};
