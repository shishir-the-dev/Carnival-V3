import React from "react";

export const SealMark = ({ className = "h-9 w-9" }) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
    <circle cx="50" cy="50" r="48" fill="#C85A32" />
    <circle cx="50" cy="50" r="39" fill="#FAF6EE" />
    <path
      d="M50 21 L58 39 L77 39 L62 50.5 L68 70 L50 58.5 L32 70 L38 50.5 L23 39 L42 39 Z"
      fill="#D4AF37"
    />
    <circle cx="50" cy="50" r="9" fill="#2C1810" />
  </svg>
);

const Logo = ({ dark = false }) => (
  <span className="inline-flex items-center gap-2.5" data-testid="site-logo">
    <SealMark className="h-9 w-9 shrink-0" />
    <span className="leading-none text-left">
      <span
        className={`block font-serif text-[1.35rem] font-bold italic tracking-tight ${
          dark ? "text-cream" : "text-cocoa"
        }`}
      >
        Mela <span className="text-terracotta">&amp;</span> Co.
      </span>
      <span
        className={`block text-[0.58rem] font-bold uppercase tracking-[0.28em] mt-0.5 ${
          dark ? "text-gold" : "text-terracotta"
        }`}
      >
        The Handmade Carnival
      </span>
    </span>
  </span>
);

export default Logo;
