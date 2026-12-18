import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Photo from "./Photo.jsx";
import { img } from "../lib/img.js";
import { useUI } from "../context/UIContext.jsx";

// full-bleed appetizing food photos as the hero background
const slides = [
  { photo: "photo-1513104890138-7c749659a591", color: "#7a1f0a", key: "s1" }, // pizza
  { photo: "photo-1568901346375-23c9450c58cd", color: "#15803d", key: "s2" }, // burger
  { photo: "photo-1555939594-58d7cb561ad1", color: "#7c3aed", key: "s3" },    // grill
];

function scrollToRestaurants() {
  document.getElementById("restoranlar")?.scrollIntoView({ behavior: "smooth" });
}

export default function HeroCarousel() {
  const { t } = useUI();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, [paused]);

  const go = (d) => setI((p) => (p + d + slides.length) % slides.length);
  const s = slides[i];

  return (
    <section className="hero2">
      {/* background food photo with a slow Ken-Burns zoom (video-like motion).
          Swap to a <video src="./hero.mp4"> here if you have a real food clip. */}
      <AnimatePresence>
        <motion.div
          key={i}
          className="hero2__bgfull"
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.14 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.1 }, scale: { duration: 6.5, ease: "linear" } }}
        >
          <Photo src={img(s.photo, 1600)} color={s.color} emoji="" className="hero2__bgimg" />
        </motion.div>
      </AnimatePresence>

      <div className="hero2__scrim" />

      <div className="wrap hero2__content">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
          >
            <span className="hero2__eyebrow">{t(`hero.${s.key}.eyebrow`)}</span>
            <h1 className="hero2__title">
              {t(`hero.${s.key}.title`).split("\n").map((line, k) => (
                <span key={k} style={{ display: "block" }}>{line}</span>
              ))}
            </h1>
            <p className="hero2__sub">{t(`hero.${s.key}.sub`)}</p>
            <button className="btn-grad hero2__cta" onClick={scrollToRestaurants}>
              {t("hero.cta")}
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      <button className="hero2__arrow hero2__arrow--l" onClick={() => go(-1)}>‹</button>
      <button className="hero2__arrow hero2__arrow--r" onClick={() => go(1)}>›</button>

      <div className="hero2__ctrl">
        <span>{i + 1} / {slides.length}</span>
        <button onClick={() => setPaused((p) => !p)}>{paused ? "▶" : "❚❚"}</button>
      </div>
    </section>
  );
}
