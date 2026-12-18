import { useState } from "react";
import { motion } from "framer-motion";
import { restaurants } from "../data/restaurants.js";
import { getOrders, updateOrderStatus } from "../lib/storage.js";
import { STATUS, NEXT, timeOf } from "../lib/status.js";
import { som } from "../lib/format.js";
import { useUI } from "../context/UIContext.jsx";

export default function Dashboard() {
  const { t } = useUI();
  const [restId, setRestId] = useState(restaurants[0].id);
  const [orders, setOrders] = useState(() => getOrders());

  const list = orders
    .filter((o) => o.restaurantId === restId)
    .sort((a, b) => (a.status === "done") - (b.status === "done"));

  function advance(id, status) {
    setOrders(updateOrderStatus(id, status));
  }

  return (
    <div className="wrap section">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
        <h1 style={{ fontWeight: 800, margin: 0 }}>{t("dash.title")}</h1>
        <div className="d-flex gap-2">
          <select
            className="field-in"
            style={{ marginBottom: 0, width: "auto" }}
            value={restId}
            onChange={(e) => setRestId(e.target.value)}
          >
            {restaurants.map((r) => (
              <option key={r.id} value={r.id}>
                {r.emoji} {r.name}
              </option>
            ))}
          </select>
          <button className="btn-ghost" onClick={() => setOrders(getOrders())}>
            {t("dash.refresh")}
          </button>
        </div>
      </div>

      <p className="section__sub">{t("dash.sub")}</p>

      {list.length === 0 ? (
        <div className="empty">{t("dash.none")}</div>
      ) : (
        <div className="rgrid">
          {list.map((o, i) => {
            const st = STATUS[o.status] || STATUS.new;
            const next = NEXT[o.status];
            return (
              <motion.div
                key={o.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                className="panel"
                style={{ padding: 18 }}
              >
                <div className="d-flex justify-content-between mb-2">
                  <span style={{ fontWeight: 800 }}>{o.id}</span>
                  <span className="badge-soft" style={{ background: st.bg, color: st.fg }}>
                    {t("st." + o.status)}
                  </span>
                </div>

                <ul className="list-unstyled" style={{ fontSize: 14, marginBottom: 8 }}>
                  {o.items.map((it, k) => (
                    <li key={k}>
                      {it.emoji} {it.name} × {it.qty}
                    </li>
                  ))}
                </ul>

                <div className="mcard__desc">
                  {o.customer.name} · {o.customer.phone}
                </div>
                <div className="mcard__desc" style={{ marginBottom: 10 }}>
                  {o.customer.type === "delivery"
                    ? `🛵 ${o.customer.address}`
                    : `🍽️ Stol ${o.customer.table}`}{" "}
                  · {timeOf(o.createdAt)}
                </div>

                <div className="d-flex justify-content-between align-items-center">
                  <span style={{ fontWeight: 800 }}>{som(o.total)}</span>
                  {next && (
                    <button className="btn-grad" onClick={() => advance(o.id, next)}>
                      {t("st." + next)}
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
