import { Link } from "react-router-dom";
import { useUI } from "../context/UIContext.jsx";
import { LANGS } from "../i18n.js";
import { Instagram, Send, Phone } from "./icons.jsx";
import Logo, { Wordmark } from "./Logo.jsx";

export default function Footer() {
  const { t, lang, setLang } = useUI();

  return (
    <footer className="footer">
      <div className="footer__grid">
        <div>
          <div className="footer__brand"><Logo size={30} /> <Wordmark /></div>
          <p className="footer__tag">{t("foot.tagline")}</p>
          <div className="footer__social">
            <a href="#" className="soc" aria-label="Instagram"><Instagram width={18} height={18} /></a>
            <a href="#" className="soc" aria-label="Telegram"><Send width={18} height={18} /></a>
            <a href="#" className="soc" aria-label="Phone"><Phone width={18} height={18} /></a>
          </div>
        </div>

        <div>
          <div className="footer__head">{t("foot.links")}</div>
          <Link to="/" className="footer__link">{t("nav.restaurants")}</Link>
          <Link to="/orders" className="footer__link">{t("nav.orders")}</Link>
          <Link to="/dashboard" className="footer__link">{t("nav.dashboard")}</Link>
          <Link to="/cart" className="footer__link">{t("nav.cart")}</Link>
        </div>

        <div>
          <div className="footer__head">{t("foot.contact")}</div>
          <div className="footer__link">+998 90 123 45 67</div>
          <div className="footer__link">hello@lazzat.uz</div>
          <div className="footer__link">Toshkent, O'zbekiston</div>
        </div>

        <div>
          <div className="footer__head">{t("foot.lang")}</div>
          <div className="footer__langs">
            {LANGS.map((l) => (
              <button
                key={l.code}
                className={"footer__lang" + (l.code === lang ? " on" : "")}
                onClick={() => setLang(l.code)}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        © {new Date().getFullYear()} Lazzat · {t("foot.demo")} · {t("foot.rights")}
      </div>
    </footer>
  );
}
