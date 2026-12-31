(() => {
  const ORDER_EMAIL = "essamgani19@gmail.com";
  const SHIPPING_MAD = 25;
  const FREE_SHIPPING_THRESHOLD = 400;
  const CART_KEY = "aissam_cart_v3";
  const WISH_KEY = "aissam_wish_v3";
  const ORDERS_KEY = "aissam_orders_local";
  const FALLBACK_IMG = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#0d0d0d"/><text x="50%" y="50%" fill="#087BFF" font-family="sans-serif" font-size="32" text-anchor="middle" dominant-baseline="middle">AISSAM SHOP</text></svg>'
  );

  let lang = "ar";
  let products = [];
  let storageOk = true;
  let cart = safeRead(CART_KEY, []);
  let wishlist = safeRead(WISH_KEY, []);
  let compareList = [];
  let lastOrder = null;

  const $ = (id) => document.getElementById(id);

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

  function showToast(msg) {
    const t = $("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window.__t);
    window.__t = setTimeout(() => t.classList.remove("show"), 3200);
  }

  function mountBrandFallbacks() {
    const tpl = $("svgBrandTemplate");
    if (!tpl) return;
    document.querySelectorAll("img[data-brand-slot]").forEach((img) => {
      img.addEventListener("error", () => {
        const svg = tpl.cloneNode(true);
        svg.removeAttribute("id");
        svg.style.display = "block";
        img.replaceWith(svg);
      }, { once: true });
    });
  }

  function updateCounters() {
    $("headerCartCount").textContent = String(cart.reduce((s, i) => s + i.qty, 0));
    $("wishlistCount").textContent = String(wishlist.length);
    $("compareCount").textContent = String(compareList.length);
    const w = $("storageNotice");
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

  function addToCart(p) {
    const found = cart.find((x) => x.id === p.id);
    if (found) found.qty += 1;
    else cart.push({ id: p.id, nameAr: p.nameAr, nameFr: p.nameFr, priceMad: Number(p.priceMad), image: p.image, qty: 1 });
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
    renderProducts();
  }

  function getCategories() {
    const map = new Map();
    products.forEach((p) => {
      if (!map.has(p.category)) {
        map.set(p.category, {
          key: p.category, titleAr: p.categoryAr, titleFr: p.categoryFr,
          descAr: p.categoryDescAr, descFr: p.categoryDescFr, image: p.image
        });
      }
    });
    return [...map.values()];
  }

  function productCardHTML(p) {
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
          <button type="button" class="icon-btn" data-wish="${p.id}" title="مفضلة">${wishlist.includes(p.id) ? "♥" : "♡"}</button>
          <button type="button" class="icon-btn" data-cmp="${p.id}" title="مقارنة">${compareList.includes(p.id) ? "✓" : "⇄"}</button>
        </div>
      </article>
    `;
  }

  function bindCardEvents(root) {
    root.querySelectorAll("img").forEach((img) => img.addEventListener("error", () => { img.src = FALLBACK_IMG; }, { once: true }));
    root.querySelectorAll("[data-add]").forEach((b) => b.addEventListener("click", () => {
      const p = products.find((x) => x.id === b.dataset.add);
      if (p) addToCart(p);
    }));
    root.querySelectorAll("[data-wish]").forEach((b) => b.addEventListener("click", () => toggleWishlist(b.dataset.wish)));
    root.querySelectorAll("[data-cmp]").forEach((b) => b.addEventListener("click", () => toggleCompare(b.dataset.cmp)));
  }

  function categoryCard(c, asLink) {
    const title = lang === "ar" ? c.titleAr : c.titleFr;
    const desc = lang === "ar" ? c.descAr : c.descFr;
    const href = `/products?category=${c.key}`;
    const inner = `<img src="${c.image || FALLBACK_IMG}" alt="${title}" /><h3>${title}</h3><p style="color:var(--muted);font-size:0.88rem">${desc}</p>`;
    return asLink
      ? `<a href="${href}" class="hub-card" data-nav="${href}" style="text-decoration:none;color:inherit">${inner}</a>`
      : `<div class="hub-card">${inner}<a href="${href}" class="neon-btn primary small" data-nav="${href}">متابعة</a></div>`;
  }

  function renderHome() {
    const feat = $("homeFeaturedGrid");
    feat.innerHTML = products.filter((p) => p.isFeatured).slice(0, 4).map(productCardHTML).join("");
    bindCardEvents(feat);
    const cats = $("homeCategoriesGrid");
    cats.innerHTML = getCategories().map((c) => categoryCard(c, true)).join("");
    bindCardEvents(cats);
  }

  function renderNavigator() {
    const grid = $("navigatorGrid");
    grid.innerHTML = getCategories().map((c) => categoryCard(c, false)).join("");
    bindCardEvents(grid);
  }

  function populateCategorySelect() {
    const sel = $("categoryFilter");
    const prev = sel.value;
    sel.innerHTML = `<option value="">كل الأقسام</option>` + getCategories().map((c) => `<option value="${c.key}">${lang === "ar" ? c.titleAr : c.titleFr}</option>`).join("");
    sel.value = prev;
  }

  function renderProducts() {
    const grid = $("productsGrid");
    const q = $("searchInput").value.trim().toLowerCase();
    const cat = $("categoryFilter").value;
    const maxP = Number($("priceFilter").value || 0);
    const offersOnly = $("offersOnlyFilter").checked;
    const sort = $("sortFilter").value;

    const list = products.filter((p) => {
      if (cat && p.category !== cat) return false;
      if (maxP && p.priceMad > maxP) return false;
      if (offersOnly && !p.isOffer) return false;
      return !q || `${p.nameAr} ${p.nameFr} ${p.descAr} ${p.categoryAr}`.toLowerCase().includes(q);
    });
    if (sort === "price-asc") list.sort((a, b) => a.priceMad - b.priceMad);
    else if (sort === "price-desc") list.sort((a, b) => b.priceMad - a.priceMad);

    grid.innerHTML = list.length
      ? list.map(productCardHTML).join("")
      : `<div class="neon-panel" style="grid-column:1/-1;text-align:center;color:var(--muted)">لا توجد منتجات مطابقة. جرّب تغيير خيارات البحث.</div>`;
    bindCardEvents(grid);
  }

  function renderProductDetail(id) {
    const box = $("productDetailContainer");
    const rel = $("relatedGrid");
    const p = products.find((x) => x.id === id) || products[0];
    if (!p) return;
    const gallery = Array.isArray(p.gallery) && p.gallery.length ? p.gallery : [p.image];
    box.innerHTML = `
      <div class="detail-layout">
        <div>
          <img id="detailMainImg" class="detail-main-img" src="${gallery[0] || FALLBACK_IMG}" alt="${nameOf(p)}" />
          <div class="thumbs">
            ${gallery.map((g, i) => `<img src="${g}" alt="" class="${i === 0 ? "active" : ""}" data-thumb="${g}" />`).join("")}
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
          <p style="font-size:0.86rem;color:var(--silver);margin-bottom:14px">التوصيل: ${SHIPPING_MAD} MAD (مجاني ابتداءً من ${FREE_SHIPPING_THRESHOLD} MAD) • الدفع عند الاستلام</p>
          <div class="hero-actions" style="justify-content:flex-start">
            <button type="button" id="detailAddBtn" class="neon-btn primary">أضف إلى السلة</button>
            <button type="button" id="detailWishBtn" class="neon-btn secondary">${wishlist.includes(p.id) ? "في المفضلة ♥" : "أضف للمفضلة ♡"}</button>
          </div>
        </div>
      </div>
    `;
    box.querySelectorAll("[data-thumb]").forEach((t) => t.addEventListener("click", () => {
      $("detailMainImg").src = t.dataset.thumb;
      box.querySelectorAll("[data-thumb]").forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
    }));
    $("detailAddBtn").addEventListener("click", () => addToCart(p));
    $("detailWishBtn").addEventListener("click", () => { toggleWishlist(p.id); renderProductDetail(p.id); });
    rel.innerHTML = products.filter((x) => x.id !== p.id && x.category === p.category).slice(0, 3).map(productCardHTML).join("");
    bindCardEvents(rel);
  }

  function changeCart() {
    safeWrite(CART_KEY, cart);
    updateCounters();
    renderCart();
  }

  function renderCart() {
    const box = $("cartContainer");
    if (!cart.length) {
      box.innerHTML = `<div class="neon-panel" style="grid-column:1/-1;text-align:center">سلتك فارغة حالياً. <a href="/products" class="text-link" data-nav="/products">تصفح المنتجات</a></div>`;
      return;
    }
    const { subtotal, shipping, total } = calcTotals();
    box.innerHTML = `
      <div>
        ${cart.map((i) => `
          <div class="cart-item">
            <img src="${i.image || FALLBACK_IMG}" alt="${nameOf(i)}" />
            <div class="cart-item-info"><strong>${nameOf(i)}</strong><div class="price">${i.priceMad} MAD</div></div>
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
        <p>التوصيل: <strong>${shipping === 0 ? "مجاني" : shipping + " MAD"}</strong></p>
        <hr style="border-color:rgba(192,192,192,0.2);margin:10px 0" />
        <p style="font-size:1.1rem">الإجمالي: <strong class="price">${total} MAD</strong></p>
        <a href="/checkout" class="neon-btn primary" style="width:100%;margin-top:14px" data-nav="/checkout">إتمام الطلب</a>
      </div>
    `;
    box.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => {
      const it = cart.find((x) => x.id === b.dataset.q);
      if (!it) return;
      it.qty += Number(b.dataset.d);
      if (it.qty <= 0) cart = cart.filter((x) => x.id !== it.id);
      changeCart();
    }));
    box.querySelectorAll("[data-rm]").forEach((b) => b.addEventListener("click", () => {
      cart = cart.filter((x) => x.id !== b.dataset.rm);
      changeCart();
    }));
    bindCardEvents(box);
  }

  function renderCheckoutReview() {
    const box = $("checkoutReviewBox");
    if (!cart.length) { box.textContent = "السلة فارغة."; return; }
    const { shipping, total } = calcTotals();
    box.innerHTML = `
      ${cart.map((i) => `<div>• ${nameOf(i)} × ${i.qty} — <strong>${i.priceMad * i.qty} MAD</strong></div>`).join("")}
      <hr style="border-color:rgba(192,192,192,0.2);margin:10px 0" />
      <div>الاسم: <strong>${$("fullName").value}</strong></div>
      <div>الهاتف: <strong>${$("phone").value}</strong></div>
      <div>العنوان: <strong>${$("city").value} — ${$("address").value}</strong></div>
      <div style="margin-top:10px">التوصيل: ${shipping === 0 ? "مجاني" : shipping + " MAD"} | الإجمالي: <strong class="price">${total} MAD</strong></div>
    `;
  }

  function setCheckoutStep(step) {
    document.querySelectorAll(".c-step").forEach((s) => s.classList.toggle("active", Number(s.dataset.cstep) <= step));
    document.querySelectorAll(".chk-pane").forEach((p) => p.classList.toggle("active", Number(p.dataset.pane) === step));
    if (step === 3) renderCheckoutReview();
  }

  function renderTrackView(query = "") {
    const orders = safeRead(ORDERS_KEY, []);
    const box = $("trackResult");
    const found = query
      ? orders.find((o) => o.orderId.toLowerCase() === query.trim().toLowerCase())
      : orders[orders.length - 1];
    if (!found) {
      box.textContent = query ? "لم يتم العثور على طلب بهذا الرقم في هذا المتصفح." : "أدخل رقم الطلب لعرض تفاصيله.";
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
    $("adminStatsGrid").innerHTML = `
      <article class="trust-card"><h3>الطلبات المحلية</h3><p class="price">${orders.length}</p></article>
      <article class="trust-card"><h3>قيمة الطلبات</h3><p class="price">${sum} MAD</p></article>
      <article class="trust-card"><h3>المنتجات</h3><p class="price">${products.length}</p></article>
    `;
  }

  function navigate(rawPath, push = true) {
    const url = new URL(rawPath, location.origin);
    const path = url.pathname;
    if (push && location.pathname + location.search !== path + url.search) {
      history.pushState(null, "", path + url.search);
    }
    $("utilityModal").close();
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.querySelectorAll(".main-nav a").forEach((a) => a.classList.toggle("active", a.getAttribute("data-nav") === path));
    const show = (id) => $(id).classList.add("active");

    if (path === "/navigator") {
      show("view-navigator");
      renderNavigator();
    } else if (path === "/products") {
      show("view-products");
      $("categoryFilter").value = url.searchParams.get("category") || "";
      $("offersOnlyFilter").checked = url.searchParams.get("offers") === "1";
      renderProducts();
    } else if (path.startsWith("/product/")) {
      show("view-product");
      renderProductDetail(path.replace("/product/", ""));
    } else if (path === "/cart") {
      show("view-cart");
      renderCart();
    } else if (path === "/checkout") {
      show("view-checkout");
      setCheckoutStep(1);
    } else if (path === "/order-success" && lastOrder) {
      show("view-success");
      $("successOrderBox").innerHTML = `
        <p>رقم الطلب: <strong class="price">${lastOrder.orderId}</strong></p>
        <p>العميل: ${lastOrder.name} (${lastOrder.phone})</p>
        <p>التوصيل: ${lastOrder.city} — ${lastOrder.address}</p>
        <p>الإجمالي عند الاستلام: <strong>${lastOrder.total} MAD</strong></p>
      `;
    } else if (path === "/track") {
      show("view-track");
      renderTrackView();
    } else if (path === "/admin") {
      show("view-admin");
      renderAdminView();
    } else {
      show("view-home");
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
  function appendAiMsg(text, isUser = false, matched = []) {
    const box = $("aiMessages");
    const div = document.createElement("div");
    div.className = `ai-msg ${isUser ? "user" : "bot"}`;
    div.innerHTML = `<p>${String(text).replace(/</g, "&lt;")}</p>` + matched.slice(0, 3).map((p) => `
      <div class="ai-card-mini">
        <img src="${p.image || FALLBACK_IMG}" alt="${nameOf(p)}" />
        <div style="flex:1"><strong>${nameOf(p)}</strong><div class="price" style="font-size:0.85rem">${p.priceMad} MAD</div></div>
        <button type="button" class="pill-btn" data-add="${p.id}">+</button>
      </div>
    `).join("");
    box.appendChild(div);
    bindCardEvents(div);
    box.scrollTop = box.scrollHeight;
  }

  $("aiForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = $("aiInput");
    const q = input.value.trim();
    if (!q) return;
    input.value = "";
    appendAiMsg(q, true);

    const budgetMatch = q.match(/(\d{2,5})/);
    const maxBudget = budgetMatch ? Number(budgetMatch[1]) : null;
    const category = /ساعة|montre|watch/i.test(q) ? "watches"
      : /سماعة|صوت|audio|casque/i.test(q) ? "audio"
      : /حقيبة|مصباح|اكسسوار|sac|lampe/i.test(q) ? "accessories"
      : null;
    const matched = products.filter((p) => (!maxBudget || p.priceMad <= maxBudget) && (!category || p.category === category));

    try {
      const res = await fetch("/api/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, catalog: products, lang })
      });
      const data = await res.json();
      if (data.mode === "ai-backend" && data.reply) {
        $("aiModeBadge").textContent = "Live AI Backend";
        appendAiMsg(data.reply, false, matched);
        return;
      }
    } catch { /* fallback below */ }

    $("aiModeBadge").textContent = "Verified Catalog Filter";
    const msg = matched.length
      ? (maxBudget ? `هذه المنتجات المتوفرة ضمن ميزانية ${maxBudget} درهم:` : "هذه أقرب المنتجات المتوفرة حالياً:")
      : "لم أجد منتجاً مطابقاً. جرّب ميزانية أو كلمة أخرى.";
    appendAiMsg(msg, false, matched);
  });

  // EVENTS
  document.body.addEventListener("click", (e) => {
    const nav = e.target.closest("[data-nav]");
    if (nav) { e.preventDefault(); navigate(nav.getAttribute("data-nav")); }
  });
  window.addEventListener("popstate", () => navigate(location.pathname + location.search, false));

  $("langToggle").addEventListener("click", () => {
    lang = lang === "ar" ? "fr" : "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $("langToggle").textContent = lang === "ar" ? "FR" : "AR";
    populateCategorySelect();
    renderAllViews();
  });

  ["searchInput", "categoryFilter", "priceFilter", "sortFilter", "offersOnlyFilter"].forEach((id) => {
    $(id).addEventListener("input", renderProducts);
    $(id).addEventListener("change", renderProducts);
  });

  const openAi = () => $("aiDrawer").classList.add("open");
  $("openAssistantBtn").addEventListener("click", openAi);
  $("heroAiBtn").addEventListener("click", openAi);
  $("closeAiBtn").addEventListener("click", () => $("aiDrawer").classList.remove("open"));
  const openSearch = () => { navigate("/products"); $("searchInput").focus(); };
  $("openSearchBtn").addEventListener("click", openSearch);
  $("navSearchBtn").addEventListener("click", openSearch);
  $("trackBtn").addEventListener("click", () => renderTrackView($("trackInput").value));

  function openModal(title, ids, emptyText) {
    $("utilityModalTitle").textContent = title;
    const items = products.filter((p) => ids.includes(p.id));
    const body = $("utilityModalBody");
    body.innerHTML = items.length ? `<div class="products-grid">${items.map(productCardHTML).join("")}</div>` : emptyText;
    bindCardEvents(body);
    $("utilityModal").showModal();
  }
  $("closeUtilityModal").addEventListener("click", () => $("utilityModal").close());
  $("openWishlistBtn").addEventListener("click", () => openModal("المفضلة", wishlist, "قائمة المفضلة فارغة."));
  $("openCompareBtn").addEventListener("click", () => openModal("مقارنة المنتجات", compareList, "اختر منتجين على الأقل بزر ⇄ للمقارنة."));
