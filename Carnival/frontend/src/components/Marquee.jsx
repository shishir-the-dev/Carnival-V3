import React from "react";
import { MARQUEE_ITEMS } from "../data/content";

const Row = ({ ariaHidden = false }) => (
  <div aria-hidden={ariaHidden} className="flex shrink-0 items-center">
    {MARQUEE_ITEMS.map((item, i) => (
      <span key={i} className="flex items-center">
        <span className="whitespace-nowrap px-8 text-sm font-semibold uppercase tracking-[0.22em] text-cream/90 sm:text-base">
          {item}
        </span>
        <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0 text-gold" fill="currentColor" aria-hidden="true">
          <path d="M12 1 L15 9 L23 12 L15 15 L12 23 L9 15 L1 12 L9 9 Z" />
        </svg>
      </span>
    ))}
  </div>
);

const Marquee = () => (
  <div className="relative z-10 -rotate-1 border-y border-cocoa bg-cocoa py-4 shadow-lg shadow-cocoa/20">
    <div className="marquee-mask overflow-hidden">
      <div className="animate-marquee flex w-max">
        <Row />
        <Row ariaHidden />
      </div>
    </div>
  </div>
);

export default Marquee;
