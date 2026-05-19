const PRODUCTS = [
  {
    id: "p1",
    series: "Cloud Bear",
    categoryKey: "plush",
    price: 168,
    stock: 12,
    badgeKey: "inStock",
    emoji: "🐻",
    color: "#ffd6e8",
    isNew: false,
    zh: { name: "雲朵熊 中型毛公仔", desc: "超柔軟短毛，約 28cm，適合送禮。" },
    en: { name: "Cloud Bear Medium Plush", desc: "Ultra-soft short pile, ~28 cm — great for gifting." },
  },
  {
    id: "p2",
    series: "Space Bunny",
    categoryKey: "blindbox",
    price: 79,
    stock: 45,
    badgeKey: "hot",
    emoji: "🐰",
    color: "#d4e4ff",
    isNew: true,
    zh: { name: "太空兔 盲盒單盒", desc: "全系列 6 款 + 1 隱藏款，拆盒不退換。" },
    en: { name: "Space Bunny Blind Box", desc: "6 designs + 1 secret; sealed boxes are final sale." },
  },
  {
    id: "p3",
    series: "Mecha Cat",
    categoryKey: "figure",
    price: 320,
    stock: 3,
    badgeKey: "low",
    emoji: "🤖",
    color: "#ffe8c8",
    isNew: true,
    zh: { name: "機甲貓 Figure 限定色", desc: "可動關節，附支架同替換手。" },
    en: { name: "Mecha Cat Figure — Limited", desc: "Articulated joints; stand and swap hands included." },
  },
  {
    id: "p4",
    series: "Chill Shark",
    categoryKey: "charm",
    price: 58,
    stock: 28,
    badgeKey: "inStock",
    emoji: "🦈",
    color: "#c8f5e8",
    isNew: false,
    zh: { name: "治癒鯊 吊飾公仔", desc: "約 10cm，可掛書包或鎖匙。" },
    en: { name: "Chill Shark Bag Charm", desc: "~10 cm; clips to bags or keys." },
  },
  {
    id: "p5",
    series: "Forest Hamster",
    categoryKey: "blindbox",
    price: 39,
    stock: 60,
    badgeKey: "inStock",
    emoji: "🐹",
    color: "#e8dcc8",
    isNew: false,
    zh: { name: "森林倉鼠 迷你盲袋", desc: "迷你盲袋隨機一款，適合湊單。" },
    en: { name: "Forest Hamster Mini Blind Bag", desc: "Random mini blind bag — perfect add-on." },
  },
  {
    id: "p6",
    series: "Star Fox",
    categoryKey: "plush",
    price: 298,
    stock: 5,
    badgeKey: "preorder",
    emoji: "🦊",
    color: "#e8d4ff",
    isNew: true,
    zh: { name: "星光狐 大型毛公仔", desc: "約 45cm，預訂 7–14 日到貨。" },
    en: { name: "Star Fox Large Plush", desc: "~45 cm; preorder ships in 7–14 days." },
  },
  {
    id: "p7",
    series: "Retro Duck",
    categoryKey: "figure",
    price: 145,
    stock: 18,
    badgeKey: "inStock",
    emoji: "🦆",
    color: "#fff0b8",
    isNew: false,
    zh: { name: "復古鴨 Figure 經典版", desc: "啞光塗裝，復古包裝盒。" },
    en: { name: "Retro Duck Figure — Classic", desc: "Matte finish with retro-style box." },
  },
  {
    id: "p8",
    series: "Sweet Panda",
    categoryKey: "plush",
    price: 238,
    stock: 8,
    badgeKey: "bundle",
    emoji: "🐼",
    color: "#f0f0f0",
    isNew: false,
    zh: { name: "甜心熊貓 情侶套裝", desc: "黑白兩隻一組，情人節熱門。" },
    en: { name: "Sweet Panda Couple Set", desc: "Black & white pair — popular for Valentine's." },
  },
];

const CATEGORY_KEYS = ["all", "plush", "blindbox", "figure", "charm"];

const FREE_SHIPPING_MIN = 300;
const SHIPPING_FEE = 28;

function productText(p, field) {
  const lang = getLang();
  return p[lang]?.[field] ?? p.zh[field];
}

function productSearchText(p) {
  return `${p.zh.name} ${p.zh.desc} ${p.en.name} ${p.en.desc} ${p.series}`.toLowerCase();
}
