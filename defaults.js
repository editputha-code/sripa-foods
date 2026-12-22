/* Sripa Foods — Default Settings & Menu
   Safe fallback data used before Supabase loads (or if offline).
   Butter Cake (1 kg) = Rs. 1,100 | Public landmark only (no home address). */
window.SRIPA_DEFAULTS = {
  settings: {
    minDaysAhead: 3,
    freeKm: 3,
    freeDeliveryMinQty: 100,
    mapQuery: "Galloluwa Buddhist Statue, Sri Lanka",
    phones: [
      { label: "WhatsApp / ඇණවුම්", number: "0770692016", whatsapp: true }
    ],
    emails: [],
    socials: [
      { name: "Facebook", url: "https://www.facebook.com/sripafoods" }
    ],
    hero_images: [
      { url: "images/hero-assorted-sweets.jpg" },
      { url: "images/konda-kavum.jpg" },
      { url: "images/mun-kavum.jpg" },
      { url: "images/butter-cake.jpg" }
    ],
    hero_a_si: "ගෙදර රසට,",
    hero_b_si: "දොරකඩටම.",
    hero_a_en: "Home taste,",
    hero_b_en: "at your door.",
    hero_lead_si: "ගෙදරදීම අලුතින් සාදන සම්ප්‍රදායික කැවිලි සහ කේක්. කැමති දේ තෝරලා WhatsApp එකෙන් ඇණවුම් කරන්න.",
    hero_lead_en: "Traditional Sri Lankan sweets and cakes, freshly made in our home kitchen. Pick your favourites and order through WhatsApp.",
    welcome_si: "ආයුබෝවන්! Sripa Foods ගැන විස්තර දැනගන්න කැමතියි.",
    welcome_en: "Hello Sripa Foods! I'd like to know more about your sweets and cakes.",
    address_si: "ගල්ලොලුව බුද්ධ ප්‍රතිමාව අසල",
    address_en: "Near the Galloluwa Buddhist Statue",
    address_note_si: "නිශ්චිත ලබාගැනීමේ වේලාව සහ මග සලකුණු WhatsApp එකෙන් තහවුරු කරනවා.",
    address_note_en: "Exact pickup time and directions are confirmed on WhatsApp.",
    hours_si: "පෙ.ව. 8.00 – ප.ව. 8.00 (WhatsApp ඇණවුම්)",
    hours_en: "8:00 AM – 8:00 PM (WhatsApp orders)",
    announce_si: "ගෙදරදීම සාදන කැවිලි සහ කේක් · බටර් කේක් (1kg) රු. 1,100 · ඇණවුම් දින {d}කට කලින් දැනුම් දෙන්න",
    announce_en: "Home-made sweets & cakes · Butter Cake (1kg) Rs. 1,100 · Please order {d} days ahead",
    strip: [
      { si: "ගෙදරදීම අලුතින් සාදන ලදී", en: "Freshly made at home" },
      { si: "අයිතම {q}+ නම් කි.මී. {km}ක් ඇතුළත නොමිලේ ගෙනැවිත් දීම", en: "Free delivery within {km} km for {q}+ items" },
      { si: "ඇණවුම් දින {d}කට කලින් දැනුම් දෙන්න", en: "Please order {d} days ahead" }
    ],
    why: [
      { si: "ගෙදරදීම අලුතින් සාදන කැවිලි සහ කේක්", en: "Sweets and cakes freshly made at home" },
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
        p_si: "මෙනුවෙන් හෝ ඇණවුම් පෝරමයේ ලැයිස්තුවෙන් අයිතම සහ ප්‍රමාණය තෝරන්න.",
        p_en: "Pick items and quantities from the menu or from the list in the order form."
      },
      {
        h_si: "WhatsApp එකෙන් යවන්න",
        h_en: "Send it on WhatsApp",
        p_si: "නම, ස්ථානය සහ අවශ්‍ය දිනය පුරවලා යවන්න. ඇණවුම කෙලින්ම අපේ WhatsApp එකට එනවා.",
        p_en: "Fill in your name, location and the date you need it, then send. The order goes straight to our WhatsApp."
      },
      {
        h_si: "අපි තහවුරු කරලා ගෙනැවිත් දෙනවා",
        h_en: "We confirm and deliver",
        p_si: "අපි WhatsApp එකෙන් ඇණවුම තහවුරු කරලා, ඔබ තෝරපු දිනට ගෙදරදීම අලුතින් සාදලා ගෙනැවිත් දෙනවා.",
        p_en: "We confirm your order on WhatsApp, then make it fresh at home and deliver on your chosen date."
      }
    ],
    faq: [
      {
        q_si: "ඇණවුම් කලින් දැනුම් දිය යුතුද?",
        q_en: "Do I need to order in advance?",
        a_si: "ඔව්, අපි ගෙදරදීම අලුතින් සාදන නිසා අවම වශයෙන් දින {d}කට කලින් දැනුම් දෙන්න.",
        a_en: "Yes, everything is made fresh at home, so please order at least {d} days ahead."
      },
      {
        q_si: "ගෙනැවිත් දීම කොහොමද?",
        q_en: "How does delivery work?",
        a_si: "කි.මී. {km}ක් ඇතුළත අයිතම {q}ක් හෝ ඊට වැඩි ඇණවුම් නොමිලේ ගෙනැවිත් දෙනවා. අඩු ඇණවුම් සහ වැඩි දුර සඳහා ගාස්තුව WhatsApp එකෙන් දන්වනවා.",
        a_en: "Delivery within {km} km is free for orders of {q} or more items. For smaller orders and longer distances we'll confirm the charge on WhatsApp."
      },
      {
        q_si: "විශාල ඇණවුම් භාර ගන්නවද?",
        q_en: "Do you take large orders?",
        a_si: "ඔව්. විශාල ඇණවුම් සහ උත්සව ඇණවුම් සඳහා හැකි තරම් කලින් දැනුම් දෙන්න.",
        a_en: "Yes. For large and function orders, please tell us as early as you can."
      },
      {
        q_si: "ගෙවන්නේ කොහොමද?",
        q_en: "How do I pay?",
        a_si: "ගෙවීම් ක්‍රම ඇණවුම තහවුරු කරද්දී WhatsApp එකෙන් දන්වනවා.",
        a_en: "We'll confirm payment options on WhatsApp when we confirm your order."
      },
      {
        q_si: "කේක් ඇණවුම් ගැන?",
        q_en: "What about cake orders?",
        a_si: "කප්කේක් සහ බටර් කේක් ඇණවුම් වල ගෙනැවිත් දීම සහ සැරසිලි ගැන WhatsApp එකෙන් අසන්න.",
        a_en: "For cupcakes and butter cakes, please ask on WhatsApp about delivery and decoration."
      },
      {
        q_si: "අමුද්‍රව්‍ය / අසාත්මිකතා ගැන දැනගන්න පුළුවන්ද?",
        q_en: "Can I find out about ingredients and allergies?",
        a_si: "ඇණවුමේදී අසාත්මිකතා / ආහාර සීමා කොටසේ ලියන්න, නැත්නම් WhatsApp එකෙන් අසන්න.",
        a_en: "Write them in the allergies / dietary needs box when ordering, or ask us on WhatsApp."
      }
    ]
  },
  offers: [
    {
      id: "d1",
      title_si: "අයිතම 100+ ට නොමිලේ ගෙනැවිත් දීම",
      title_en: "Free delivery for 100+ items",
      body_si: "කි.මී. 3ක් ඇතුළත, අයිතම 100ක් හෝ ඊට වැඩි ඇණවුම් සඳහා ගෙනැවිත් දීම සම්පූර්ණයෙන්ම නොමිලේ. ඇණවුම් දින 3කට කලින් දැනුම් දෙන්න.",
      body_en: "Delivery within 3 km is completely free for orders of 100 or more items. Please order 3 days ahead.",
      image_url: "",
      active: true
    }
  ],
  items: [
    {
      id: "konda-kavum", cat: "sweet", img: "images/konda-kavum.jpg", price: 90, min: 25, in_stock: true, bulk: true, show: true,
      n: { si: "කොණ්ඩ කැවුම්", en: "Konda Kavum" },
      u: { si: "කැවුම", en: "kavum" },
      d: { si: "කිතුල් පැණි සහ හාල්පිටි වලින් බැදගත්, උඩින් කොණ්ඩයක් වැනි හැඩයක් සහිත සම්ප්‍රදායික කැවුම.", en: "Traditional oil cake fried in treacle and rice-flour batter, with its signature topknot." }
    },
    {
      id: "mun-kavum", cat: "sweet", img: "images/mun-kavum.jpg", price: 80, min: 25, in_stock: true, bulk: true, show: true,
      n: { si: "මුං කැවුම්", en: "Mun Kavum" },
      u: { si: "කැවුම", en: "kavum" },
      d: { si: "මුං ඇට පිටි සහ පැණි වලින් සාදන, දියමන්ති හැඩැති මෘදු කැවුම.", en: "Diamond-shaped, soft and sweet kavum made with mung bean flour and treacle." }
    },
    {
      id: "athirasa", cat: "sweet", img: "images/athirasa.jpg", price: 70, min: 25, in_stock: true, bulk: true, show: true,
      n: { si: "අතිරස", en: "Athirasa" },
      u: { si: "අතිරස", en: "athirasa" },
      d: { si: "හාල්පිටි සහ පැණි වලින් සාදා බැදගත්, සුවඳ මුසු මෘදු පැණි රස අතිරසය.", en: "Soft, fragrant rice flour and jaggery disc, fried until golden." }
    },
    {
      id: "aggala", cat: "sweet", img: "images/aggala.jpg", price: 60, min: 25, in_stock: true, bulk: true, show: true,
      n: { si: "අග්ගලා", en: "Aggala" },
      u: { si: "අග්ගලා ගෙඩියක්", en: "aggala ball" },
      d: { si: "බැදපු සහල් පිටි සහ පැණි වලින් සාදන, පරම්පරාගත රසැති අග්ගලා ගෙඩි.", en: "Traditional sweet balls made with roasted rice flour and jaggery." }
    },
    {
      id: "welithalapa", cat: "sweet", img: "images/weli-thalapa.jpg", price: 70, min: 25, in_stock: true, bulk: true, show: true,
      n: { si: "වැලි තලප", en: "Weli Thalapa" },
      u: { si: "කෑල්ල", en: "piece" },
      d: { si: "හාල්පිටි, පොල් සහ පැණි මිශ්‍ර කර තම්බා සාදන සම්ප්‍රදායික රසකැවිල්ල.", en: "A traditional steamed sweet of rice flour, coconut and jaggery." }
    },
    {
      id: "helapa", cat: "sweet", img: "images/helapa.jpg", price: 70, min: 25, in_stock: true, bulk: true, show: true,
      n: { si: "හෙලප", en: "Helapa" },
      u: { si: "හෙලප", en: "helapa" },
      d: { si: "කොළයක ඔතා තම්බා ගන්නා, පොල් සහ පැණි පුරවපු සුවඳ කැවිල්ල.", en: "A leaf-wrapped steamed sweet filled with coconut and jaggery." }
    },
    {
      id: "mung-guli", cat: "sweet", img: "images/mung-guli.jpg", price: 65, min: 25, in_stock: true, bulk: true, show: true,
      n: { si: "මුං ගුලි", en: "Mung Guli" },
      u: { si: "ගුලියක්", en: "guli" },
      d: { si: "බැදපු මුං ඇට සහ කිතුල් පැණි වලින් සාදා, ලා පිටි මිශ්‍රණයක ගල්වා බැදගත්, උඩින් කුරකුරු ඇතුළතින් මෘදු කැවිල්ල.", en: "A roasted green gram and kithul treacle filling coated in a light batter and deep-fried: crisp outside, soft inside." }
    },
    {
      id: "kokis", cat: "sweet", img: "images/kokis.jpg", price: 50, min: 25, in_stock: true, bulk: true, show: true,
      n: { si: "කොකිස්", en: "Kokis" },
      u: { si: "කොකිස්", en: "kokis" },
      d: { si: "හාල්පිටි සහ පොල්කිරි වලින් සාදා, මල් හැඩැති අච්චුවකින් බැදගත් කුරකුරු කොකිස්.", en: "Crisp, flower-shaped rice flour and coconut milk fritters, fried in a traditional mould." }
    },
    {
      id: "cupcake", cat: "cake", img: "images/cupcake.jpg", price: 100, min: 10, in_stock: true, bulk: false, show: true,
      n: { si: "කප්කේක්", en: "Cupcakes" },
      u: { si: "කප්කේක්", en: "cupcake" },
      d: { si: "ක්‍රීම් අයිසින් නැති, මෘදු සහ සුවඳ සාමාන්‍ය කප්කේක්.", en: "Soft, fluffy plain cupcakes, baked fresh (no icing)." }
    },
    {
      id: "butter-cake", cat: "cake", img: "images/butter-cake.jpg", price: 1100, min: 1, in_stock: true, bulk: false, show: true,
      n: { si: "බටර් කේක්", en: "Butter Cake" },
      u: { si: "කේක් (කිලෝ 1)", en: "cake (1 kg)" },
      d: { si: "බටර් සුවඳින් පිරුණු, මෘදු සහ තෙත් බටර් කේක්. ප්‍රමාණය සහ සැරසිලි ගැන WhatsApp එකෙන් අසන්න.", en: "Rich, moist butter cake sold as a whole 1 kg cake. Ask us on WhatsApp for sizes and decoration." }
    }
  ]
};
