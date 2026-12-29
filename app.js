(() => {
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
})();
