(() => {
  const ORDER_EMAIL = "essamgani19@gmail.com";
  const SHIPPING_MAD = 25;
  const FREE_SHIPPING_THRESHOLD = 400;
  const CART_KEY = "aissam_cart_v3";
  const WISH_KEY = "aissam_wish_v3";
  const ORDERS_KEY = "aissam_orders_local";
  const FALLBACK_IMG = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#0d0d0d"/><text x="50%" y="50%" fill="#087BFF" font-family="sans-serif" font-size="32" text-anchor="middle" dominant-baseline="middle">S • AISSAM SHOP</text></svg>'
  );

  let lang = "ar";
  let products = [];
  let cart = safeRead(CART_KEY, []);
  let wishlist = safeRead(WISH_KEY, []);
  let compareList = [];
  let lastOrder = null;
  let storageOk = true;
  let currentCheckoutStep = 1;
  let activeSpotlightId = null;

  function safeRead(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch {
      storageOk = false;
      return fallback;
    }
  }
  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      storageOk = true;
    } catch {
      storageOk = false;
    }
  }

  const nameOf = (p) => (lang === "ar" ? p.nameAr : p.nameFr || p.nameAr);
  const descOf = (p) => (lang === "ar" ? p.descAr : p.descFr || p.descAr);
  const catOf = (p) => (lang === "ar" ? p.categoryAr : p.categoryFr || p.categoryAr);
  const showToast = (msg) => {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window.__t);
    window.__t = setTimeout(() => t.classList.remove("show"), 3200);
  };

  function mountBrandFallbacks() {
    const tpl = document.getElementById("svgBrandTemplate");
    if (!tpl) return;
    document.querySelectorAll("img[data-brand-slot]").forEach((img) => {
      img.addEventListener("error", () => {
        if (img.dataset.fb) return;
        img.dataset.fb = "1";
        const svg = tpl.cloneNode(true);
        svg.removeAttribute("id");
        svg.style.display = "block";
        img.replaceWith(svg);
      });
    });
  }

  function updateCounters() {
    document.getElementById("headerCartCount").textContent = String(cart.reduce((s, i) => s + i.qty, 0));
    document.getElementById("wishlistCount").textContent = String(wishlist.length);
    document.getElementById("compareCount").textContent = String(compareList.length);
    const w = document.getElementById("storageNotice");
    if (w) {
      w.style.display = storageOk ? "none" : "block";
      w.textContent = "التخزين المحلي غير متاح حالياً؛ ستبقى السلة محفوظة خلال الجلسة فقط.";
    }
  }

  function calcTotals() {
    const subtotal = cart.reduce((s, i) => s + i.priceMad * i.qty, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_MAD;
    return { subtotal, shipping, total: subtotal + shipping };
  }

  function addToCart(p, qty = 1) {
    const found = cart.find((x) => x.id === p.id);
    if (found) found.qty += qty;
    else cart.push({ id: p.id, nameAr: p.nameAr, nameFr: p.nameFr, priceMad: Number(p.priceMad), image: p.image, qty });
    safeWrite(CART_KEY, cart);
    updateCounters();
    showToast(lang === "ar" ? `تمت إضافة ${nameOf(p)} للسلة` : `${nameOf(p)} ajouté au panier`);
  }

  function toggleWishlist(id) {
    wishlist = wishlist.includes(id) ? wishlist.filter((x) => x !== id) : [...wishlist, id];
    safeWrite(WISH_KEY, wishlist);
    updateCounters();
    renderAllViews();
  }

  function toggleCompare(id) {
    if (compareList.includes(id)) compareList = compareList.filter((x) => x !== id);
    else if (compareList.length < 3) compareList.push(id);
    else showToast("يمكنك مقارنة حتى 3 منتجات في نفس الوقت");
    updateCounters();
  }

  function getCategories() {
    const map = new Map();
    products.forEach((p) => {
      if (!map.has(p.category)) {
        map.set(p.category, {
          key: p.category,
          titleAr: p.categoryAr,
          titleFr: p.categoryFr,
          descAr: p.categoryDescAr,
          descFr: p.categoryDescFr,
          image: p.image
        });
      }
    });
    return [...map.values()];
  }

  function productCardHTML(p) {
    const liked = wishlist.includes(p.id);
    const compared = compareList.includes(p.id);
    return `
      <article class="product-card">
        <img src="${p.image || FALLBACK_IMG}" alt="${nameOf(p)}" loading="lazy" />
        <span class="badge">${p.isOffer ? "عرض خاص" : p.isNew ? "جديد" : catOf(p)}</span>
        <h3>${nameOf(p)}</h3>
        <div class="price-row">
          <span class="price">${p.priceMad} MAD</span>
          ${p.compareMad ? `<span class="compare">${p.compareMad} MAD</span>` : ""}
        </div>
        <span class="stock-ok">${p.inStock ? (lang === "ar" ? "متوفر حالياً" : "En stock") : "غير متوفر"}</span>
        <div class="card-actions">
          <button type="button" class="neon-btn primary small" data-add="${p.id}">${lang === "ar" ? "أضف للسلة" : "Ajouter"}</button>
          <a href="/product/${p.id}" class="neon-btn secondary small" data-nav="/product/${p.id}">${lang === "ar" ? "تفاصيل" : "Détails"}</a>
          <button type="button" class="icon-btn" data-wish="${p.id}" title="مفضلة">${liked ? "♥" : "♡"}</button>
          <button type="button" class="icon-btn" data-cmp="${p.id}" title="مقارنة">${compared ? "✓" : "⇄"}</button>
        </div>
      </article>
    `;
  }

  function bindCardEvents(root) {
    root.querySelectorAll("img").forEach((img) => img.addEventListener("error", () => { img.src = FALLBACK_IMG; }));
    root.querySelectorAll("[data-add]").forEach((b) => b.addEventListener("click", () => {
      const p = products.find((x) => x.id === b.dataset.add);
      if (p) addToCart(p);
    }));
    root.querySelectorAll("[data-wish]").forEach((b) => b.addEventListener("click", () => toggleWishlist(b.dataset.wish)));
    root.querySelectorAll("[data-cmp]").forEach((b) => b.addEventListener("click", () => toggleCompare(b.dataset.cmp)));
    root.querySelectorAll("[data-nav]").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      navigate(a.getAttribute("data-nav"));
    }));
  }

  function renderCineShowcase() {
    if (!products.length) return;
    const spotlight = products.find((p) => p.id === activeSpotlightId) || products[0];
    activeSpotlightId = spotlight.id;

    const mainImg = document.getElementById("cineMainImg");
    const mainName = document.getElementById("cineMainName");
    const mainPrice = document.getElementById("cineMainPrice");
    const shopBtn = document.getElementById("cineShopNowBtn");
    const addBtn = document.getElementById("cineAddSpotlightBtn");
    const thumbs = document.getElementById("cineThumbs");
    const miniCards = document.getElementById("cineMiniCards");

    if (mainImg) {
      mainImg.src = spotlight.image || FALLBACK_IMG;
      mainImg.alt = nameOf(spotlight);
      mainImg.onerror = () => { mainImg.src = FALLBACK_IMG; };
    }
    if (mainName) mainName.textContent = nameOf(spotlight);
    if (mainPrice) mainPrice.textContent = `${spotlight.priceMad} MAD`;
    if (shopBtn) {
      shopBtn.href = `/product/${spotlight.id}`;
      shopBtn.setAttribute("data-nav", `/product/${spotlight.id}`);
    }
    if (addBtn) {
      addBtn.onclick = () => addToCart(spotlight);
    }

    if (thumbs) {
      thumbs.innerHTML = products.slice(0, 4).map((p) => `
        <button type="button" class="${p.id === spotlight.id ? "active" : ""}" data-spot="${p.id}" title="${nameOf(p)}">
          <img src="${p.image || FALLBACK_IMG}" alt="${nameOf(p)}" />
        </button>
      `).join("");
      thumbs.querySelectorAll("[data-spot]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeSpotlightId = btn.dataset.spot;
          renderCineShowcase();
        });
      });
    }

    if (miniCards) {
      const picks = products.filter((p) => p.id !== spotlight.id).slice(0, 2);
      miniCards.innerHTML = picks.map((p) => `
        <button type="button" class="cine-mini-card" data-spot="${p.id}">
          <img src="${p.image || FALLBACK_IMG}" alt="${nameOf(p)}" />
          <div>
            <small>${p.isOffer ? "عرض خاص" : catOf(p)}</small>
            <strong>${nameOf(p)}</strong>
            <span class="price" style="font-size:0.82rem">${p.priceMad} MAD</span>
          </div>
        </button>
      `).join("");
      miniCards.querySelectorAll("[data-spot]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeSpotlightId = btn.dataset.spot;
          renderCineShowcase();
        });
      });
    }
  }

  function renderHome() {
    renderCineShowcase();
    const feat = document.getElementById("homeFeaturedGrid");
    if (feat) {
      feat.innerHTML = products.filter((p) => p.isFeatured).slice(0, 4).map(productCardHTML).join("");
      bindCardEvents(feat);
    }
    const cats = document.getElementById("homeCategoriesGrid");
    if (cats) {
      cats.innerHTML = getCategories().map((c) => `
        <a href="/products?category=${c.key}" class="hub-card" data-nav="/products?category=${c.key}" style="text-decoration:none;color:inherit">
          <img src="${c.image || FALLBACK_IMG}" alt="${lang === "ar" ? c.titleAr : c.titleFr}" />
          <h3>${lang === "ar" ? c.titleAr : c.titleFr}</h3>
          <p style="color:var(--muted);font-size:0.88rem">${lang === "ar" ? c.descAr : c.descFr}</p>
        </a>
      `).join("");
      bindCardEvents(cats);
    }
  }

  function renderNavigator() {
    const grid = document.getElementById("navigatorGrid");
    if (!grid) return;
    grid.innerHTML = getCategories().map((c) => `
      <div class="hub-card">
        <img src="${c.image || FALLBACK_IMG}" alt="${lang === "ar" ? c.titleAr : c.titleFr}" />
        <span class="badge">CATEGORY</span>
        <h3>${lang === "ar" ? c.titleAr : c.titleFr}</h3>
        <p style="color:var(--muted);font-size:0.88rem">${lang === "ar" ? c.descAr : c.descFr}</p>
        <a href="/products?category=${c.key}" class="neon-btn primary small" data-nav="/products?category=${c.key}">متابعة ←</a>
      </div>
    `).join("");
    bindCardEvents(grid);
  }

  function populateCategorySelect() {
    const sel = document.getElementById("categoryFilter");
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = `<option value="">كل الأقسام</option>` + getCategories().map((c) => `<option value="${c.key}">${lang === "ar" ? c.titleAr : c.titleFr}</option>`).join("");
    sel.value = prev;
  }

  function renderProducts() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;
    const q = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
    const cat = document.getElementById("categoryFilter")?.value || "";
    const maxP = Number(document.getElementById("priceFilter")?.value || 0);
    const offersOnly = document.getElementById("offersOnlyFilter")?.checked;
    const sort = document.getElementById("sortFilter")?.value || "newest";

    let list = products.filter((p) => {
      if (cat && p.category !== cat) return false;
      if (maxP && p.priceMad > maxP) return false;
      if (offersOnly && !p.isOffer) return false;
      if (q && !`${p.nameAr} ${p.nameFr} ${p.descAr} ${p.categoryAr}`.toLowerCase().includes(q)) return false;
      return true;
    });

    if (sort === "price-asc") list.sort((a, b) => a.priceMad - b.priceMad);
    else if (sort === "price-desc") list.sort((a, b) => b.priceMad - a.priceMad);

    if (!list.length) {
      grid.innerHTML = `<div class="neon-panel" style="grid-column:1/-1;text-align:center;color:var(--muted)">لا توجد منتجات مطابقة لخيارات البحث الحالية.</div>`;
      return;
    }
    grid.innerHTML = list.map(productCardHTML).join("");
    bindCardEvents(grid);
  }

  function renderProductDetail(id) {
    const box = document.getElementById("productDetailContainer");
    const rel = document.getElementById("relatedGrid");
    const p = products.find((x) => x.id === id) || products[0];
    if (!p || !box) return;
    const gallery = Array.isArray(p.gallery) && p.gallery.length ? p.gallery : [p.image];
    box.innerHTML = `
      <div class="detail-layout">
        <div>
          <img id="detailMainImg" class="detail-main-img" src="${gallery[0] || FALLBACK_IMG}" alt="${nameOf(p)}" />
          <div class="thumbs">
            ${gallery.map((g, i) => `<img src="${g}" class="${i === 0 ? "active" : ""}" data-thumb="${g}" />`).join("")}
          </div>
        </div>
        <div>
          <span class="badge">${catOf(p)}</span>
          <h1 style="margin:6px 0">${nameOf(p)}</h1>
          <div class="price-row" style="margin:10px 0">
            <span class="price" style="font-size:1.5rem">${p.priceMad} MAD</span>
            ${p.compareMad ? `<span class="compare">${p.compareMad} MAD</span>` : ""}
          </div>
          <p style="color:var(--muted)">${descOf(p)}</p>
          <ul class="specs-list">${(p.specs || []).map((s) => `<li>${s}</li>`).join("")}</ul>
          <p style="font-size:0.86rem;color:var(--silver);margin-bottom:14px">التوصيل: ${SHIPPING_MAD} MAD (مجاني فوق ${FREE_SHIPPING_THRESHOLD} MAD) • الدفع عند الاستلام</p>
          <div class="hero-actions" style="justify-content:flex-start">
            <button type="button" id="detailAddBtn" class="neon-btn primary">أضف إلى السلة</button>
            <button type="button" class="neon-btn secondary" data-wish="${p.id}">${wishlist.includes(p.id) ? "في المفضلة ♥" : "أضف للمفضلة ♡"}</button>
          </div>
        </div>
      </div>
    `;
    box.querySelectorAll("[data-thumb]").forEach((t) => t.addEventListener("click", () => {
      document.getElementById("detailMainImg").src = t.dataset.thumb;
      box.querySelectorAll("[data-thumb]").forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
    }));
    document.getElementById("detailAddBtn")?.addEventListener("click", () => addToCart(p));
    box.querySelectorAll("[data-wish]").forEach((b) => b.addEventListener("click", () => { toggleWishlist(p.id); renderProductDetail(p.id); }));
    if (rel) {
      rel.innerHTML = products.filter((x) => x.id !== p.id && x.category === p.category).slice(0, 3).map(productCardHTML).join("");
      bindCardEvents(rel);
    }
  }

  function renderCart() {
    const box = document.getElementById("cartContainer");
    if (!box) return;
    if (!cart.length) {
      box.innerHTML = `<div class="neon-panel" style="grid-column:1/-1;text-align:center">سلتك فارغة حالياً. <a href="/products" class="text-link" data-nav="/products">تصفح المنتجات</a></div>`;
      bindCardEvents(box);
      return;
    }
    const { subtotal, shipping, total } = calcTotals();
    box.innerHTML = `
      <div>
        ${cart.map((i) => `
          <div class="cart-item">
            <img src="${i.image || FALLBACK_IMG}" alt="${nameOf(i)}" />
            <div class="cart-item-info">
              <strong>${nameOf(i)}</strong>
              <div class="price">${i.priceMad} MAD</div>
            </div>
            <div class="qty-btns">
              <button type="button" data-q="${i.id}" data-d="-1">-</button>
              <span>${i.qty}</span>
              <button type="button" data-q="${i.id}" data-d="1">+</button>
              <button type="button" data-rm="${i.id}" title="حذف">✕</button>
            </div>
          </div>
        `).join("")}
      </div>
      <div class="checkout-summary">
        <h3>ملخص السلة</h3>
        <p>المجموع الفرعي: <strong>${subtotal} MAD</strong></p>
        <p>تكلفة التوصيل: <strong>${shipping === 0 ? "مجاني" : shipping + " MAD"}</strong></p>
        <hr style="border-color:rgba(192,192,192,0.2);margin:10px 0" />
        <p style="font-size:1.1rem">الإجمالي الكلي: <strong class="price">${total} MAD</strong></p>
        <a href="/checkout" class="neon-btn primary" style="width:100%;margin-top:14px" data-nav="/checkout">إتمام الطلب ←</a>
      </div>
    `;
    box.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => {
      const it = cart.find((x) => x.id === b.dataset.q);
      if (!it) return;
      it.qty += Number(b.dataset.d);
      if (it.qty <= 0) cart = cart.filter((x) => x.id !== b.dataset.q);
      safeWrite(CART_KEY, cart); updateCounters(); renderCart();
    }));
    box.querySelectorAll("[data-rm]").forEach((b) => b.addEventListener("click", () => {
      cart = cart.filter((x) => x.id !== b.dataset.rm);
      safeWrite(CART_KEY, cart); updateCounters(); renderCart();
    }));
    bindCardEvents(box);
  }

  function renderCheckoutReview() {
    const box = document.getElementById("checkoutReviewBox");
    if (!box) return;
    if (!cart.length) { box.textContent = "السلة فارغة."; return; }
    const { shipping, total } = calcTotals();
    box.innerHTML = `
      ${cart.map((i) => `<div>• ${nameOf(i)} × ${i.qty} — <strong>${i.priceMad * i.qty} MAD</strong></div>`).join("")}
      <hr style="border-color:rgba(192,192,192,0.2);margin:10px 0" />
      <div>الاسم: <strong>${document.getElementById("fullName")?.value || ""}</strong></div>
      <div>الهاتف: <strong>${document.getElementById("phone")?.value || ""}</strong></div>
      <div>العنوان: <strong>${document.getElementById("city")?.value || ""} — ${document.getElementById("address")?.value || ""}</strong></div>
      <div style="margin-top:10px">التوصيل: ${shipping === 0 ? "مجاني" : shipping + " MAD"} | الإجمالي: <strong class="price">${total} MAD</strong></div>
    `;
  }

  function setCheckoutStep(step) {
    currentCheckoutStep = step;
    document.querySelectorAll(".c-step").forEach((s) => s.classList.toggle("active", Number(s.dataset.cstep) <= step));
    document.querySelectorAll(".chk-pane").forEach((p) => p.classList.toggle("active", Number(p.dataset.pane) === step));
    if (step === 3) renderCheckoutReview();
  }

  function renderTrackView(orderIdQuery = "") {
    const orders = safeRead(ORDERS_KEY, []);
    const box = document.getElementById("trackResult");
    if (!box) return;
    const found = orderIdQuery
      ? orders.find((o) => o.orderId.toLowerCase() === orderIdQuery.trim().toLowerCase())
      : orders[orders.length - 1];
    if (!found) {
      box.textContent = orderIdQuery ? "لم يتم العثور على طلب بهذا الرقم في هذا المتصفح." : "أدخل رقم الطلب لعرض حالته الحالية.";
      return;
    }
    box.innerHTML = `
      <div>رقم الطلب: <strong class="price">${found.orderId}</strong></div>
      <div>العميل: <strong>${found.name}</strong> (${found.phone})</div>
      <div>المدينة: <strong>${found.city}</strong> — ${found.address}</div>
      <div>الإجمالي عند الاستلام: <strong>${found.total} MAD</strong></div>
    `;
  }

  function renderAdminView() {
    const orders = safeRead(ORDERS_KEY, []);
    const sum = orders.reduce((a, b) => a + Number(b.total || 0), 0);
    const grid = document.getElementById("adminStatsGrid");
    if (!grid) return;
    grid.innerHTML = `
      <article class="trust-card"><span class="badge">ORDERS</span><h3>الطلبات المحلية</h3><p class="price">${orders.length}</p></article>
      <article class="trust-card"><span class="badge">SALES</span><h3>قيمة الطلبات المسجلة</h3><p class="price">${sum} MAD</p></article>
      <article class="trust-card"><span class="badge">CATALOG</span><h3>المنتجات النشطة</h3><p class="price">${products.length}</p></article>
    `;
  }

  function navigate(rawPath, push = true) {
    const url = new URL(rawPath, location.origin);
    const path = url.pathname;
    if (push && location.pathname + location.search !== url.pathname + url.search) {
      history.pushState(null, "", url.pathname + url.search);
    }

    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.querySelectorAll(".main-nav a").forEach((a) => a.classList.toggle("active", a.getAttribute("data-nav") === path));

    if (path === "/navigator") {
      document.getElementById("view-navigator").classList.add("active");
      renderNavigator();
    } else if (path === "/products") {
      document.getElementById("view-products").classList.add("active");
      if (url.searchParams.get("category")) document.getElementById("categoryFilter").value = url.searchParams.get("category");
      document.getElementById("offersOnlyFilter").checked = url.searchParams.get("offers") === "1";
      renderProducts();
    } else if (path.startsWith("/product/")) {
      document.getElementById("view-product").classList.add("active");
      renderProductDetail(path.replace("/product/", ""));
    } else if (path === "/cart") {
      document.getElementById("view-cart").classList.add("active");
      renderCart();
    } else if (path === "/checkout") {
      document.getElementById("view-checkout").classList.add("active");
      setCheckoutStep(1);
    } else if (path === "/order-success" && lastOrder) {
      document.getElementById("view-success").classList.add("active");
      document.getElementById("successOrderBox").innerHTML = `
        <p>رقم الطلب: <strong class="price">${lastOrder.orderId}</strong></p>
        <p>العميل: ${lastOrder.name} (${lastOrder.phone})</p>
        <p>التوصيل: ${lastOrder.city} — ${lastOrder.address}</p>
        <p>الإجمالي عند الاستلام: <strong>${lastOrder.total} MAD</strong></p>
      `;
    } else if (path === "/track") {
      document.getElementById("view-track").classList.add("active");
      renderTrackView();
    } else if (path === "/admin") {
      document.getElementById("view-admin").classList.add("active");
      renderAdminView();
    } else {
      document.getElementById("view-home").classList.add("active");
      renderHome();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderAllViews() {
    renderHome();
    renderNavigator();
    renderProducts();
    renderCart();
    updateCounters();
  }

  // AI ASSISTANT
  const aiDrawer = document.getElementById("aiDrawer");
  const aiMessages = document.getElementById("aiMessages");
  function appendAiMsg(text, isUser = false, matchedProducts = []) {
    const div = document.createElement("div");
    div.className = `ai-msg ${isUser ? "user" : "bot"}`;
    div.innerHTML = `<p>${text}</p>`;
    if (matchedProducts.length) {
      div.innerHTML += matchedProducts.slice(0, 3).map((p) => `
        <div class="ai-card-mini">
          <img src="${p.image || FALLBACK_IMG}" alt="${nameOf(p)}" />
          <div style="flex:1"><strong>${nameOf(p)}</strong><div class="price" style="font-size:0.85rem">${p.priceMad} MAD</div></div>
          <button type="button" class="pill-btn" data-ai-add="${p.id}">+</button>
        </div>
      `).join("");
    }
    aiMessages.appendChild(div);
    div.querySelectorAll("[data-ai-add]").forEach((b) => b.addEventListener("click", () => {
      const p = products.find((x) => x.id === b.dataset.aiAdd);
      if (p) addToCart(p);
    }));
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  document.getElementById("aiForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = document.getElementById("aiInput");
    const q = input.value.trim();
    if (!q) return;
    input.value = "";
    appendAiMsg(q, true);

    const budgetMatch = q.match(/(\d{2,5})/);
    const maxBudget = budgetMatch ? Number(budgetMatch[1]) : null;
    const matched = products.filter((p) => {
      const byPrice = !maxBudget || p.priceMad <= maxBudget;
      const byText = /ساعة|montre|watch/i.test(q) ? p.category === "watches"
        : /سماعة|صوت|audio|casque/i.test(q) ? p.category === "audio"
        : /حقيبة|مصباح|اكسسوار|sac|lampe/i.test(q) ? p.category === "accessories"
        : true;
      return byPrice && byText;
    });

    try {
      const res = await fetch("/api/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, catalog: products, lang })
      });
      const data = await res.json();
      if (data.mode === "ai-backend" && data.reply) {
        document.getElementById("aiModeBadge").textContent = "Live AI Backend";
        appendAiMsg(data.reply, false, matched);
        return;
      }
    } catch { /* fallback below */ }

    document.getElementById("aiModeBadge").textContent = "Verified Catalog Filter";
    const msg = matched.length
      ? (maxBudget ? `هذه المنتجات المتوفرة فعلياً ضمن ميزانية ${maxBudget} درهم:` : "هذه أقرب المنتجات المتوفرة حالياً في المتجر:")
      : "لم أجد منتجاً مطابقاً لهذه الميزانية أو الكلمة في الكتالوج الحالي.";
    appendAiMsg(msg, false, matched);
  });

  // EVENTS
  document.body.addEventListener("click", (e) => {
    const nav = e.target.closest("[data-nav]");
    if (nav) { e.preventDefault(); navigate(nav.getAttribute("data-nav")); }
  });
  window.addEventListener("popstate", () => navigate(location.pathname + location.search, false));

  document.getElementById("langToggle")?.addEventListener("click", () => {
    lang = lang === "ar" ? "fr" : "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("langToggle").textContent = lang === "ar" ? "FR" : "AR";
    populateCategorySelect();
    renderAllViews();
  });

  ["searchInput", "categoryFilter", "priceFilter", "sortFilter", "offersOnlyFilter"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", renderProducts);
    document.getElementById(id)?.addEventListener("change", renderProducts);
  });

  const openAi = () => aiDrawer.classList.add("open");
  document.getElementById("openAssistantBtn")?.addEventListener("click", openAi);
  document.getElementById("heroAiBtn")?.addEventListener("click", openAi);
  document.getElementById("closeAiBtn")?.addEventListener("click", () => aiDrawer.classList.remove("open"));
  document.getElementById("openSearchBtn")?.addEventListener("click", () => { navigate("/products"); document.getElementById("searchInput")?.focus(); });
  document.getElementById("navSearchBtn")?.addEventListener("click", () => { navigate("/products"); document.getElementById("searchInput")?.focus(); });

  document.getElementById("trackBtn")?.addEventListener("click", () => {
    renderTrackView(document.getElementById("trackInput")?.value || "");
  });

  const modal = document.getElementById("utilityModal");
  document.getElementById("closeUtilityModal")?.addEventListener("click", () => modal.close());
  document.getElementById("openWishlistBtn")?.addEventListener("click", () => {
    document.getElementById("utilityModalTitle").textContent = "المفضلة";
    const items = products.filter((p) => wishlist.includes(p.id));
    document.getElementById("utilityModalBody").innerHTML = items.length ? `<div class="products-grid">${items.map(productCardHTML).join("")}</div>` : "قائمة المفضلة فارغة.";
    bindCardEvents(document.getElementById("utilityModalBody"));
    modal.showModal();
  });
  document.getElementById("openCompareBtn")?.addEventListener("click", () => {
    document.getElementById("utilityModalTitle").textContent = "مقارنة المنتجات";
    const items = products.filter((p) => compareList.includes(p.id));
    document.getElementById("utilityModalBody").innerHTML = items.length ? `<div class="products-grid">${items.map(productCardHTML).join("")}</div>` : "اختر منتجين على الأقل بزر ⇄ للمقارنة.";
    bindCardEvents(document.getElementById("utilityModalBody"));
    modal.showModal();
  });

  // THREE-STEP CHECKOUT
  const isMaPhone = (v) => /^(?:\+212|00212|0)?[567]\d{8}$/.test(v.replace(/[\s()-]/g, ""));
  document.querySelectorAll("[data-next]").forEach((btn) => btn.addEventListener("click", () => {
    const next = Number(btn.dataset.next);
    const st = document.getElementById("statusMsg");
    st.textContent = "";
    if (next === 2 && (!document.getElementById("fullName").value.trim() || !isMaPhone(document.getElementById("phone").value.trim()))) {
      st.className = "status-err"; st.textContent = "أدخل الاسم الكامل ورقم هاتف مغربي صحيح (06/07/05)."; return;
    }
    if (next === 3 && (!document.getElementById("city").value.trim() || !document.getElementById("address").value.trim())) {
      st.className = "status-err"; st.textContent = "أدخل المدينة والعنوان التفصيلي."; return;
    }
    setCheckoutStep(next);
  }));
  document.querySelectorAll("[data-prev]").forEach((btn) => btn.addEventListener("click", () => setCheckoutStep(Number(btn.dataset.prev))));

  document.getElementById("checkoutForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const st = document.getElementById("statusMsg");
    if (!cart.length) { st.className = "status-err"; st.textContent = "السلة فارغة."; return; }
    if (!document.getElementById("agreeTerms")?.checked) {
      st.className = "status-err"; st.textContent = "يرجى الموافقة على الشروط والأحكام قبل تأكيد الطلب."; return;
    }
    const name = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const city = document.getElementById("city").value.trim();
    const address = document.getElementById("address").value.trim();
    const notes = document.getElementById("notes").value.trim();
    const { total } = calcTotals();
    const orderId = "AS-" + Date.now().toString().slice(-6);
    const submitBtn = document.getElementById("submitOrderBtn");
    submitBtn.disabled = true;

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${ORDER_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Order ${orderId} — ${name} (${total} MAD)`,
          order_id: orderId, customer_name: name, phone, city, address, notes,
          items: cart.map((i) => `${i.nameAr} x${i.qty}`).join(" | "),
          total_mad: `${total} MAD`
        })
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      lastOrder = { orderId, name, phone, city, address, total };
      const orders = safeRead(ORDERS_KEY, []);
      orders.push(lastOrder);
      safeWrite(ORDERS_KEY, orders);
      cart = []; safeWrite(CART_KEY, cart); updateCounters(); e.target.reset();
      navigate("/order-success");
    } catch {
      st.className = "status-err"; st.textContent = "تعذر إرسال الطلب حالياً. تحقق من الاتصال وحاول مجدداً.";
    } finally {
      submitBtn.disabled = false;
    }
  });

  async function init() {
    mountBrandFallbacks();
    try {
      const res = await fetch("/products.json", { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      products = await res.json();
    } catch {
      products = [];
    }
    populateCategorySelect();
    updateCounters();
    appendAiMsg("مرحباً! أنا مساعد AISSAM SHOP. اكتب نوع المنتج أو ميزانيتك بالدرهم وسأعرض لك المتوفر فعلياً.");
    navigate(location.pathname + location.search, false);
  }
  init();
})();
