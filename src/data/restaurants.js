// Demo data. In a real app this would come from a backend.
// Prices in so'm. `img` holds an Unsplash photo id (with gradient fallback).

export const restaurants = [
  {
    id: "milliy", name: "Milliy Taomlar", cuisine: "O'zbek milliy", emoji: "🍚",
    color: "#c2410c", img: "photo-1596797038530-2c107229654b", rating: 4.8, deliveryMin: 30,
    menu: [
      { id: "osh", name: "Osh (palov)", price: 35000, emoji: "🍚", cat: "Asosiy", desc: "Go'shtli an'anaviy palov" },
      { id: "manti", name: "Manti", price: 30000, emoji: "🥟", cat: "Asosiy", desc: "Bug'da, 5 dona" },
      { id: "lagmon", name: "Lag'mon", price: 32000, emoji: "🍜", cat: "Asosiy", desc: "Qo'lda tortilgan ugra" },
      { id: "somsa", name: "Tandir somsa", price: 9000, emoji: "🥐", cat: "Yengil", desc: "Go'shtli, tandirda" },
      { id: "shurva", name: "Sho'rva", price: 26000, emoji: "🍲", cat: "Asosiy", desc: "Qo'y go'shti bilan" },
      { id: "choy", name: "Ko'k choy", price: 6000, emoji: "🍵", cat: "Ichimlik", desc: "Choynak" },
    ],
  },
  {
    id: "burger", name: "Burger House", cuisine: "Fast food", emoji: "🍔",
    color: "#b45309", img: "photo-1568901346375-23c9450c58cd", rating: 4.6, deliveryMin: 25,
    menu: [
      { id: "classic", name: "Classic Burger", price: 32000, emoji: "🍔", cat: "Burger", desc: "Mol kotleti, pishloq" },
      { id: "double", name: "Double Cheese", price: 45000, emoji: "🍔", cat: "Burger", desc: "Ikki kotlet" },
      { id: "chickenb", name: "Chicken Burger", price: 30000, emoji: "🍗", cat: "Burger", desc: "Tovuq filesi" },
      { id: "fries", name: "Fri kartoshka", price: 15000, emoji: "🍟", cat: "Garnir", desc: "Katta porsiya" },
      { id: "cola", name: "Cola", price: 10000, emoji: "🥤", cat: "Ichimlik", desc: "0.5 l" },
    ],
  },
  {
    id: "pizza", name: "Pizza Roma", cuisine: "Italyan", emoji: "🍕",
    color: "#15803d", img: "photo-1513104890138-7c749659a591", rating: 4.7, deliveryMin: 35,
    menu: [
      { id: "margarita", name: "Margarita", price: 48000, emoji: "🍕", cat: "Pitsa", desc: "Pishloq, pomidor sousi" },
      { id: "pepperoni", name: "Pepperoni", price: 58000, emoji: "🍕", cat: "Pitsa", desc: "Achchiq kolbasa" },
      { id: "fourcheese", name: "4 pishloq", price: 62000, emoji: "🍕", cat: "Pitsa", desc: "To'rt xil pishloq" },
      { id: "garlic", name: "Sarimsoqli non", price: 18000, emoji: "🥖", cat: "Yengil", desc: "Yangi pishgan" },
      { id: "juice", name: "Apelsin sharbati", price: 14000, emoji: "🧃", cat: "Ichimlik", desc: "Tabiiy" },
    ],
  },
  {
    id: "sushi", name: "Sakura Sushi", cuisine: "Yapon", emoji: "🍣",
    color: "#be123c", img: "photo-1579871494447-9811cf80d66c", rating: 4.5, deliveryMin: 40,
    menu: [
      { id: "philadelphia", name: "Philadelphia", price: 55000, emoji: "🍣", cat: "Rol", desc: "Losos, 8 dona" },
      { id: "california", name: "California", price: 48000, emoji: "🍣", cat: "Rol", desc: "Krab, avokado" },
      { id: "nigiri", name: "Losos nigiri", price: 22000, emoji: "🍥", cat: "Nigiri", desc: "2 dona" },
      { id: "miso", name: "Miso sho'rva", price: 20000, emoji: "🍲", cat: "Sho'rva", desc: "An'anaviy" },
    ],
  },
  {
    id: "cafe", name: "Shirin Cafe", cuisine: "Qahvaxona", emoji: "☕",
    color: "#7c3aed", img: "photo-1495474472287-4d71bcdd2085", rating: 4.9, deliveryMin: 20,
    menu: [
      { id: "cappuccino", name: "Cappuccino", price: 22000, emoji: "☕", cat: "Qahva", desc: "Issiq" },
      { id: "latte", name: "Latte", price: 24000, emoji: "🥛", cat: "Qahva", desc: "Issiq yoki muzli" },
      { id: "cheesecake", name: "Cheesecake", price: 30000, emoji: "🍰", cat: "Shirinlik", desc: "Nyu-York uslubi" },
      { id: "croissant", name: "Kruassan", price: 16000, emoji: "🥐", cat: "Shirinlik", desc: "Sariyog'li" },
      { id: "tiramisu", name: "Tiramisu", price: 34000, emoji: "🍮", cat: "Shirinlik", desc: "Klassik" },
    ],
  },
  {
    id: "lavash", name: "Döner Lavash", cuisine: "Lavash & Döner", emoji: "🌯",
    color: "#9a3412", img: "photo-1633321088355-d0f81134ca3b", rating: 4.4, deliveryMin: 25,
    menu: [
      { id: "lavash", name: "Tovuqli lavash", price: 28000, emoji: "🌯", cat: "Lavash", desc: "Katta, souslar bilan" },
      { id: "doner", name: "Döner", price: 26000, emoji: "🥙", cat: "Lavash", desc: "Mol go'shti" },
      { id: "hotdog", name: "Hot-dog", price: 18000, emoji: "🌭", cat: "Yengil", desc: "Pishloqli" },
      { id: "fries2", name: "Fri", price: 14000, emoji: "🍟", cat: "Garnir", desc: "Souslar bilan" },
    ],
  },
  {
    id: "choyxona", name: "Registon Choyxona", cuisine: "Choyxona", emoji: "🫖",
    color: "#047857", img: "photo-1564890369478-c89ca6d9cde9", rating: 4.7, deliveryMin: 35,
    menu: [
      { id: "kabob", name: "Kabob", price: 30000, emoji: "🍢", cat: "Asosiy", desc: "Mol go'shti, 2 six" },
      { id: "norin", name: "Norin", price: 34000, emoji: "🍜", cat: "Asosiy", desc: "An'anaviy" },
      { id: "dimlama", name: "Dimlama", price: 38000, emoji: "🥘", cat: "Asosiy", desc: "Sabzavotli" },
      { id: "patir", name: "Patir non", price: 7000, emoji: "🫓", cat: "Non", desc: "Tandir" },
      { id: "choy2", name: "Qora choy", price: 6000, emoji: "🍵", cat: "Ichimlik", desc: "Choynak" },
    ],
  },
  {
    id: "qandolat", name: "Qandolat Nonvoyxona", cuisine: "Shirinliklar", emoji: "🧁",
    color: "#db2777", img: "photo-1486427944299-d1955d23e34d", rating: 4.8, deliveryMin: 30,
    menu: [
      { id: "tort", name: "Shokoladli tort", price: 45000, emoji: "🍰", cat: "Tort", desc: "Bo'lak" },
      { id: "cupcake", name: "Kapkeyk", price: 15000, emoji: "🧁", cat: "Shirinlik", desc: "Kremli" },
      { id: "donut", name: "Donut", price: 12000, emoji: "🍩", cat: "Shirinlik", desc: "Glazurli" },
      { id: "macaron", name: "Makaron", price: 10000, emoji: "🍬", cat: "Shirinlik", desc: "Fransuzcha" },
    ],
  },
  {
    id: "chicken", name: "Crispy Chicken", cuisine: "Fried chicken", emoji: "🍗",
    color: "#ea580c", img: "photo-1562967914-608f82629710", rating: 4.5, deliveryMin: 30,
    menu: [
      { id: "wings", name: "Qanotchalar", price: 32000, emoji: "🍗", cat: "Tovuq", desc: "6 dona, achchiq" },
      { id: "strips", name: "Striplar", price: 30000, emoji: "🍗", cat: "Tovuq", desc: "5 dona" },
      { id: "nuggets", name: "Nuggets", price: 24000, emoji: "🍗", cat: "Tovuq", desc: "9 dona" },
      { id: "fries3", name: "Fri", price: 14000, emoji: "🍟", cat: "Garnir", desc: "Katta" },
    ],
  },
  {
    id: "shashlik", name: "Mangal Shashlik", cuisine: "Mangal", emoji: "🍢",
    color: "#7f1d1d", img: "photo-1555939594-58d7cb561ad1", rating: 4.9, deliveryMin: 40,
    menu: [
      { id: "mol", name: "Mol shashlik", price: 30000, emoji: "🍢", cat: "Shashlik", desc: "2 six" },
      { id: "qoy", name: "Qo'y shashlik", price: 34000, emoji: "🍢", cat: "Shashlik", desc: "2 six" },
      { id: "jaz", name: "Jigar", price: 28000, emoji: "🍢", cat: "Shashlik", desc: "2 six" },
      { id: "tovuqsh", name: "Tovuq shashlik", price: 26000, emoji: "🍗", cat: "Shashlik", desc: "2 six" },
      { id: "achichuk", name: "Achichuk salat", price: 12000, emoji: "🥗", cat: "Salat", desc: "Pomidor, piyoz" },
    ],
  },
  {
    id: "salad", name: "Fresh Salad Bar", cuisine: "Vegetarian", emoji: "🥗",
    color: "#16a34a", img: "photo-1512621776951-a57141f2eefd", rating: 4.6, deliveryMin: 25,
    menu: [
      { id: "caesar", name: "Sezar salat", price: 32000, emoji: "🥗", cat: "Salat", desc: "Tovuq bilan" },
      { id: "greek", name: "Grek salat", price: 28000, emoji: "🥗", cat: "Salat", desc: "Feta pishloq" },
      { id: "bowl", name: "Veggie bowl", price: 34000, emoji: "🥙", cat: "Asosiy", desc: "Kinoa, avokado" },
      { id: "smoothie", name: "Smuzi", price: 20000, emoji: "🥤", cat: "Ichimlik", desc: "Mevali" },
    ],
  },
  {
    id: "korean", name: "Seoul Kitchen", cuisine: "Koreys", emoji: "🍜",
    color: "#4f46e5", img: "photo-1498654896293-37aacf113fd9", rating: 4.7, deliveryMin: 40,
    menu: [
      { id: "bibimbap", name: "Bibimbap", price: 38000, emoji: "🍚", cat: "Asosiy", desc: "Sabzavot va go'sht" },
      { id: "ramyeon", name: "Ramyeon", price: 30000, emoji: "🍜", cat: "Asosiy", desc: "Achchiq sho'rva" },
      { id: "kimbap", name: "Kimbap", price: 26000, emoji: "🍙", cat: "Rol", desc: "8 dona" },
      { id: "tteok", name: "Tteokbokki", price: 28000, emoji: "🌶️", cat: "Yengil", desc: "Achchiq guruchli" },
    ],
  },
  {
    id: "seafood", name: "Ocean Seafood", cuisine: "Dengiz taomlari", emoji: "🦐",
    color: "#0e7490", img: "photo-1559737558-2f5a35f4523b", rating: 4.6, deliveryMin: 45,
    menu: [
      { id: "shrimp", name: "Qovurilgan krevetka", price: 58000, emoji: "🦐", cat: "Asosiy", desc: "Sarimsoqli" },
      { id: "salmon", name: "Losos steyk", price: 72000, emoji: "🐟", cat: "Asosiy", desc: "Grilda" },
      { id: "calamari", name: "Kalmar halqa", price: 42000, emoji: "🦑", cat: "Yengil", desc: "Souslar bilan" },
      { id: "soup", name: "Dengiz sho'rva", price: 36000, emoji: "🍲", cat: "Sho'rva", desc: "Aralash" },
    ],
  },
  {
    id: "breakfast", name: "Nonushta Uy", cuisine: "Nonushta", emoji: "🍳",
    color: "#ca8a04", img: "photo-1533089860892-a7c6f0a88666", rating: 4.8, deliveryMin: 20,
    menu: [
      { id: "omelet", name: "Omlet", price: 22000, emoji: "🍳", cat: "Nonushta", desc: "Pishloq va pomidor" },
      { id: "pancake", name: "Pancake", price: 26000, emoji: "🥞", cat: "Nonushta", desc: "Asal yoki shokolad" },
      { id: "toast", name: "Avokado tost", price: 28000, emoji: "🥑", cat: "Nonushta", desc: "Tuxum bilan" },
      { id: "coffee2", name: "Americano", price: 18000, emoji: "☕", cat: "Ichimlik", desc: "Issiq" },
    ],
  },
  {
    id: "icecream", name: "Muzqaymoq", cuisine: "Muzqaymoq", emoji: "🍦",
    color: "#0891b2", img: "photo-1501443762994-82bd5dace89a", rating: 4.9, deliveryMin: 20,
    menu: [
      { id: "cone", name: "Vafli stakan", price: 12000, emoji: "🍦", cat: "Muzqaymoq", desc: "2 shar" },
      { id: "sundae", name: "Sandey", price: 22000, emoji: "🍨", cat: "Muzqaymoq", desc: "Sous va meva" },
      { id: "milkshake", name: "Milkshake", price: 24000, emoji: "🥤", cat: "Ichimlik", desc: "Shokolad / qulupnay" },
      { id: "gelato", name: "Gelato", price: 26000, emoji: "🍧", cat: "Muzqaymoq", desc: "Italyancha" },
    ],
  },
];

