import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getRestaurant } from "../data/restaurants.js";
import { useCart } from "../context/CartContext.jsx";
import { useUI } from "../context/UIContext.jsx";
import { som } from "../lib/format.js";
import { img } from "../lib/img.js";
import { dishPhoto } from "../lib/dishPhoto.js";
import Photo from "../components/Photo.jsx";
import DishModal from "../components/DishModal.jsx";

export default function Restaurant() {
  const { id } = useParams();
  const restaurant = getRestaurant(id);
  const { add, setQty, qtyOf } = useCart();
  const { t } = useUI();
  const [selected, setSelected] = useState(null);

  if (!restaurant) {
    return (
      <div className="empty">
        <p>Oshxona topilmadi.</p>
        <Link to="/" className="btn-grad">{t("back")}</Link>
      </div>
    );
  }

  const groups = {};
  for (const item of restaurant.menu) {
    (groups[item.cat] = groups[item.cat] || []).push(item);
  }

  return (
    <div>
      <div className="rhead">
        <Photo src={img(restaurant.img, 1400)} color={restaurant.color} emoji={restaurant.emoji} className="rhead__bg" />
        <div className="rhead__shade" />
        <div className="wrap rhead__content">
          <Link to="/" className="rhead__back">← {t("back")}</Link>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <h1 style={{ margin: "0 0 4px", fontWeight: 800, fontSize: 36 }}>{restaurant.name}</h1>
            <p style={{ margin: 0, color: "rgba(255,255,255,.85)" }}>
              {restaurant.cuisine} · ★ {restaurant.rating} · ~{restaurant.deliveryMin} {t("min")}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="wrap section" style={{ paddingTop: 36 }}>
        {Object.keys(groups).map((cat) => (
          <section key={cat} style={{ marginBottom: 34 }}>
            <h2 style={{ fontWeight: 800, fontSize: 22, marginBottom: 18 }}>{cat}</h2>
            <div className="dgrid">
              {groups[cat].map((item) => {
                const qty = qtyOf(restaurant.id, item.id);
                return (
                  <motion.div
                    key={item.id}
                    className="dishcard"
                    whileHover={{ y: -5 }}
                    onClick={() => setSelected(item)}
                  >
                    <Photo src={dishPhoto(item, 500)} color={restaurant.color} emoji={item.emoji} className="dishcard__media" />
                    <div className="dishcard__body">
                      <div className="dishcard__name">{item.name}</div>
                      <div className="dishcard__desc">{item.desc}</div>
                      <div className="dishcard__row">
                        <span className="dishcard__price">{som(item.price)}</span>
                        {qty === 0 ? (
                          <button
                            className="btn-grad btn-sm-grad"
                            onClick={(e) => { e.stopPropagation(); add(restaurant, item); }}
                          >
                            {t("add")}
                          </button>
                        ) : (
                          <div className="d-flex align-items-center gap-2" onClick={(e) => e.stopPropagation()}>
                            <button className="qtybtn" onClick={() => setQty(restaurant.id + ":" + item.id, qty - 1)}>−</button>
                            <span style={{ fontWeight: 700, minWidth: 16, textAlign: "center" }}>{qty}</span>
                            <button className="qtybtn" onClick={() => add(restaurant, item)}>+</button>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <DishModal item={selected} restaurant={restaurant} onClose={() => setSelected(null)} />
    </div>
  );
}
