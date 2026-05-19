const I18N = {
  zh: {
    meta: { title: "公仔屋 · Gongjai House", lang: "zh-HK" },
    brand: { name: "公仔屋", tagline: "Gongjai House" },
    nav: { shop: "全部公仔", new: "新品", about: "關於", label: "主選單" },
    hero: {
      tag: "香港寄貨 · 正版現貨",
      title: "搵到你嘅",
      titleHighlight: "命定公仔",
      desc: "盲盒、毛公仔、Figure 一次過睇晒。滿 $300 免運費，順豐到付。",
      ctaShop: "即刻選購",
      ctaNew: "睇新品",
      statStyles: "款式",
      statRating: "評分",
      statShip: "出貨",
    },
    shop: {
      title: "全部公仔",
      searchPlaceholder: "搜尋名稱或系列…",
      empty: "搵唔到相關公仔，試下其他關鍵字。",
    },
    banner: {
      label: "本週新品",
      title: "Spring Drop 系列",
      desc: "預訂滿額送限定貼紙，3 月底前到貨。",
      cta: "去睇系列",
    },
    about: {
      title: "點解揀公仔屋？",
      items: [
        { title: "正版保證", desc: "全部現貨由授權經銷商進貨，附正版包裝。" },
        { title: "快速寄出", desc: "平日 24 小時內出貨，順豐 / 平郵任揀。" },
        { title: "WhatsApp 跟進", desc: "落單後即時確認，預訂款到貨會通知你。" },
      ],
    },
    footer: {
      copy: "© 2026 公仔屋 Gongjai House · 示範網站",
      pay: "付款：PayMe · FPS · 信用卡（示範）",
    },
    cart: {
      title: "購物車",
      subtotal: "小計",
      shipping: "運費",
      shippingCalc: "計算中",
      total: "總計",
      checkout: "WhatsApp 落單",
      note: "示範站：按鈕會開 WhatsApp 訊息，唔會真正扣款。",
      empty: "購物車係空的，去揀隻公仔啦～",
      freeShipping: "免運費 🎉",
    },
    product: {
      addToCart: "加入購物車",
      left: (n) => `剩 ${n} 件`,
      soldOut: "售罄",
      stock: (n, badge) => `庫存：${n} 件 · ${badge}`,
    },
    categories: {
      all: "全部",
      plush: "毛公仔",
      blindbox: "盲盒",
      figure: "Figure",
      charm: "吊飾",
    },
    badges: {
      inStock: "現貨",
      hot: "熱賣",
      low: "剩少量",
      preorder: "預訂",
      bundle: "套裝",
    },
    toast: {
      maxStock: "已達庫存上限",
      cartEmpty: "購物車係空的",
    },
    a11y: {
      openCart: "打開購物車",
      close: "關閉",
      closeCart: "關閉購物車",
      decrease: "減少",
      increase: "增加",
      langSwitch: "切換語言",
    },
    wa: {
      greeting: "你好，我想喺公仔屋落單：",
      subtotal: "小計",
      shipping: "運費",
      freeShipping: "免運費",
      total: "總計",
      closing: "請幫我確認庫存同付款方式，謝謝！",
    },
  },
  en: {
    meta: { title: "Gongjai House · Plush & Figures", lang: "en" },
    brand: { name: "Gongjai House", tagline: "Plush & Figures" },
    nav: { shop: "Shop All", new: "New In", about: "About", label: "Main menu" },
    hero: {
      tag: "Ships from HK · Authentic stock",
      title: "Find your",
      titleHighlight: "perfect plush",
      desc: "Blind boxes, plushies & figures in one place. Free shipping over $300. SF Express COD.",
      ctaShop: "Shop now",
      ctaNew: "See new drops",
      statStyles: "styles",
      statRating: "rating",
      statShip: "dispatch",
    },
    shop: {
      title: "All products",
      searchPlaceholder: "Search name or series…",
      empty: "No matches — try another keyword.",
    },
    banner: {
      label: "New this week",
      title: "Spring Drop collection",
      desc: "Preorder bonus sticker while stocks last. Arrives by end of March.",
      cta: "Browse collection",
    },
    about: {
      title: "Why Gongjai House?",
      items: [
        { title: "Authentic goods", desc: "Sourced from authorised distributors with official packaging." },
        { title: "Fast dispatch", desc: "Weekday orders ship within 24h. SF Express or local post." },
        { title: "WhatsApp support", desc: "Instant order confirmation; preorder arrivals notified." },
      ],
    },
    footer: {
      copy: "© 2026 Gongjai House · Demo site",
      pay: "PayMe · FPS · Card (demo)",
    },
    cart: {
      title: "Cart",
      subtotal: "Subtotal",
      shipping: "Shipping",
      shippingCalc: "Calculating",
      total: "Total",
      checkout: "Order via WhatsApp",
      note: "Demo: opens WhatsApp with your order — no real charge.",
      empty: "Your cart is empty. Pick a plush!",
      freeShipping: "Free shipping 🎉",
    },
    product: {
      addToCart: "Add to cart",
      left: (n) => `${n} left`,
      soldOut: "Sold out",
      stock: (n, badge) => `Stock: ${n} · ${badge}`,
    },
    categories: {
      all: "All",
      plush: "Plush",
      blindbox: "Blind box",
      figure: "Figure",
      charm: "Keychain",
    },
    badges: {
      inStock: "In stock",
      hot: "Bestseller",
      low: "Low stock",
      preorder: "Preorder",
      bundle: "Bundle",
    },
    toast: {
      maxStock: "Max stock reached",
      cartEmpty: "Cart is empty",
    },
    a11y: {
      openCart: "Open cart",
      close: "Close",
      closeCart: "Close cart",
      decrease: "Decrease",
      increase: "Increase",
      langSwitch: "Switch language",
    },
    wa: {
      greeting: "Hi, I'd like to order from Gongjai House:",
      subtotal: "Subtotal",
      shipping: "Shipping",
      freeShipping: "Free shipping",
      total: "Total",
      closing: "Please confirm stock and payment options. Thanks!",
    },
  },
};

const LANG_KEY = "gongjai-lang";

function getLang() {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved === "en" || saved === "zh") return saved;
  return navigator.language.startsWith("zh") ? "zh" : "en";
}

function setLang(lang) {
  localStorage.setItem(LANG_KEY, lang);
}

function t(path) {
  const keys = path.split(".");
  let val = I18N[getLang()];
  for (const k of keys) {
    val = val?.[k];
  }
  return val ?? path;
}

function tBadge(key) {
  return t(`badges.${key}`);
}

function tCategory(key) {
  return t(`categories.${key}`);
}

function localeForPrice() {
  return getLang() === "zh" ? "zh-HK" : "en-HK";
}
