// 35000 -> "35 000 so'm"
export function som(n) {
  return n.toLocaleString("ru-RU").replace(/,/g, " ") + " so'm";
}
