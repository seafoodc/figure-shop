const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const ABOUT_ICONS = ["📦", "🚚", "💬"];

const state = {
  category: "all",
  search: "",
  cart: loadCart(),
};

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("gongjai-cart") || "[]");
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("gongjai-cart", JSON.stringify(state.cart));
}

function formatPrice(n) {
  return `$${n.toLocaleString(localeForPrice())}`;
}

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function applyI18n() {
  const lang = getLang();
  document.documentElement.lang = t("meta.lang");

  const title = t("meta.title");
  if (title) document.title = title;

  $$("[data-i18n]").forEach((el) => {
    const val = t(el.dataset.i18n);
    if (typeof val === "string") el.textContent = val;
  });

  $$("[data-i18n-placeholder]").forEach((el) => {
    const val = t(el.dataset.i18nPlaceholder);
    if (typeof val === "string") el.placeholder = val;
  });

  $$("[data-i18n-attr]").forEach((el) => {
    const [attr, key] = el.dataset.i18nAttr.split(":");
    const val = t(key);
    if (typeof val === "string") el.setAttribute(attr, val);
  });

  $$(".lang-switch__btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("lang-switch__btn--active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function renderAbout() {
  const items = t("about.items");
  if (!Array.isArray(items)) return;
  $("#aboutGrid").innerHTML = items
    .map(
      (item, i) => `
    <article>
      <span>${ABOUT_ICONS[i] ?? "✨"}</span>
      <h4>${item.title}</h4>
      <p>${item.desc}</p>
    </article>
  `
    )
    .join("");
}

function filteredProducts() {
  return PRODUCTS.filter((p) => {
    const matchCat = state.category === "all" || p.categoryKey === state.category;
    const q = state.search.trim().toLowerCase();
    const matchSearch = !q || productSearchText(p).includes(q);
    return matchCat && matchSearch;
  });
}

function renderChips() {
  const el = $("#categoryChips");
  el.innerHTML = CATEGORY_KEYS.map(
    (key) =>
      `<button type="button" class="chip${state.category === key ? " chip--active" : ""}" data-cat="${key}" role="tab" aria-selected="${state.category === key}">${tCategory(key)}</button>`
  ).join("");
  el.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.cat;
      renderChips();
      renderProducts();
    });
  });
}

function productCard(p) {
  const lowStock = p.stock <= 5;
  const name = productText(p, "name");
  const badge = tBadge(p.badgeKey);
  const stockLabel =
    p.stock > 0 ? t("product.left")(p.stock) : t("product.soldOut");

  return `
    <article class="card" data-id="${p.id}">
      <div class="card__visual" style="--card-bg: ${p.color}">
        <span class="card__emoji">${p.emoji}</span>
        ${p.isNew ? '<span class="card__new">NEW</span>' : ""}
        <span class="card__badge">${badge}</span>
      </div>
      <div class="card__body">
        <p class="card__series">${p.series}</p>
        <h3 class="card__name">${name}</h3>
        <div class="card__meta">
          <strong>${formatPrice(p.price)}</strong>
          <span class="${lowStock ? "stock--low" : ""}">${stockLabel}</span>
        </div>
        <button type="button" class="btn btn--primary btn--sm btn-add" data-id="${p.id}" ${p.stock === 0 ? "disabled" : ""}>
          ${t("product.addToCart")}
        </button>
      </div>
    </article>
  `;
}

function renderProducts() {
  const list = filteredProducts();
  const grid = $("#productGrid");
  const empty = $("#emptyState");
  grid.innerHTML = list.map(productCard).join("");
  empty.hidden = list.length > 0;

  grid.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".btn-add")) return;
      openModal(card.dataset.id);
    });
  });
  grid.querySelectorAll(".btn-add").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(btn.dataset.id);
    });
  });
}

function openModal(id) {
  const p = getProduct(id);
  if (!p) return;
  const modal = $("#productModal");
  const name = productText(p, "name");
  const desc = productText(p, "desc");
  const badge = tBadge(p.badgeKey);

  $("#modalContent").innerHTML = `
    <button type="button" class="modal__close" id="modalClose" aria-label="${t("a11y.close")}">✕</button>
    <div class="modal__visual" style="--card-bg: ${p.color}">
      <span class="modal__emoji">${p.emoji}</span>
    </div>
    <div class="modal__info">
      <p class="card__series">${p.series} · ${tCategory(p.categoryKey)}</p>
      <h2>${name}</h2>
      <p class="modal__desc">${desc}</p>
      <p class="modal__price">${formatPrice(p.price)}</p>
      <p class="modal__stock">${t("product.stock")(p.stock, badge)}</p>
      <button type="button" class="btn btn--primary btn--block" id="modalAdd" ${p.stock === 0 ? "disabled" : ""}>${t("product.addToCart")}</button>
    </div>
  `;
  $("#modalClose").addEventListener("click", () => modal.close());
  $("#modalAdd").addEventListener("click", () => {
    addToCart(id);
    modal.close();
  });
  modal.showModal();
}

function cartQty(id) {
  const item = state.cart.find((c) => c.id === id);
  return item ? item.qty : 0;
}

