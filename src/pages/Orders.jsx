import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { getOrders } from "../lib/storage.js";
import { STATUS, timeOf } from "../lib/status.js";
import { som } from "../lib/format.js";
import { useUI } from "../context/UIContext.jsx";

export default function Orders() {
  const [orders] = useState(() => getOrders());
  const { t } = useUI();
  const location = useLocation();
  const justOrdered = location.state?.justOrdered;

  if (orders.length === 0) {
    return (
      <div className="empty">
        <p>{t("orders.empty")}</p>
        <Link to="/" className="btn-grad">
          {t("cart.browse")}
        </Link>
      </div>
    );
  }

  return (
    <div className="wrap section">
      <h1 style={{ fontWeight: 800, marginBottom: 16 }}>{t("orders.title")}</h1>

      {justOrdered && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: "#def7e6",
            color: "#15803d",
            padding: "12px 16px",
            borderRadius: 14,
            marginBottom: 18,
            fontWeight: 600,
          }}
        >
          ✓ {t("orders.ok")}
        </motion.div>
      )}

      <div className="rgrid">
        {orders.map((o, i) => {
          const st = STATUS[o.status] || STATUS.new;
          return (
            <motion.div
              key={o.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="panel"
              style={{ padding: 18 }}
            >
              <div className="d-flex justify-content-between align-items-start mb-2">
                <div>
                  <div style={{ fontWeight: 700 }}>{o.restaurantName}</div>
                  <div className="mcard__desc">
                    {o.id} · {timeOf(o.createdAt)}
                  </div>
                </div>
                <span className="badge-soft" style={{ background: st.bg, color: st.fg }}>
                  {t("st." + o.status)}
                </span>
              </div>

              <ul className="list-unstyled" style={{ fontSize: 14, marginBottom: 10 }}>
                {o.items.map((it, k) => (
                  <li key={k} className="d-flex justify-content-between">
                    <span>
                      {it.emoji} {it.name} × {it.qty}
                    </span>
                    <span>{som(it.qty * it.price)}</span>
                  </li>
                ))}
              </ul>

              <div className="mcard__desc">
                {o.customer.type === "delivery"
                  ? `🛵 ${o.customer.address}`
                  : `🍽️ Stol ${o.customer.table}`}
              </div>
              <div className="d-flex justify-content-between" style={{ fontWeight: 800, marginTop: 8 }}>
                <span>Jami</span>
                <span>{som(o.total)}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
