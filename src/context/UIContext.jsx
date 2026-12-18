import { createContext, useContext, useEffect, useState } from "react";
import { translate } from "../i18n.js";
import { load, save } from "../lib/storage.js";

const UIContext = createContext(null);
export const useUI = () => useContext(UIContext);

function defaultTheme() {
  const saved = load("lazzat_theme", null);
  if (saved) return saved;
  const h = new Date().getHours();
  return h >= 7 && h < 19 ? "light" : "dark"; // day = light, night = dark
}

export function UIProvider({ children }) {
  const [lang, setLangState] = useState(() => load("lazzat_lang", "uz"));
  const [theme, setThemeState] = useState(defaultTheme);
  const [user, setUser] = useState(() => load("lazzat_user", null));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    save("lazzat_theme", theme);
  }, [theme]);

  useEffect(() => save("lazzat_lang", lang), [lang]);

  function setLang(l) {
    setLangState(l);
  }
  function toggleTheme() {
    setThemeState((t) => (t === "dark" ? "light" : "dark"));
  }
  function login(u) {
    setUser(u);
    save("lazzat_user", u);
  }
  function logout() {
    setUser(null);
    save("lazzat_user", null);
  }

  const t = (key) => translate(lang, key);

  return (
    <UIContext.Provider value={{ lang, setLang, t, theme, toggleTheme, user, login, logout }}>
      {children}
    </UIContext.Provider>
  );
}
