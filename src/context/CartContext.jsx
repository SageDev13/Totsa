import { createContext, useContext, useEffect, useState } from "react";
import { load, save } from "../lib/storage.js";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => load("lazzat_cart", []));

  useEffect(() => {
    save("lazzat_cart", items);
  }, [items]);

  function add(restaurant, item) {
    const key = restaurant.id + ":" + item.id;
    setItems((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          key,
          restaurantId: restaurant.id,
          restaurantName: restaurant.name,
          id: item.id,
          name: item.name,
          price: item.price,
          emoji: item.emoji,
          qty: 1,
        },
      ];
    });
  }

  function setQty(key, qty) {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.key !== key)
        : prev.map((i) => (i.key === key ? { ...i, qty } : i))
    );
  }

  function clear() {
    setItems([]);
  }

  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.qty * i.price, 0);

  // how many of a given item are in the cart (for the menu +/- controls)
  function qtyOf(restaurantId, itemId) {
    const found = items.find((i) => i.key === restaurantId + ":" + itemId);
    return found ? found.qty : 0;
  }

  return (
    <CartContext.Provider
      value={{ items, add, setQty, clear, count, total, qtyOf }}
    >
      {children}
    </CartContext.Provider>
  );
}