function addToCart(id) {
  const p = getProduct(id);
  if (!p || p.stock === 0) return;
  const existing = state.cart.find((c) => c.id === id);
  const current = existing ? existing.qty : 0;
  if (current >= p.stock) {
    flashCart(t("toast.maxStock"));
    return;
  }
  if (existing) existing.qty += 1;
  else state.cart.push({ id, qty: 1 });
  saveCart();
  updateCartUI();
  openCart();
}

function setQty(id, qty) {
  const p = getProduct(id);
  if (qty <= 0) {
    state.cart = state.cart.filter((c) => c.id !== id);
  } else {
    const max = p ? p.stock : qty;
    const item = state.cart.find((c) => c.id === id);
    if (item) item.qty = Math.min(qty, max);
  }
  saveCart();
  updateCartUI();
}

function cartSubtotal() {
  return state.cart.reduce((sum, item) => {
    const p = getProduct(item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function cartShipping(subtotal) {
  if (state.cart.length === 0) return 0;
  return subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
}

function updateCartUI() {
  const count = state.cart.reduce((n, i) => n + i.qty, 0);
  $("#cartCount").textContent = count;
  $("#cartCount").classList.toggle("cart-btn__count--pop", count > 0);

  const itemsEl = $("#cartItems");
  if (state.cart.length === 0) {
    itemsEl.innerHTML = `<li class="cart__empty">${t("cart.empty")}</li>`;
  } else {
    itemsEl.innerHTML = state.cart
      .map((item) => {
        const p = getProduct(item.id);
        if (!p) return "";
        return `
          <li class="cart-item">
            <span class="cart-item__emoji">${p.emoji}</span>
            <div class="cart-item__info">
              <p class="cart-item__name">${productText(p, "name")}</p>
              <p class="cart-item__price">${formatPrice(p.price)}</p>
              <div class="qty">
                <button type="button" data-action="dec" data-id="${p.id}" aria-label="${t("a11y.decrease")}">−</button>
                <span>${item.qty}</span>
                <button type="button" data-action="inc" data-id="${p.id}" aria-label="${t("a11y.increase")}">+</button>
              </div>
            </div>
            <strong>${formatPrice(p.price * item.qty)}</strong>
          </li>
        `;
      })
      .join("");

    itemsEl.querySelectorAll("button[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const cur = cartQty(id);
        if (btn.dataset.action === "inc") setQty(id, cur + 1);
        else setQty(id, cur - 1);
      });
    });
  }

  const sub = cartSubtotal();
  const ship = cartShipping(sub);
  const total = sub + ship;
  $("#subtotal").textContent = formatPrice(sub);
  $("#shipping").textContent =
    state.cart.length === 0 ? "—" : ship === 0 ? t("cart.freeShipping") : formatPrice(ship);
  $("#total").textContent = formatPrice(total);
}

function flashCart(msg) {
  const note = document.createElement("p");
  note.className = "cart-toast";
  note.textContent = msg;
  document.body.appendChild(note);
  requestAnimationFrame(() => note.classList.add("cart-toast--show"));
  setTimeout(() => note.remove(), 2000);
}

function openCart() {
  const drawer = $("#cartDrawer");
  drawer.classList.add("cart--open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  const drawer = $("#cartDrawer");
  drawer.classList.remove("cart--open");
  drawer.setAttribute("aria-hidden", "true");
}

function checkoutWhatsApp() {
  if (state.cart.length === 0) {
    flashCart(t("toast.cartEmpty"));
    return;
  }
  const lines = state.cart.map((item) => {
    const p = getProduct(item.id);
    return `· ${productText(p, "name")} x${item.qty} = ${formatPrice(p.price * item.qty)}`;
  });
  const sub = cartSubtotal();
  const ship = cartShipping(sub);
  const total = sub + ship;
  const text = [
    t("wa.greeting"),
    "",
    ...lines,
    "",
    `${t("wa.subtotal")}: ${formatPrice(sub)}`,
    `${t("wa.shipping")}: ${ship === 0 ? t("wa.freeShipping") : formatPrice(ship)}`,
    `${t("wa.total")}: ${formatPrice(total)}`,
    "",
    t("wa.closing"),
  ].join("\n");
  const phone = "85200000000";
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank");
}

function switchLanguage(lang) {
  setLang(lang);
  applyI18n();
  renderAbout();
  renderChips();
  renderProducts();
  updateCartUI();
}

function init() {
  applyI18n();
  renderAbout();
  renderChips();
  renderProducts();
  updateCartUI();

  $$(".lang-switch__btn").forEach((btn) => {
    btn.addEventListener("click", () => switchLanguage(btn.dataset.lang));
  });

  $("#search").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  $("#openCart").addEventListener("click", openCart);
  $("#closeCart").addEventListener("click", closeCart);
  $("#cartBackdrop").addEventListener("click", closeCart);
  $("#checkoutBtn").addEventListener("click", checkoutWhatsApp);

  $("#productModal").addEventListener("click", (e) => {
    if (e.target === $("#productModal")) $("#productModal").close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCart();
  });
}

init();
