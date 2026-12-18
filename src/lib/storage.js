// small localStorage helpers + order storage.
// orders live under one key; the restaurant dashboard just filters by id.

export function load(key, fallback) {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

export function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

const ORDERS_KEY = "lazzat_orders";

export function getOrders() {
  return load(ORDERS_KEY, []);
}

export function addOrders(newOrders) {
  const all = [...newOrders, ...getOrders()];
  save(ORDERS_KEY, all);
  return all;
}

export function updateOrderStatus(id, status) {
  const all = getOrders().map((o) => (o.id === id ? { ...o, status } : o));
  save(ORDERS_KEY, all);
  return all;
}