export function getRestaurant(id) {
  return restaurants.find((r) => r.id === id);
}

export const categories = [
  { label: "Milliy", emoji: "🍚", id: "milliy" },
  { label: "Burger", emoji: "🍔", id: "burger" },
  { label: "Pitsa", emoji: "🍕", id: "pizza" },
  { label: "Sushi", emoji: "🍣", id: "sushi" },
  { label: "Shashlik", emoji: "🍢", id: "shashlik" },
  { label: "Qahva", emoji: "☕", id: "cafe" },
];

export const popularDishes = [
  { name: "Osh (palov)", restaurantId: "milliy", price: 35000, emoji: "🍚", color: "#c2410c", photo: "photo-1596797038530-2c107229654b" },
  { name: "Double Cheese", restaurantId: "burger", price: 45000, emoji: "🍔", color: "#b45309", photo: "photo-1571091718767-18b5b1457add" },
  { name: "Pepperoni", restaurantId: "pizza", price: 58000, emoji: "🍕", color: "#15803d", photo: "photo-1628840042765-356cda07504e" },
  { name: "Philadelphia", restaurantId: "sushi", price: 55000, emoji: "🍣", color: "#be123c", photo: "photo-1583623025817-d180a2221d0a" },
  { name: "Mol shashlik", restaurantId: "shashlik", price: 30000, emoji: "🍢", color: "#7f1d1d", photo: "photo-1555939594-58d7cb561ad1" },
  { name: "Qanotchalar", restaurantId: "chicken", price: 32000, emoji: "🍗", color: "#ea580c", photo: "photo-1562967914-608f82629710" },
  { name: "Bibimbap", restaurantId: "korean", price: 38000, emoji: "🍚", color: "#4f46e5", photo: "photo-1498654896293-37aacf113fd9" },
  { name: "Cheesecake", restaurantId: "cafe", price: 30000, emoji: "🍰", color: "#7c3aed", photo: "photo-1533134242443-d4fd215305ad" },
];
