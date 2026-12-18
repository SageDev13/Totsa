import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useUI } from "../context/UIContext.jsx";
import { LANGS } from "../i18n.js";
import { restaurants } from "../data/restaurants.js";
import { Cart, User, Globe, Sun, Moon, Clock } from "./icons.jsx";
import Logo, { Wordmark } from "./Logo.jsx";
import LoginModal from "./LoginModal.jsx";

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export default function Navbar() {
  const { count } = useCart();
  const { t, lang, setLang, theme, toggleTheme, user, logout } = useUI();
  const now = useClock();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function onDoc(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setLangOpen(false);
        setUserOpen(false);
      }
    }
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // transparent over the hero on the home page, solid once scrolled / elsewhere
  const over = location.pathname === "/" && !scrolled;

  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const isDay = now.getHours() >= 7 && now.getHours() < 19;

  return (
    <nav className={"nav" + (over ? " nav--over" : "")}>
      <div className="nav__inner" ref={ref}>
        <Link to="/" className="nav__brand">
          <Logo size={32} />
          <Wordmark />
        </Link>

        <div
          className="nav__mega-wrap nav__link--hide"
          onMouseEnter={() => setMega(true)}
          onMouseLeave={() => setMega(false)}
        >
          <NavLink to="/" end className="nav__link">
            {t("nav.restaurants")} <span className="caret">▾</span>
          </NavLink>
          {mega && (
            <div className="mega" onClick={() => setMega(false)}>
              <div className="mega__grid">
                {restaurants.map((r) => (
                  <Link key={r.id} to={`/restaurant/${r.id}`} className="mega__item">
                    <span className="mega__name">{r.name}</span>
                    <span className="mega__cui">{r.cuisine}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
        <NavLink to="/orders" className="nav__link nav__link--hide">
          {t("nav.orders")}
        </NavLink>
        <NavLink to="/dashboard" className="nav__link nav__link--hide">
          {t("nav.dashboard")}
        </NavLink>

        <div className="nav__spacer" />

        <div className="nav__tools">
        {/* clock + day/night */}
        <div className="nav__clock" title={now.toLocaleDateString()}>
          <Clock width={15} height={15} />
          <span>{hh}:{mm}</span>
          <span className="nav__daynight">{isDay ? "☀️" : "🌙"}</span>
        </div>

        {/* language */}
        <div className="nav__drop">
          <button className="icon-btn" onClick={() => { setLangOpen((o) => !o); setUserOpen(false); }}>
            <Globe width={18} height={18} />
            <span className="nav__lang">{LANGS.find((l) => l.code === lang)?.short}</span>
          </button>
          {langOpen && (
            <div className="drop-menu">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  className={"drop-item" + (l.code === lang ? " on" : "")}
                  onClick={() => { setLang(l.code); setLangOpen(false); }}
                >
                  {l.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* theme */}
        <button className="icon-btn" onClick={toggleTheme} aria-label="theme">
          {theme === "dark" ? <Sun width={18} height={18} /> : <Moon width={18} height={18} />}
        </button>

        {/* user / login */}
        {user ? (
          <div className="nav__drop">
            <button className="icon-btn" onClick={() => { setUserOpen((o) => !o); setLangOpen(false); }}>
              <User width={18} height={18} />
              <span className="nav__user">{user.name}</span>
            </button>
            {userOpen && (
              <div className="drop-menu">
                <div className="drop-hello">{t("login.hi")}, {user.name} 👋</div>
                <button className="drop-item" onClick={() => { logout(); setUserOpen(false); }}>
                  {t("nav.logout")}
                </button>
              </div>
            )}
          </div>
        ) : (
          <button className="icon-btn icon-btn--text" onClick={() => setLoginOpen(true)}>
            <User width={18} height={18} />
            <span>{t("nav.login")}</span>
          </button>
        )}
        </div>

        {/* cart */}
        <Link to="/cart" className="cart-btn">
          <Cart width={18} height={18} />
          <span className="nav__cart-label">{t("nav.cart")}</span>
          {count > 0 && <span className="cart-badge">{count}</span>}
        </Link>

        {/* mobile hamburger */}
        <button className="nav__burger" onClick={() => setMobileOpen((o) => !o)} aria-label="menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {mobileOpen ? <><line x1="6" y1="6" x2="18" y2="18" /><line x1="6" y1="18" x2="18" y2="6" /></> : <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>}
          </svg>
        </button>
      </div>

      {/* mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mdrawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <NavLink to="/" end className="mdrawer__link" onClick={() => setMobileOpen(false)}>{t("nav.restaurants")}</NavLink>
            <NavLink to="/orders" className="mdrawer__link" onClick={() => setMobileOpen(false)}>{t("nav.orders")}</NavLink>
            <NavLink to="/dashboard" className="mdrawer__link" onClick={() => setMobileOpen(false)}>{t("nav.dashboard")}</NavLink>

            <div className="mdrawer__div" />

            <div className="mdrawer__row">
              {LANGS.map((l) => (
                <button key={l.code} className={"mdrawer__lang" + (l.code === lang ? " on" : "")} onClick={() => setLang(l.code)}>
                  {l.short}
                </button>
              ))}
              <button className="mdrawer__icon" onClick={toggleTheme} aria-label="theme">
                {theme === "dark" ? <Sun width={18} height={18} /> : <Moon width={18} height={18} />}
              </button>
              <span className="mdrawer__clock"><Clock width={14} height={14} /> {hh}:{mm}</span>
            </div>

            {user ? (
              <button className="mdrawer__link" onClick={() => { logout(); setMobileOpen(false); }}>
                {t("nav.logout")} · {user.name}
              </button>
            ) : (
              <button className="mdrawer__link" onClick={() => { setMobileOpen(false); setLoginOpen(true); }}>
                {t("nav.login")}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </nav>
  );
}
