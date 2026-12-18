import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useUI } from "../context/UIContext.jsx";
import { addOrders } from "../lib/storage.js";
import { som } from "../lib/format.js";

const DELIVERY_FEE = 15000;

export default function Cart() {
  const { items, setQty, clear, total } = useCart();
  const { t, user } = useUI();
  const navigate = useNavigate();

  const [type, setType] = useState("delivery");
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState("");
  const [table, setTable] = useState("");
  const [error, setError] = useState("");

  if (items.length === 0) {
    return (
      <div className="empty">
        <div style={{ fontSize: 48, marginBottom: 8 }}>🛒</div>
        <p>{t("cart.empty")}</p>
        <Link to="/" className="btn-grad">
          {t("cart.browse")}
        </Link>
      </div>
    );
  }

  const byRest = {};
  for (const it of items) {
    if (!byRest[it.restaurantId]) {
      byRest[it.restaurantId] = { name: it.restaurantName, items: [] };
    }
    byRest[it.restaurantId].items.push(it);
  }

  const deliveryTotal = type === "delivery" ? DELIVERY_FEE * Object.keys(byRest).length : 0;
  const grandTotal = total + deliveryTotal;

  function placeOrder(e) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError(t("cart.err.name"));
      return;
    }
    if (type === "delivery" && !address.trim()) {
      setError(t("cart.err.addr"));
      return;
    }
    if (type === "dinein" && !table.trim()) {
      setError(t("cart.err.table"));
      return;
    }

    const now = Date.now();
    const orders = Object.keys(byRest).map((rid, idx) => {
      const g = byRest[rid];
      const subtotal = g.items.reduce((s, i) => s + i.qty * i.price, 0);
      const fee = type === "delivery" ? DELIVERY_FEE : 0;
      return {
        id: "#" + ((now % 100000) + idx),
        restaurantId: rid,
        restaurantName: g.name,
        items: g.items.map((i) => ({
          name: i.name,
          emoji: i.emoji,
          qty: i.qty,
          price: i.price,
        })),
        subtotal,
        deliveryFee: fee,
        total: subtotal + fee,
        customer: {
          name: name.trim(),
          phone: phone.trim(),
          type,
          address: address.trim(),
          table: table.trim(),
        },
        status: "new",
        createdAt: new Date().toISOString(),
      };
    });

    addOrders(orders);
    clear();
    navigate("/orders", { state: { justOrdered: true } });
  }

  return (
    <div className="wrap section">
      <h1 style={{ fontWeight: 800, marginBottom: 20 }}>{t("cart.title")}</h1>

      <div className="row g-4">
        <div className="col-lg-7">
          {Object.keys(byRest).map((rid) => (
            <div className="panel mb-3" key={rid} style={{ overflow: "hidden" }}>
              <div style={{ padding: "14px 18px", fontWeight: 700, borderBottom: "1px solid var(--line)" }}>
                {byRest[rid].name}
              </div>
              {byRest[rid].items.map((it) => (
                <div
                  key={it.key}
                  className="d-flex align-items-center gap-3"
                  style={{ padding: "12px 18px", borderBottom: "1px solid var(--line)" }}
                >
                  <span style={{ fontSize: 28 }}>{it.emoji}</span>
                  <div className="flex-grow-1">
                    <div style={{ fontWeight: 600 }}>{it.name}</div>
                    <div className="mcard__desc">{som(it.price)}</div>
                  </div>
                  <button className="qtybtn" onClick={() => setQty(it.key, it.qty - 1)}>
                    −
                  </button>
                  <span style={{ fontWeight: 700 }}>{it.qty}</span>
                  <button className="qtybtn" onClick={() => setQty(it.key, it.qty + 1)}>
                    +
                  </button>
                  <div style={{ fontWeight: 700, minWidth: 110, textAlign: "right" }}>
                    {som(it.qty * it.price)}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="col-lg-5">
          <form className="panel" onSubmit={placeOrder} style={{ padding: 20 }}>
            <h2 style={{ fontWeight: 700, fontSize: 18, marginBottom: 14 }}>
              {t("cart.info")}
            </h2>

            <div className="seg">
              <button
                type="button"
                className={type === "delivery" ? "on" : ""}
                onClick={() => setType("delivery")}
              >
                {t("cart.delivery")}
              </button>
              <button
                type="button"
                className={type === "dinein" ? "on" : ""}
                onClick={() => setType("dinein")}
              >
                {t("cart.dinein")}
              </button>
            </div>

            <input
              className="field-in"
              placeholder={t("cart.name")}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="field-in"
              placeholder={t("cart.phone")}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            {type === "delivery" ? (
              <input
                className="field-in"
                placeholder={t("cart.address")}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            ) : (
              <input
                className="field-in"
                placeholder={t("cart.table")}
                value={table}
                onChange={(e) => setTable(e.target.value)}
              />
            )}

            {error && <div style={{ color: "var(--brand2)", fontSize: 14, marginBottom: 8 }}>{error}</div>}

            <hr />
            <div className="d-flex justify-content-between" style={{ fontSize: 14 }}>
              <span>{t("cart.foods")}</span>
              <span>{som(total)}</span>
            </div>
            <div className="d-flex justify-content-between mb-2" style={{ fontSize: 14 }}>
              <span>{t("cart.deliveryFee")}</span>
              <span>{som(deliveryTotal)}</span>
            </div>
            <div className="d-flex justify-content-between mb-3" style={{ fontWeight: 800, fontSize: 18 }}>
              <span>{t("cart.total")}</span>
              <span>{som(grandTotal)}</span>
            </div>

            <button type="submit" className="btn-grad w-100" style={{ padding: 12 }}>
              {t("cart.place")}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
