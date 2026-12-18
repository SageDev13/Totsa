// order status labels, badge colors and the next step in the flow

export const STATUS = {
  new: { label: "Yangi", bg: "#eef1f5", fg: "#5b6472" },
  preparing: { label: "Tayyorlanmoqda", bg: "#fff2d9", fg: "#b45309" },
  ready: { label: "Tayyor", bg: "#dcf3ff", fg: "#0369a1" },
  done: { label: "Yakunlandi", bg: "#def7e6", fg: "#15803d" },
};

export const NEXT = {
  new: "preparing",
  preparing: "ready",
  ready: "done",
};

export function timeOf(iso) {
  return new Date(iso).toLocaleTimeString("uz-UZ", {
    hour: "2-digit",
    minute: "2-digit",
  });
}
