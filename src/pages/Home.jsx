import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { restaurants, popularDishes, getRestaurant } from "../data/restaurants.js";
import { img } from "../lib/img.js";
import Photo from "../components/Photo.jsx";
import HeroCarousel from "../components/HeroCarousel.jsx";
import { useUI } from "../context/UIContext.jsx";
import { som } from "../lib/format.js";

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
};

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Home() {
  const { t } = useUI();
  const actions = [
    { icon: "🛵", title: t("act.delivery"), desc: t("act.delivery.d"), to: "restoranlar" },
    { icon: "🥡", title: t("act.pickup"), desc: t("act.pickup.d"), to: "restoranlar" },
    { icon: "🧾", title: t("act.orders"), desc: t("act.orders.d"), link: "/orders" },
  ];
  return (
    <>
      <HeroCarousel />

      {/* ---------- quick actions ---------- */}
      <section className="wrap actions">
        {actions.map((a, i) =>
          a.link ? (
            <Link key={i} to={a.link} className="action">
              <div className="action__icon">{a.icon}</div>
              <div>
                <div className="action__t">{a.title}</div>
                <div className="action__d">{a.desc}</div>
              </div>
            </Link>
          ) : (
            <button key={i} className="action" onClick={() => scrollTo(a.to)}>
              <div className="action__icon">{a.icon}</div>
              <div>
                <div className="action__t">{a.title}</div>
                <div className="action__d">{a.desc}</div>
              </div>
            </button>
          )
        )}
      </section>

      {/* ---------- restaurants ---------- */}
      <section className="section" id="restoranlar">
        <div className="wrap">
          <motion.h2 className="section__title" {...reveal}>{t("sec.rest")}</motion.h2>
          <motion.p className="section__sub" {...reveal}>{t("sec.rest.sub")}</motion.p>

          <div className="rgrid">
            {restaurants.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -6 }}
              >
                <Link to={`/restaurant/${r.id}`}>
                  <div className="rcard">
                    <div className="rcard__media">
                      <Photo src={img(r.img)} color={r.color} emoji={r.emoji} className="rcard__banner" />
                      <span className="rcard__badge">~{r.deliveryMin} {t("min")}</span>
                    </div>
                    <div className="rcard__body">
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="rcard__name">{r.name}</div>
                        <span className="pill-rating">★ {r.rating}</span>
                      </div>
                      <div className="rcard__cuisine">{r.cuisine}</div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- popular dishes ---------- */}
      <section className="section section--alt">
        <div className="wrap">
          <motion.h2 className="section__title" {...reveal}>{t("sec.pop")}</motion.h2>
          <motion.p className="section__sub" {...reveal}>{t("sec.pop.sub")}</motion.p>

          <div className="dgrid">
            {popularDishes.map((d, i) => {
              const r = getRestaurant(d.restaurantId);
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  whileHover={{ y: -5 }}
                >
                  <Link to={`/restaurant/${d.restaurantId}`}>
                    <div className="dcard">
                      <Photo src={img(d.photo, 500)} color={d.color} emoji={d.emoji} className="dcard__media" />
                      <div className="dcard__body">
                        <div className="dcard__name">{d.name}</div>
                        <div className="dcard__rest">{r?.name}</div>
                        <div className="dcard__price">{som(d.price)}</div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- promo band (background image) ---------- */}
      <section className="band">
        <Photo
          src={img("photo-1555939594-58d7cb561ad1", 1600)}
          color="#7a1f0a"
          emoji="🍔"
          className="band__bg"
        />
        <div className="band__scrim" />
        <div className="wrap band__content">
          <motion.h2
            className="band__title"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {t("band.title")}
          </motion.h2>
          <motion.p
            className="band__sub"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {t("band.sub")}
          </motion.p>
          <motion.button
            className="btn-grad"
            style={{ padding: "12px 26px", fontSize: 16 }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            onClick={() => scrollTo("restoranlar")}
          >
            {t("band.cta")}
          </motion.button>
        </div>
      </section>

      {/* ---------- how it works ---------- */}
      <section className="section">
        <div className="wrap">
          <motion.h2 className="section__title" {...reveal}>{t("sec.how")}</motion.h2>
          <motion.p className="section__sub" {...reveal}>{t("sec.how.sub")}</motion.p>

          <div className="steps">
            {[
              { icon: "🍽️", t: t("how.1.t"), d: t("how.1.d") },
              { icon: "📍", t: t("how.2.t"), d: t("how.2.d") },
              { icon: "🛵", t: t("how.3.t"), d: t("how.3.d") },
            ].map((s, i) => (
              <motion.div
                key={i}
                className="step"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="step__icon">{s.icon}</div>
                <div className="step__t">{s.t}</div>
                <div className="step__d">{s.d}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
