import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { popularDishes, getRestaurant } from "../data/restaurants.js";
import { img } from "../lib/img.js";
import Photo from "./Photo.jsx";
import { som } from "../lib/format.js";
import { useUI } from "../context/UIContext.jsx";

export default function FeatureShowcase() {
  const { t } = useUI();
  const [i, setI] = useState(0);
  const items = popularDishes;
  const d = items[i];
  const r = getRestaurant(d.restaurantId);
  const go = (n) => setI((p) => (p + n + items.length) % items.length);

  return (
    <section className="section">
      <div className="wrap showcase">
        <div className="showcase__text">
          <span className="showcase__eyebrow">{t("feat.eyebrow")}</span>
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
            >
              <h2 className="showcase__title">{d.name}</h2>
              <p className="showcase__sub">
                {r?.name} · {som(d.price)}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="showcase__ctrl">
            <button className="sq-arrow" onClick={() => go(-1)}>‹</button>
            <button className="sq-arrow" onClick={() => go(1)}>›</button>
            <Link to={`/restaurant/${d.restaurantId}`} className="btn-grad showcase__cta">
              {t("hero.cta")}
            </Link>
          </div>
        </div>

        <div className="showcase__media">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              className="showcase__circle"
              initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.45 }}
            >
              <Photo src={img(d.photo, 800)} color={d.color} emoji={d.emoji} className="showcase__img" />
            </motion.div>
          </AnimatePresence>
          <div className="showcase__dots">
            {items.map((_, k) => (
              <button
                key={k}
                className={"dot" + (k === i ? " on" : "")}
                onClick={() => setI(k)}
                aria-label={"dish " + (k + 1)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
