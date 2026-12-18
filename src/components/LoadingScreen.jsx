import { motion } from "framer-motion";

// Branded splash (~2s): spinning ring + filling icon + steam + shimmer + bar.
export default function LoadingScreen() {
  return (
    <motion.div
      className="splash"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.5 }}
    >
      <div className="splash__stage">
        <div className="splash__orbit">
          <span style={{ "--a": "0deg" }} />
          <span style={{ "--a": "120deg" }} />
          <span style={{ "--a": "240deg" }} />
        </div>
        <div className="splash__fillwrap">
          <div className="splash__fill" />
          <div className="splash__ticon">
            <svg width="78" height="78" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <g stroke="#fff" strokeWidth="3.2" fill="none" strokeLinecap="round" opacity="0.92">
                <path d="M38 26 q5 -6 0 -12" />
                <path d="M50 26 q5 -6 0 -12" />
                <path d="M62 26 q5 -6 0 -12" />
              </g>
              <rect x="26" y="40" width="48" height="10" rx="5" fill="#fff" />
              <rect x="45" y="40" width="10" height="36" rx="5" fill="#fff" />
              <circle cx="50" cy="80" r="6" fill="#fff" />
            </svg>
          </div>
        </div>
        <div className="splash__steam"><span /><span /><span /></div>
      </div>

      <div className="splash__word" aria-label="Totsa">
        <span className="splash__ch" style={{ animationDelay: "0s" }}>T</span>
        <span className="splash__ch" style={{ animationDelay: "0.08s" }}>o</span>
        <span className="splash__ch" style={{ animationDelay: "0.16s" }}>t</span>
        <span className="splash__ch gradient-text" style={{ animationDelay: "0.24s" }}>s</span>
        <span className="splash__ch gradient-text" style={{ animationDelay: "0.32s" }}>a</span>
      </div>

      <div className="splash__bar"><i /></div>
    </motion.div>
  );
}
