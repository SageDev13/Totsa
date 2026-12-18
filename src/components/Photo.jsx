import { useState } from "react";

// an <img> that falls back to a gradient + emoji if the photo can't load
// (e.g. offline, or inside a sandbox that blocks the image host)
export default function Photo({ src, color, emoji, className, style }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={className}
        style={{
          ...style,
          background: `linear-gradient(135deg, ${color}, #140b06)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 56,
        }}
      >
        <span style={{ filter: "drop-shadow(0 8px 16px rgba(0,0,0,.35))" }}>{emoji}</span>
      </div>
    );
  }

  return (
    <div className={className} style={{ ...style, position: "relative", overflow: "hidden" }}>
      <img
        src={src}
        alt=""
        onError={() => setFailed(true)}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </div>
  );
}
