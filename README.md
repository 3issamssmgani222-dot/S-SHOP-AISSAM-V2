{
  "cleanUrls": true,
  "trailingSlash": false,
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/products.json",
      "headers": [
        { "key": "Cache-Control", "value": "no-store, max-age=0" }
      ]
    }
  ]
}
  {
    "id": "disc-01",
    "segment": "discounts",
    "nameAr": "ساعة ذكية S1",
    "nameFr": "Montre S1",
    "priceMad": 299,
    "compareMad": 449,
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    "descAr": "هيكل معدني خفيف وشاشة واضحة للاستخدام اليومي.",
    "descFr": "Boîtier léger et écran lisible au quotidien."
  },
  {
    "id": "disc-02",
    "segment": "discounts",
    "nameAr": "سماعة محيطية S2",
    "nameFr": "Casque S2",
    "priceMad": 219,
    "compareMad": 329,
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    "descAr": "وسائد مريحة واتصال ثابت للتنقل والعمل.",
    "descFr": "Coussinets confortables et liaison stable."
  },
  {
    "id": "seas-01",
    "segment": "seasonal",
    "nameAr": "حقيبة ظهر S3",
    "nameFr": "Sac S3",
    "priceMad": 239,
    "compareMad": 299,
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    "descAr": "تقسيم داخلي عملي وخامة مقاومة للرذاذ.",
    "descFr": "Compartiments nets et toile résistante."
  },
  {
    "id": "seas-02",
    "segment": "seasonal",
    "nameAr": "مصباح مكتب S4",
    "nameFr": "Lampe S4",
    "priceMad": 179,
    "compareMad": 239,
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
    "descAr": "إضاءة قابلة للتعديل للقراءة والمكتب.",
    "descFr": "Flux réglable pour bureau et lecture."
  },
  {
    "id": "ads-01",
    "segment": "ads",
    "nameAr": "سماعات داخلية S5",
    "nameFr": "Écouteurs S5",
    "priceMad": 189,
    "compareMad": 259,
    "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80",
    "descAr": "علبة شحن مدمجة واستجابة سريعة للمكالمات.",
    "descFr": "Boîtier compact et clarté d'appel."
  },
  {
    "id": "ads-02",
    "segment": "ads",
    "nameAr": "منصة شحن S6",
    "nameFr": "Station S6",
    "priceMad": 159,
    "compareMad": 219,
    "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80",
    "descAr": "تنظيم يومي للشحن على المكتب أو السرير.",
    "descFr": "Rangement simple pour bureau ou chevet."
  }
]:root {
  --bg: #050505;
  --panel: #171717;
  --panel-2: #0d0d0d;
  --blue: #087BFF;
  --blue-glow: #1685FF;
  --silver: #C0C0C0;
  --gold: #D4AF37;
  --white: #FFFFFF;
  --muted: #A3A3A3;
  --emerald: #10B981;
  --rose: #F43F5E;
  --ease-air: cubic-bezier(0.16, 1, 0.3, 1);
}

* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; overflow-x: clip; }

body {
  background:
    radial-gradient(circle at 50% 0%, rgba(8, 123, 255, 0.14), transparent 55%),
    radial-gradient(circle at 85% 80%, rgba(192, 192, 192, 0.05), transparent 45%),
    var(--bg);
  color: var(--white);
  font-family: 'Readex Pro', 'IBM Plex Sans Arabic', sans-serif;
  min-height: 100vh;
  overflow-x: clip;
  line-height: 1.6;
}

html[dir="ltr"] body { font-family: 'Plus Jakarta Sans', 'Orbitron', sans-serif; }

