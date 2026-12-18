// Maps a dish (by its emoji) to an Unsplash food photo id, so menu items show
// real food instead of an emoji. Unknown emojis fall back to the emoji itself.
import { img } from "./img.js";

const byEmoji = {
  "🍚": "photo-1596797038530-2c107229654b",
  "🥟": "photo-1534422298391-e4f8c172dddb",
  "🍜": "photo-1569718212165-3a8278d5f624",
  "🥐": "photo-1555507036-ab1f4038808a",
  "🍲": "photo-1547592180-85f173990554",
  "🍵": "photo-1564890369478-c89ca6d9cde9",
  "🍔": "photo-1568901346375-23c9450c58cd",
  "🍗": "photo-1562967914-608f82629710",
  "🍟": "photo-1573080496219-bb080dd4f877",
  "🥤": "photo-1554866585-cd94860890b7",
  "🍕": "photo-1513104890138-7c749659a591",
  "🥖": "photo-1573140247632-f8fd74997d5c",
  "🧃": "photo-1600271886742-f049cd451bba",
  "🍣": "photo-1579871494447-9811cf80d66c",
  "🍥": "photo-1583623025817-d180a2221d0a",
  "🌯": "photo-1633321088355-d0f81134ca3b",
  "🥙": "photo-1561651823-34feb02250e4",
  "🌭": "photo-1612392062422-ef19b42f74df",
  "🥘": "photo-1604908176997-125f25cc6f3d",
  "🫓": "photo-1509440159596-0249088772ff",
  "🍰": "photo-1533134242443-d4fd215305ad",
  "🧁": "photo-1486427944299-d1955d23e34d",
  "🍩": "photo-1551024601-bec78aea704b",
  "🍬": "photo-1569864358642-9d1684040f43",
  "🍢": "photo-1555939594-58d7cb561ad1",
  "🥗": "photo-1512621776951-a57141f2eefd",
  "🍙": "photo-1498654896293-37aacf113fd9",
  "🌶️": "photo-1635363638580-c2809d049eee",
  "🦐": "photo-1559737558-2f5a35f4523b",
  "🐟": "photo-1580476262798-bddd9f4b7369",
  "🦑": "photo-1599084993091-1cb5c0721cc6",
  "🍳": "photo-1533089860892-a7c6f0a88666",
  "🥞": "photo-1528207776546-365bb710ee93",
  "🥑": "photo-1541519227354-08fa5d50c44d",
  "☕": "photo-1495474472287-4d71bcdd2085",
  "🥛": "photo-1461023058943-07fcbe16d735",
  "🍦": "photo-1501443762994-82bd5dace89a",
  "🍨": "photo-1563805042-7684c019e1cb",
  "🍧": "photo-1488900128323-21503983a07e",
  "🍮": "photo-1571877227200-a0d98ea607e9",
};

export function dishPhoto(item, w = 500) {
  const id = byEmoji[item.emoji];
  return id ? img(id, w) : null;
}
