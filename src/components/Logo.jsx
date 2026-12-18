import { useId } from "react";

// Totsa logo mark as inline SVG (works everywhere, no external request).
export default function Logo({ size = 34 }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e39a2b" />
          <stop offset="1" stopColor="#b5342b" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="92" height="92" rx="27" fill={`url(#${id})`} />
      <g stroke="#fff" strokeWidth="3.2" fill="none" strokeLinecap="round" opacity="0.9">
        <path d="M38 26 q5 -6 0 -12" />
        <path d="M50 26 q5 -6 0 -12" />
        <path d="M62 26 q5 -6 0 -12" />
      </g>
      <rect x="26" y="40" width="48" height="10" rx="5" fill="#fff" />
      <rect x="45" y="40" width="10" height="36" rx="5" fill="#fff" />
      <circle cx="50" cy="80" r="6" fill="#fff" />
    </svg>
  );
}

// the wordmark used next to the mark
export function Wordmark() {
  return (
    <span className="brandword">
      Tot<span className="gradient-text">sa</span>
    </span>
  );
}