@keyframes blueCycle {
  0%, 100% { filter: drop-shadow(0 0 10px rgba(8, 123, 255, 0.75)); }
  50% { filter: drop-shadow(0 0 22px rgba(22, 133, 255, 0.95)); }
}
@keyframes viewEnter {
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes frameOrbit { to { transform: rotate(360deg); } }

@media (prefers-reduced-motion: reduce) {
  .brand-s-anim, .neon-ring-rotor, .view.active { animation: none !important; }
}

.splash {
  position: fixed; inset: 0; z-index: 900; background: var(--bg);
  display: grid; place-items: center; align-content: center; gap: 18px;
  transition: opacity 0.45s var(--ease-air), transform 0.5s var(--ease-air);
}
.splash.hide { opacity: 0; transform: scale(1.04); pointer-events: none; }

.logo-stage {
  position: relative; width: 164px; height: 164px; border-radius: 32px;
  display: grid; place-items: center; background: #080808; overflow: hidden;
  border: 1px solid rgba(192, 192, 192, 0.45);
}
.neon-ring-rotor {
  position: absolute; inset: -45%;
  background: conic-gradient(from 0deg, var(--blue), var(--silver), var(--blue-glow), var(--blue));
  animation: frameOrbit 5s linear infinite; opacity: 0.45;
}
.logo-stage::after { content: ""; position: absolute; inset: 2px; border-radius: 30px; background: #080808; z-index: 1; }
.brand-s-img, .brand-s-svg { position: relative; z-index: 2; width: 120px; height: 120px; object-fit: contain; border-radius: 20px; }
.brand-s-anim { animation: blueCycle 3.8s ease-in-out infinite; }

.topbar {
  position: sticky; top: 0; z-index: 60; display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 12px 22px; background: rgba(5, 5, 5, 0.9); backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(192, 192, 192, 0.2);
}
.brand-btn { display: inline-flex; align-items: center; gap: 10px; background: none; border: none; cursor: pointer; color: var(--white); font-family: 'Orbitron', sans-serif; font-weight: 900; letter-spacing: 0.14em; text-decoration: none; }
.brand-mini { width: 34px; height: 34px; border-radius: 9px; display: grid; place-items: center; background: var(--panel-2); border: 1px solid rgba(8, 123, 255, 0.6); overflow: hidden; }
.brand-mini img, .brand-mini svg { width: 26px; height: 26px; object-fit: contain; }

.stepper { display: flex; gap: 8px; font-size: 0.84rem; color: var(--muted); }
.stepper a { color: inherit; text-decoration: none; padding: 5px 11px; border-radius: 999px; border: 1px solid transparent; }
.stepper a.active { color: var(--white); background: rgba(8, 123, 255, 0.18); border-color: rgba(8, 123, 255, 0.65); font-weight: 700; }

.top-actions { display: flex; align-items: center; gap: 8px; }
.pill-btn {
  display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 999px;
  border: 1px solid var(--silver); background: var(--panel-2); color: var(--white);
  font-weight: 700; font-size: 0.84rem; cursor: pointer; text-decoration: none;
}
.pill-btn:hover { border-color: var(--blue); box-shadow: 0 0 12px rgba(8, 123, 255, 0.28); }

.stage { max-width: 1140px; margin: 0 auto; padding: 34px 20px 115px; }
.view { display: none; }
.view.active { display: block; animation: viewEnter 0.45s var(--ease-air) forwards; }

.neon-frame {
  position: relative; border-radius: 26px; padding: 44px 26px;
  background: linear-gradient(160deg, var(--panel) 0%, #090909 100%);
  border: 1px solid rgba(8, 123, 255, 0.45);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.7), inset 0 0 28px rgba(8, 123, 255, 0.05);
}
.neon-frame::before, .neon-frame::after { content: ""; position: absolute; width: 24px; height: 24px; border-color: var(--silver); pointer-events: none; }
.neon-frame::before { top: 12px; inset-inline-start: 12px; border-top: 2px solid; border-inline-start: 2px solid; }
.neon-frame::after { bottom: 12px; inset-inline-end: 12px; border-bottom: 2px solid; border-inline-end: 2px solid; }

.hero-center { text-align: center; display: grid; justify-items: center; gap: 16px; }
.hero-logo-wrap { width: 118px; height: 118px; border-radius: 24px; display: grid; place-items: center; background: #080808; border: 1px solid rgba(192, 192, 192, 0.55); }
.hero-logo-wrap img, .hero-logo-wrap svg { width: 88px; height: 88px; object-fit: contain; }
.kicker { font-family: 'Orbitron', sans-serif; font-size: 0.78rem; letter-spacing: 0.16em; color: var(--gold); }
.air-title { font-weight: 700; font-size: clamp(1.7rem, 4.2vw, 3.1rem); line-height: 1.3; max-width: 820px; color: var(--white); }
.lead { color: var(--muted); max-width: 600px; font-size: 0.98rem; }
.hero-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 8px; }

.neon-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 13px 24px; border-radius: 999px; border: 1px solid transparent;
  font-weight: 700; font-size: 0.94rem; cursor: pointer; text-decoration: none;
  transition: transform 0.2s var(--ease-air), box-shadow 0.2s, background 0.2s;
}
.neon-btn.small { padding: 10px 16px; font-size: 0.85rem; }
.neon-btn.primary { background: var(--blue); color: var(--white); box-shadow: 0 6px 20px rgba(8, 123, 255, 0.32); }
.neon-btn.primary:hover { background: var(--blue-glow); box-shadow: 0 0 26px rgba(22, 133, 255, 0.5); }
.neon-btn.secondary, .neon-btn.ghost { background: var(--panel-2); color: var(--white); border-color: var(--silver); }
.neon-btn.secondary:hover, .neon-btn.ghost:hover { border-color: var(--blue); box-shadow: 0 0 14px rgba(8, 123, 255, 0.25); }
.neon-btn:hover { transform: translateY(-2px); }
.neon-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

.view-head { display: flex; align-items: center; gap: 14px; margin-bottom: 22px; }
.view-head h2 { font-size: clamp(1.25rem, 2.4vw, 1.8rem); }
.hub-grid, .products-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(265px, 1fr)); gap: 18px; }

