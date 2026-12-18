import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUI } from "../context/UIContext.jsx";
import Logo from "./Logo.jsx";

export default function LoginModal({ open, onClose }) {
  const { t, login } = useUI();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    login({ name: name.trim(), phone: phone.trim() });
    setName("");
    setPhone("");
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.form
            className="modal-box"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            onSubmit={submit}
          >
            <div className="modal-emoji"><Logo size={56} /></div>
            <h2 className="modal-title">{t("login.title")}</h2>
            <input
              className="field-in"
              placeholder={t("login.name")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
            <input
              className="field-in"
              placeholder={t("login.phone")}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <button type="submit" className="btn-grad w-100" style={{ padding: 12, marginTop: 4 }}>
              {t("login.btn")}
            </button>
            <p className="modal-note">{t("login.note")}</p>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
