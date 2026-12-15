// Single source of prices: the menu cards, chalkboard, ticker and order form all read from here.
export const MENU = [
  { cat: "tea", e: "☕", name: "Tea (Regular)", ta: "டீ", price: 10, desc: "Classic strong milk tea, pulled frothy.", tag: "Bestseller" },
  { cat: "tea", e: "🌿", name: "Masala Tea", ta: "மசாலா டீ", price: 12, desc: "Cardamom, clove, cinnamon & ginger." },
  { cat: "tea", e: "🫚", name: "Ginger Tea", ta: "இஞ்சி டீ", price: 12, desc: "Fresh crushed ginger — great for colds." },
  { cat: "tea", e: "💚", name: "Elaichi Tea", ta: "ஏலக்காய் டீ", price: 12, desc: "Fragrant cardamom milk tea." },
  { cat: "tea", e: "🍋", name: "Lemon Tea", ta: "லெமன் டீ", price: 10, desc: "Light black tea with lemon & honey." },
  { cat: "tea", e: "🖤", name: "Black Tea", ta: "கட்டன் சாயா", price: 8, desc: "No milk, just strong decoction." },
  { cat: "tea", e: "🌱", name: "Green Tea", ta: "கிரீன் டீ", price: 15, desc: "Light, healthy, no sugar on request." },
  { cat: "tea", e: "🍯", name: "Honey Ginger Lemon Tea", ta: "", price: 15, desc: "Soothing herbal brew." },
  { cat: "coffee", e: "🥛", name: "Filter Coffee", ta: "பில்டர் காபி", price: 15, desc: "South-Indian decoction with frothy milk.", tag: "Must try" },
  { cat: "coffee", e: "☕", name: "Black Coffee", ta: "கருப்பு காபி", price: 12, desc: "Bold decoction, no milk." },
  { cat: "coffee", e: "🌾", name: "Sukku Malli Coffee", ta: "சுக்கு மல்லி காபி", price: 15, desc: "Dry ginger & coriander herbal drink." },
  { cat: "coffee", e: "🥛", name: "Hot Milk", ta: "பால்", price: 10, desc: "Fresh boiled milk, sugar optional." },
  { cat: "coffee", e: "💪", name: "Boost / Horlicks", ta: "", price: 20, desc: "Malted milk drink." },
  { cat: "coffee", e: "🌰", name: "Badam Milk", ta: "பாதாம் பால்", price: 25, desc: "Almond, saffron & cardamom milk." },
  { cat: "snacks", e: "🥟", name: "Samosa (2 pcs)", ta: "சமோசா", price: 20, desc: "Crispy, spicy potato-onion filling.", tag: "Hot" },
  { cat: "snacks", e: "🌶️", name: "Bajji (plate of 3)", ta: "பஜ்ஜி", price: 20, desc: "Chilli, onion or banana bajji." },
  { cat: "snacks", e: "🟠", name: "Bonda (2 pcs)", ta: "போண்டா", price: 20, desc: "Soft potato bonda with chutney." },
  { cat: "snacks", e: "🍩", name: "Medu Vadai (2 pcs)", ta: "உளுந்து வடை", price: 20, desc: "Crispy outside, fluffy inside." },
  { cat: "snacks", e: "🟤", name: "Masala Vadai (2 pcs)", ta: "மசால் வடை", price: 15, desc: "Chana dal vadai with onion & curry leaves." },
  { cat: "snacks", e: "🧅", name: "Onion Pakoda", ta: "வெங்காய பக்கோடா", price: 20, desc: "100 g crunchy pakoda." },
  { cat: "snacks", e: "🥪", name: "Veg Puff", ta: "வெஜ் பப்ஸ்", price: 20, desc: "Flaky puff with spiced veg." },
  { cat: "snacks", e: "🥚", name: "Egg Puff", ta: "முட்டை பப்ஸ்", price: 25, desc: "Half boiled egg in masala puff." },
  { cat: "bakery", e: "🍞", name: "Bun Butter Jam", ta: "பன் பட்டர் ஜாம்", price: 25, desc: "Soft bun, butter and fruit jam." },
  { cat: "bakery", e: "🍪", name: "Osmania Biscuit (2)", ta: "", price: 10, desc: "Sweet-salty, perfect with chai." },
  { cat: "bakery", e: "🥨", name: "Rusk (2 pcs)", ta: "ரஸ்க்", price: 10, desc: "Crunchy, made for dunking." },
  { cat: "bakery", e: "🍰", name: "Tea Cake Slice", ta: "கேக்", price: 15, desc: "Soft vanilla sponge." },
  { cat: "bakery", e: "🧈", name: "Butter Biscuit (pack)", ta: "", price: 10, desc: "Assorted packet biscuits." },
  { cat: "cool", e: "🍋", name: "Lemon Soda", ta: "லெமன் சோடா", price: 20, desc: "Sweet, salt or mixed." },
  { cat: "cool", e: "🥤", name: "Rose Milk", ta: "ரோஸ் மில்க்", price: 25, desc: "Chilled rose-flavoured milk." },
  { cat: "cool", e: "🧊", name: "Cold Coffee", ta: "", price: 30, desc: "Iced filter coffee shake." },
];

export const CAT_LABEL = {
  tea: "☕ Tea",
  coffee: "🥛 Coffee & Milk",
  snacks: "🥟 Snacks",
  bakery: "🍪 Bakery",
  cool: "🧊 Coolers",
};

export const COMBOS = [
  { e: "🌅", name: "Morning Combo", items: "Tea + Bun Butter", was: 35, price: 30 },
  { e: "🌇", name: "Evening Combo", items: "Masala Tea + Samosa (2 pcs)", was: 32, price: 28 },
  { e: "☕", name: "Coffee Break", items: "Filter Coffee + Masala Vadai (2 pcs)", was: 35, price: 30 },
  { e: "👬", name: "Friends Pack", items: "4 Tea + 4 Biscuits + 1 plate Bajji", was: 100, price: 85 },
  { e: "🏢", name: "Office Flask", items: "1 litre tea (≈10 cups) with paper cups", was: 120, price: 99 },
];

export const TICKER = [
  "☕ Masala Chai ₹12", "🫚 Ginger Tea ₹12", "🥛 Filter Coffee ₹15", "🥟 Samosa ₹20",
  "🍋 Lemon Tea ₹10", "🌶️ Bajji ₹20", "🍪 Osmania Biscuit ₹10", "🔥 Morning Combo ₹30",
];

export const SHOP = {
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  address: ["Main Road, near the Bus Stop", "Your Town – 600 001"],
  openMinutes: 5 * 60,      // 5:00 AM
  closeMinutes: 22 * 60 + 30, // 10:30 PM
};