.hub-card, .product-card {
  background: linear-gradient(160deg, var(--panel) 0%, #0a0a0a 100%);
  border: 1px solid rgba(8, 123, 255, 0.35); border-radius: 22px; padding: 20px; color: var(--white);
  transition: transform 0.25s var(--ease-air), border-color 0.25s, box-shadow 0.25s;
}
.hub-card { text-align: start; cursor: pointer; }
.hub-card:hover, .product-card:hover { transform: translateY(-4px); border-color: var(--blue-glow); box-shadow: 0 0 24px rgba(22, 133, 255, 0.24); }
.badge { display: inline-block; font-family: 'Orbitron', sans-serif; font-size: 0.72rem; color: var(--gold); margin-bottom: 8px; }
.hub-card p { color: var(--muted); font-size: 0.9rem; margin-top: 6px; }

.product-card { display: flex; flex-direction: column; gap: 12px; }
.product-card img { width: 100%; height: 190px; object-fit: cover; border-radius: 14px; background: #080808; }
.price-row { display: flex; align-items: baseline; gap: 10px; }
.price { font-family: 'Orbitron', sans-serif; color: var(--blue); font-weight: 900; font-size: 1.05rem; }
.compare { color: var(--muted); text-decoration: line-through; font-size: 0.84rem; }
.card-actions { display: flex; gap: 8px; margin-top: auto; }

.state-box { grid-column: 1 / -1; text-align: center; padding: 36px 20px; border-radius: 20px; background: var(--panel); border: 1px dashed rgba(192, 192, 192, 0.4); color: var(--muted); }
.checkout-toast {
  position: fixed; bottom: 22px; left: 50%; transform: translate(-50%, 150%); z-index: 200;
  display: flex; align-items: center; gap: 12px; padding: 12px 18px; border-radius: 999px;
  background: #0d0d0d; border: 1px solid var(--blue); box-shadow: 0 0 28px rgba(8, 123, 255, 0.35);
  opacity: 0; transition: transform 0.35s var(--ease-air), opacity 0.25s;
}
.checkout-toast.show { transform: translate(-50%, 0); opacity: 1; }

.modal { margin: auto; width: min(92vw, 560px); background: var(--panel); color: var(--white); border: 1px solid var(--silver); border-radius: 22px; padding: 18px; }
.modal::backdrop { background: rgba(0, 0, 0, 0.8); backdrop-filter: blur(4px); }
.modal-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.modal-bar button { background: var(--bg); color: var(--white); border: 1px solid var(--silver); width: 32px; height: 32px; border-radius: 8px; cursor: pointer; }
.modal video, .detail-img { width: 100%; border-radius: 14px; max-height: 300px; object-fit: cover; background: #080808; }
.detail-desc { color: var(--muted); margin: 12px 0; }
.detail-footer { display: flex; justify-content: space-between; align-items: center; }

.checkout-form { display: grid; gap: 13px; text-align: start; }
.storage-warn { padding: 10px 14px; border-radius: 12px; background: rgba(212, 175, 55, 0.12); border: 1px solid rgba(212, 175, 55, 0.5); color: var(--gold); font-size: 0.85rem; }
.checkout-summary { padding: 16px; border-radius: 16px; background: var(--panel-2); border: 1px solid rgba(8, 123, 255, 0.35); }
.cart-item-line { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 8px 0; border-bottom: 1px dashed rgba(192, 192, 192, 0.25); }
.qty-btns { display: inline-flex; gap: 6px; align-items: center; }
.qty-btns button { width: 28px; height: 28px; border-radius: 8px; border: 1px solid var(--silver); background: var(--panel); color: var(--white); font-weight: 800; cursor: pointer; }
.checkout-input { width: 100%; padding: 12px 14px; border-radius: 12px; background: var(--panel-2); color: var(--white); border: 1px solid rgba(192, 192, 192, 0.4); }
.checkout-input:focus { outline: none; border-color: var(--blue); box-shadow: 0 0 10px rgba(8, 123, 255, 0.25); }
.status-ok { color: var(--emerald); font-weight: 700; }
.status-err { color: var(--rose); font-weight: 700; }

.site-footer {
  max-width: 1140px; margin: 0 auto 36px; padding: 16px 20px 0;
  display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px;
  color: var(--muted); font-size: 0.84rem; border-top: 1px solid rgba(192, 192, 192, 0.18);
}

@media (max-width: 760px) {
  .stepper { display: none; }
  .checkout-toast { width: calc(100% - 24px); border-radius: 18px; flex-wrap: wrap; justify-content: center; }(() => {
  const FACEBOOK_PAGE_URL = "";
  const ORDER_EMAIL = "essamgani19@gmail.com";
  const CART_KEY = "s_neon_cart_v2";
  const FALLBACK_IMG = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="#0d0d0d"/><text x="50%" y="50%" fill="#087BFF" font-family="sans-serif" font-size="36" text-anchor="middle" dominant-baseline="middle">S • AISSAM SHOP</text></svg>'
  );

  const I18N = {
    ar: {
      dir: "rtl", lang: "ar", toggle: "FR", skip: "دخول", cart: "السلة",
      stepHome: "البداية", stepHub: "الأقسام", stepSeg: "المختارات", stepChk: "الطلب",
      heroTitle: "مختارات S — تسوّق سريع والدفع عند الاستلام",
      heroLead: "إصدارات مختارة بعناية للسوق المغربي بالدرهم، مع تأكيد الطلب قبل الشحن.",
      shopNow: "تصفّح المختارات", watchVideo: "عرض العلامة", followUs: "صفحتنا",
      back: "← البداية", backHub: "← الأقسام", continueShopping: "← إضافة المزيد",
      hubTitle: "اختر القسم",
      segDiscounts: "تخفيضات", segDiscountsDesc: "أسعار مخفضة على قطع محدودة.",
      segSeasonal: "موسمي", segSeasonalDesc: "اختيارات مناسبة للفترة الحالية.",
      segAds: "الأكثر طلباً", segAdsDesc: "القطع الأعلى إقبالاً هذا الأسبوع.",
      addToCart: "أضف للسلة", details: "المواصفات", fillForm: "إتمام الطلب",
      checkoutTitle: "تأكيد الطلب",
      namePh: "الاسم الكامل *", phonePh: "رقم الهاتف (06 / 07 / 05) *",
      cityPh: "المدينة *", addrPh: "العنوان الكامل للتوصيل *",
      submitOrder: "إرسال الطلب (الدفع عند الاستلام)",
      emptyCart: "السلة فارغة. اختر منتجاً من الأقسام.",
      totalLabel: "المجموع", loadingProducts: "جارٍ تحميل المنتجات...",
      loadErrFallback: "تعذر تحديث الكتالوج الخارجي؛ تم عرض النسخة الاحتياطية.",
      errFields: "تأكد من إدخال جميع البيانات ورقم هاتف مغربي صحيح.",
      errCart: "أضف منتجاً واحداً على الأقل قبل الإرسال.",
      sentOk: "تم تسجيل طلبك بنجاح. سنتصل بك لتأكيد العنوان قبل الشحن.",
      sentErr: "تعذر الإرسال حالياً. تحقق من الاتصال وحاول مجدداً.",
      storageWarn: "التخزين المحلي غير متاح؛ قد لا تبقى السلة بعد إعادة تحميل الصفحة.",
      fbAlert: "أضف رابط صفحتك على فيسبوك داخل FACEBOOK_PAGE_URL في app.js"
    },
    fr: {
      dir: "ltr", lang: "fr", toggle: "AR", skip: "Entrer", cart: "Panier",
      stepHome: "Accueil", stepHub: "Rayons", stepSeg: "Sélection", stepChk: "Commande",
      heroTitle: "Sélection S — Paiement à la livraison",
      heroLead: "Pièces choisies pour le Maroc en MAD, avec confirmation avant expédition.",
      shopNow: "Voir la sélection", watchVideo: "Film de marque", followUs: "Page",
      back: "← Accueil", backHub: "← Rayons", continueShopping: "← Continuer",
      hubTitle: "Choisir un rayon",
      segDiscounts: "Promotions", segDiscountsDesc: "Remises sur séries limitées.",
      segSeasonal: "Saison", segSeasonalDesc: "Sélection adaptée à la période.",
      segAds: "À la une", segAdsDesc: "Les plus demandés du moment.",
      addToCart: "Ajouter", details: "Fiche", fillForm: "Commander",
      checkoutTitle: "Finaliser la commande",
      namePh: "Nom complet *", phonePh: "Téléphone (06 / 07 / 05) *",
      cityPh: "Ville *", addrPh: "Adresse de livraison *",
      submitOrder: "Valider la commande (COD)",
      emptyCart: "Panier vide. Ajoutez un article.",
      totalLabel: "Total", loadingProducts: "Chargement des produits...",
      loadErrFallback: "Catalogue externe indisponible ; version de secours affichée.",
      errFields: "Vérifiez les champs et le numéro marocain.",
      errCart: "Ajoutez au moins un article.",
      sentOk: "Commande enregistrée. Appel de confirmation avant envoi.",
      sentErr: "Envoi impossible pour l'instant. Réessayez.",
      storageWarn: "Stockage local indisponible ; le panier peut être perdu au rechargement.",
      fbAlert: "Ajoutez l'URL Facebook dans FACEBOOK_PAGE_URL dans app.js"
    }
  };

  const FALLBACK_PRODUCTS = [
    { id: "disc-01", segment: "discounts", nameAr: "ساعة ذكية S1", nameFr: "Montre S1", priceMad: 299, compareMad: 449, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80", descAr: "هيكل معدني خفيف وشاشة واضحة للاستخدام اليومي.", descFr: "Boîtier léger et écran lisible au quotidien." },
    { id: "disc-02", segment: "discounts", nameAr: "سماعة محيطية S2", nameFr: "Casque S2", priceMad: 219, compareMad: 329, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80", descAr: "وسائد مريحة واتصال ثابت للتنقل والعمل.", descFr: "Coussinets confortables et liaison stable." },
    { id: "seas-01", segment: "seasonal", nameAr: "حقيبة ظهر S3", nameFr: "Sac S3", priceMad: 239, compareMad: 299, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80", descAr: "تقسيم داخلي عملي وخامة مقاومة للرذاذ.", descFr: "Compartiments nets et toile résistante." },
    { id: "seas-02", segment: "seasonal", nameAr: "مصباح مكتب S4", nameFr: "Lampe S4", priceMad: 179, compareMad: 239, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80", descAr: "إضاءة قابلة للتعديل للقراءة والمكتب.", descFr: "Flux réglable pour bureau et lecture." },
    { id: "ads-01", segment: "ads", nameAr: "سماعات داخلية S5", nameFr: "Écouteurs S5", priceMad: 189, compareMad: 259, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80", descAr: "علبة شحن مدمجة واستجابة سريعة للمكالمات.", descFr: "Boîtier compact et clarté d'appel." },
    { id: "ads-02", segment: "ads", nameAr: "منصة شحن S6", nameFr: "Station S6", priceMad: 159, compareMad: 219, image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80", descAr: "تنظيم يومي للشحن على المكتب أو السرير.", descFr: "Rangement simple pour bureau ou chevet." }
  ];

  let lang = "ar", products = [...FALLBACK_PRODUCTS], activeSegment = "discounts";
  let storageAvailable = true, memoryCart = [], usingFallbackCatalog = false;

  const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.ar[k] || k;
  const pName = (p) => (lang === "ar" ? p.nameAr : p.nameFr || p.nameAr);
  const pDesc = (p) => (lang === "ar" ? p.descAr : p.descFr || p.descAr);

  function readCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((i) => i && typeof i.id === "string" && Number(i.priceMad) > 0 && Number(i.qty) > 0) : [];
    } catch {
      storageAvailable = false;
      return [...memoryCart];
    }
  }

  let cart = readCart();

  function saveCart() {
    memoryCart = [...cart];
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); storageAvailable = true; } catch { storageAvailable = false; }
    const countEl = document.getElementById("headerCartCount");
    if (countEl) countEl.textContent = String(cart.reduce((s, i) => s + i.qty, 0));
    const warn = document.getElementById("storageNotice");
    if (warn) { warn.style.display = storageAvailable ? "none" : "block"; warn.textContent = t("storageWarn"); }
    renderSummary();
  }

  function mountBrandFallbacks() {
    const tpl = document.getElementById("svgBrandTemplate");
    if (!tpl) return;
    document.querySelectorAll("img[data-brand-slot]").forEach((img) => {
      img.addEventListener("error", () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = "1";
        const svg = tpl.cloneNode(true);
        svg.removeAttribute("id");
        svg.style.display = "block";
        svg.classList.add("brand-s-svg", "brand-s-anim");
        img.replaceWith(svg);
      });
    });
  }

  function navigate(route, updateHash = true) {
    const valid = ["home", "hub", "segment", "checkout"];
    const targetRoute = valid.includes(route) ? route : "home";
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.getElementById(`view-${targetRoute}`)?.classList.add("active");
    document.querySelectorAll(".stepper a").forEach((a) => a.classList.toggle("active", a.dataset.step === targetRoute));
    if (updateHash && location.hash !== `#${targetRoute}`) history.replaceState(null, "", `#${targetRoute}`);
    if (targetRoute === "checkout") renderSummary();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function applyLang() {
    document.documentElement.lang = t("lang");
    document.documentElement.dir = t("dir");
    document.documentElement.dataset.lang = lang;
    const toggle = document.getElementById("langToggle");
    if (toggle) toggle.textContent = t("toggle");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[lang][key]) el.textContent = I18N[lang][key];
    });
    const setPh = (id, key) => { const el = document.getElementById(id); if (el) el.placeholder = t(key); };
    setPh("fullName", "namePh"); setPh("phone", "phonePh"); setPh("city", "cityPh"); setPh("address", "addrPh");
    const titles = { discounts: t("segDiscounts"), seasonal: t("segSeasonal"), ads: t("segAds") };
    const segTitle = document.getElementById("segmentTitle");
    if (segTitle) segTitle.textContent = titles[activeSegment] || "";
    renderProducts();
    saveCart();
  }

  function renderProducts() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;
    const list = products.filter((p) => p.segment === activeSegment);
    const items = list.length ? list : products;
    grid.innerHTML = "";
    if (usingFallbackCatalog) {
      const note = document.createElement("div");
      note.className = "state-box"; note.style.padding = "12px"; note.textContent = t("loadErrFallback");
      grid.appendChild(note);
    }
    if (!items.length) {
      const empty = document.createElement("div");
      empty.className = "state-box"; empty.textContent = t("emptyCart");
      grid.appendChild(empty); return;
    }
    items.forEach((p) => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <img src="${p.image || FALLBACK_IMG}" alt="${pName(p)}" loading="lazy" />
        <h3>${pName(p)}</h3>
        <div class="price-row">
          <span class="price">${p.priceMad} MAD</span>
          ${p.compareMad ? `<span class="compare">${p.compareMad} MAD</span>` : ""}
        </div>
        <div class="card-actions">
          <button type="button" class="neon-btn primary small add-btn">${t("addToCart")}</button>
          <button type="button" class="neon-btn secondary small det-btn">${t("details")}</button>
        </div>
      `;
      const img = card.querySelector("img");
      img.addEventListener("error", () => { img.src = FALLBACK_IMG; });
      card.querySelector(".add-btn").addEventListener("click", () => addToCart(p));
      card.querySelector(".det-btn").addEventListener("click", () => openDetail(p));
      grid.appendChild(card);
    });
  }

  function addToCart(p) {
    const found = cart.find((x) => x.id === p.id);
    if (found) found.qty += 1;
    else cart.push({ id: p.id, nameAr: p.nameAr, nameFr: p.nameFr || p.nameAr, priceMad: Number(p.priceMad), qty: 1 });
    saveCart();
    const total = cart.reduce((s, i) => s + i.priceMad * i.qty, 0);
    const toast = document.getElementById("checkoutToast");
    const toastText = document.getElementById("toastText");
    if (toast && toastText) {
      toastText.textContent = lang === "ar" ? `تمت الإضافة • ${total} MAD` : `Ajouté • ${total} MAD`;
      toast.classList.add("show");
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 6000);
    }
  }

  function changeQty(id, delta) {
    const item = cart.find((x) => x.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter((x) => x.id !== id);
    saveCart();
  }

  function renderSummary() {
    const box = document.getElementById("summaryBox");
    if (!box) return;
    if (!cart.length) { box.textContent = t("emptyCart"); return; }
    const total = cart.reduce((s, i) => s + i.priceMad * i.qty, 0);
    box.innerHTML =
      cart.map((i) => `
        <div class="cart-item-line">
          <span>• ${lang === "ar" ? i.nameAr : i.nameFr} — ${i.priceMad * i.qty} MAD</span>
          <div class="qty-btns">
            <button type="button" data-id="${i.id}" data-d="-1">-</button>
            <span>${i.qty}</span>
            <button type="button" data-id="${i.id}" data-d="1">+</button>
          </div>
        </div>
      `).join("") + `<div style="margin-top:10px"><strong>${t("totalLabel")}: ${total} MAD</strong></div>`;
    box.querySelectorAll("button[data-id]").forEach((btn) => btn.addEventListener("click", () => changeQty(btn.dataset.id, Number(btn.dataset.d))));
  }

  function openDetail(p) {
    const modal = document.getElementById("detailModal");
    if (!modal) return;
    document.getElementById("detailTitle").textContent = pName(p);
    const img = document.getElementById("detailImg");
    img.src = p.image || FALLBACK_IMG; img.onerror = () => { img.src = FALLBACK_IMG; };
    document.getElementById("detailDesc").textContent = pDesc(p);
    document.getElementById("detailPrice").textContent = `${p.priceMad} MAD`;
    document.getElementById("detailAddBtn").onclick = () => { addToCart(p); modal.close(); };
    modal.showModal();
  }

  async function loadProducts() {
    const grid = document.getElementById("productsGrid");
    if (grid) grid.innerHTML = `<div class="state-box">${t("loadingProducts")}</div>`;
    try {
      const res = await fetch("./products.json", { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (Array.isArray(data) && data.length) { products = data; usingFallbackCatalog = false; }
      else usingFallbackCatalog = true;
    } catch { products = [...FALLBACK_PRODUCTS]; usingFallbackCatalog = true; }
    renderProducts();
  }

  const isValidMaPhone = (v) => /^(?:\+212|00212|0)?[567]\d{8}$/.test(v.replace(/[\s()-]/g, ""));

  document.getElementById("langToggle")?.addEventListener("click", () => { lang = lang === "ar" ? "fr" : "ar"; applyLang(); });
  document.querySelectorAll("[data-route]").forEach((el) => el.addEventListener("click", (e) => {
    e.preventDefault(); document.getElementById("checkoutToast")?.classList.remove("show"); navigate(el.dataset.route);
  }));
  document.querySelectorAll(".hub-card").forEach((card) => card.addEventListener("click", () => {
    activeSegment = card.dataset.segment || "discounts"; applyLang(); navigate("segment");
  }));
  window.addEventListener("hashchange", () => { const h = location.hash.replace("#", ""); if (h) navigate(h, false); });

  const fbBtn = document.getElementById("followFbBtn");
  fbBtn?.addEventListener("click", (e) => {
    if (!FACEBOOK_PAGE_URL) { e.preventDefault(); alert(t("fbAlert")); }
    else { fbBtn.href = FACEBOOK_PAGE_URL; fbBtn.target = "_blank"; fbBtn.rel = "noopener noreferrer"; }
  });

  document.getElementById("watchVideoBtn")?.addEventListener("click", () => {
    const m = document.getElementById("videoModal"), v = document.getElementById("brandVideo");
    if (m && v) { v.preload = "metadata"; m.showModal(); v.play().catch(() => {}); }
  });
  document.getElementById("closeVideoBtn")?.addEventListener("click", () => { document.getElementById("brandVideo")?.pause(); document.getElementById("videoModal")?.close(); });
  document.getElementById("closeDetailBtn")?.addEventListener("click", () => document.getElementById("detailModal")?.close());

  document.getElementById("checkoutForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = document.getElementById("statusMsg");
    status.className = "";
    if (!cart.length) { status.className = "status-err"; status.textContent = t("errCart"); return; }
    const name = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const city = document.getElementById("city").value.trim();
    const address = document.getElementById("address").value.trim();
    if (!name || !city || !address || !isValidMaPhone(phone)) { status.className = "status-err"; status.textContent = t("errFields"); return; }
    const total = cart.reduce((s, i) => s + i.priceMad * i.qty, 0);
    const btn = document.getElementById("submitOrderBtn");
    btn.disabled = true;
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${ORDER_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Order S — ${name} (${total} MAD)`,
          customer_name: name, phone, city, address,
          items: cart.map((i) => `${i.nameAr} x${i.qty}`).join(" | "),
          total_mad: `${total} MAD`
        })
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      cart = []; saveCart(); e.target.reset();
      status.className = "status-ok"; status.textContent = t("sentOk");
    } catch { status.className = "status-err"; status.textContent = t("sentErr"); }
    finally { btn.disabled = false; }
  });

  const splash = document.getElementById("splashScreen");
  const hideSplash = () => splash?.classList.add("hide");
  document.getElementById("skipSplashBtn")?.addEventListener("click", hideSplash);
  setTimeout(hideSplash, 1400);

  mountBrandFallbacks(); applyLang(); loadProducts();
  const initialHash = location.hash.replace("#", "");
  if (["home", "hub", "segment", "checkout"].includes(initialHash)) navigate(initialHash, false);
})();<!DOCTYPE html>
<html lang="ar" dir="rtl" data-lang="ar">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="AISSAM SHOP — متجر S للتسوق السريع والدفع عند الاستلام في المغرب." />
  <title>S | AISSAM SHOP — Premium Electric Blue</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@500;700&family=Orbitron:wght@700;900&family=Plus+Jakarta+Sans:wght@500;700;800&family=Readex+Pro:wght@600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <svg id="svgBrandTemplate" style="display:none" viewBox="0 0 120 120" aria-hidden="true">
    <path d="M36 24 H84 A10 10 0 0 1 94 34 V48 H52 V60 H88 A10 10 0 0 1 98 70 V88 A10 10 0 0 1 88 98 H32 V82 H76 V72 H40 A10 10 0 0 1 30 62 V34 A10 10 0 0 1 36 24 Z" fill="none" stroke="#087BFF" stroke-width="5" transform="translate(-3,-2)"/>
    <path d="M36 24 H84 A10 10 0 0 1 94 34 V48 H52 V60 H88 A10 10 0 0 1 98 70 V88 A10 10 0 0 1 88 98 H32 V82 H76 V72 H40 A10 10 0 0 1 30 62 V34 A10 10 0 0 1 36 24 Z" fill="none" stroke="#C0C0C0" stroke-width="4" transform="translate(3,2)"/>
  </svg>

  <div id="splashScreen" class="splash" aria-hidden="false">
    <div class="logo-stage">
      <div class="neon-ring-rotor"></div>
      <img class="brand-s-img brand-s-anim" data-brand-slot="splash" src="assets/IMG_20261229_214811.jpg" alt="S Brand" />
    </div>
    <span class="kicker">S • PREMIUM ELECTRIC BLUE</span>
    <button type="button" id="skipSplashBtn" class="pill-btn" data-i18n="skip">دخول</button>
  </div>

  <header class="topbar">
    <a href="#home" class="brand-btn" data-route="home">
      <span class="brand-mini"><img class="brand-s-anim" data-brand-slot="header" src="assets/IMG_20261229_214811.jpg" alt="S" /></span>
      <span>S</span>
    </a>
    <nav class="stepper" aria-label="Navigation">
      <a href="#home" data-step="home" data-route="home" class="active" data-i18n="stepHome">البداية</a>
      <a href="#hub" data-step="hub" data-route="hub" data-i18n="stepHub">الأقسام</a>
      <a href="#segment" data-step="segment" data-route="segment" data-i18n="stepSeg">المختارات</a>
      <a href="#checkout" data-step="checkout" data-route="checkout" data-i18n="stepChk">الطلب</a>
    </nav>
    <div class="top-actions">
      <button type="button" id="langToggle" class="pill-btn">FR</button>
      <a href="#checkout" class="pill-btn" data-route="checkout"><span data-i18n="cart">السلة</span> (<span id="headerCartCount">0</span>)</a>
    </div>
  </header>

  <main class="stage">
    <section id="view-home" class="view active">
      <div class="neon-frame hero-center">
        <div class="hero-logo-wrap"><img class="brand-s-anim" data-brand-slot="hero" src="assets/IMG_20261229_214811.jpg" alt="S" /></div>
        <p class="kicker">S • COD • MAD</p>
        <h1 class="air-title" data-i18n="heroTitle">مختارات S — تسوّق سريع والدفع عند الاستلام</h1>
        <p class="lead" data-i18n="heroLead">إصدارات مختارة بعناية للسوق المغربي بالدرهم، مع تأكيد الطلب قبل الشحن.</p>
        <div class="hero-actions">
          <a href="#hub" class="neon-btn primary" data-route="hub" data-i18n="shopNow">تصفّح المختارات</a>
          <button type="button" id="watchVideoBtn" class="neon-btn secondary" data-i18n="watchVideo">عرض العلامة</button>
          <a id="followFbBtn" href="#home" class="neon-btn ghost" data-i18n="followUs">صفحتنا</a>
        </div>
      </div>
    </section>

    <section id="view-hub" class="view">
      <div class="view-head">
        <a href="#home" class="pill-btn" data-route="home" data-i18n="back">← البداية</a>
        <h2 data-i18n="hubTitle">اختر القسم</h2>
      </div>
      <div class="hub-grid">
        <button type="button" class="hub-card" data-segment="discounts"><span class="badge">SALE</span><h3 data-i18n="segDiscounts">تخفيضات</h3><p data-i18n="segDiscountsDesc">أسعار مخفضة على قطع محدودة.</p></button>
        <button type="button" class="hub-card" data-segment="seasonal"><span class="badge">SEASON</span><h3 data-i18n="segSeasonal">موسمي</h3><p data-i18n="segSeasonalDesc">اختيارات مناسبة للفترة الحالية.</p></button>
        <button type="button" class="hub-card" data-segment="ads"><span class="badge">SPOTLIGHT</span><h3 data-i18n="segAds">الأكثر طلباً</h3><p data-i18n="segAdsDesc">القطع الأعلى إقبالاً هذا الأسبوع.</p></button>
      </div>
    </section>

    <section id="view-segment" class="view">
      <div class="view-head">
        <a href="#hub" class="pill-btn" data-route="hub" data-i18n="backHub">← الأقسام</a>
        <h2 id="segmentTitle">المختارات</h2>
      </div>
      <div id="productsGrid" class="products-grid"></div>
    </section>

    <section id="view-checkout" class="view">
      <div class="view-head">
        <a href="#hub" class="pill-btn" data-route="hub" data-i18n="continueShopping">← إضافة المزيد</a>
        <h2 data-i18n="checkoutTitle">تأكيد الطلب</h2>
      </div>
      <form id="checkoutForm" class="neon-frame checkout-form" novalidate>
        <div id="storageNotice" class="storage-warn" style="display:none"></div>
        <div id="summaryBox" class="checkout-summary"></div>
        <input type="text" id="fullName" class="checkout-input" required />
        <input type="tel" id="phone" class="checkout-input" required />
        <input type="text" id="city" class="checkout-input" required />
        <input type="text" id="address" class="checkout-input" required />
        <button type="submit" id="submitOrderBtn" class="neon-btn primary" data-i18n="submitOrder">إرسال الطلب (الدفع عند الاستلام)</button>
        <p id="statusMsg"></p>
      </form>
    </section>
  </main>

  <footer class="site-footer">
    <span>S • AISSAM SHOP</span>
    <span>ESSAMGANI AISSAM</span>
  </footer>

  <dialog id="videoModal" class="modal">
    <div class="modal-bar"><strong data-i18n="watchVideo">عرض العلامة</strong><button type="button" id="closeVideoBtn" aria-label="Close">✕</button></div>
    <video id="brandVideo" controls playsinline preload="none"><source src="assets/promo.mp4" type="video/mp4" /></video>
  </dialog>

  <dialog id="detailModal" class="modal">
    <div class="modal-bar"><strong id="detailTitle"></strong><button type="button" id="closeDetailBtn" aria-label="Close">✕</button></div>
    <img id="detailImg" src="" alt="" class="detail-img" />
    <p id="detailDesc" class="detail-desc"></p>
    <div class="detail-footer"><span id="detailPrice" class="price"></span><button type="button" id="detailAddBtn" class="neon-btn primary" data-i18n="addToCart">أضف للسلة</button></div>
  </dialog>

  <div id="checkoutToast" class="checkout-toast" role="region" aria-live="polite">
    <span id="toastText"></span>
    <a href="#checkout" id="toastCheckoutBtn" class="neon-btn primary small" data-route="checkout" data-i18n="fillForm">إتمام الطلب</a>
  </div>

  <script src="app.js"></script>
</body>
</html>git add vercel.json products.json styles.css app.js index.html assets/
git commit -m "feat: upload integrated S shop build for Vercel"
git push origin main
}
