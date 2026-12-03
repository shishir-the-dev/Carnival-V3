import React from "react";
import { ArrowUp, ExternalLink, Heart } from "lucide-react";
import Logo from "./Logo";
import { SITE } from "../data/content";
import { scrollToSection } from "../lib/scroll";

const LINKS = [
  { label: "Collection", hash: "#collection" },
  { label: "Memory Game", hash: "#game" },
  { label: "Creators", hash: "#creators" },
  { label: "About", hash: "#about" },
];

const Footer = () => (
  <footer className="relative overflow-hidden bg-cocoa pt-16 text-cream">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="grid gap-10 pb-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo dark />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
            A tiny carnival of handmade wonders — keychains, toys, desk buddies and painted
            elephants, each made by hand and made to inspire.
          </p>
          <a
            href={SITE.feedbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="footer-feedback-button"
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-6 text-sm font-bold text-cocoa transition-all hover:-translate-y-0.5 hover:brightness-105 active:scale-95"
          >
            Share Your Feedback <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="md:col-span-3">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Wander the carnival</p>
          <ul className="mt-4 space-y-2.5">
            {LINKS.map((l) => (
              <li key={l.hash}>
                <button
                  data-testid={`footer-link-${l.hash.slice(1)}`}
                  onClick={() => scrollToSection(l.hash)}
                  className="text-sm font-semibold text-cream/80 transition-colors hover:text-gold"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">The makers</p>
          <ul className="mt-4 space-y-2.5">
            {SITE.makers.map((m) => (
              <li key={m} className="text-sm font-semibold text-cream/80">
                {m}
              </li>
            ))}
          </ul>
          <button
            data-testid="footer-back-to-top"
            onClick={() => scrollToSection("#top")}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-2.5 text-sm font-bold text-cream transition-all hover:border-gold hover:text-gold active:scale-95"
          >
            <ArrowUp className="h-4 w-4" /> Back to top
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-cream/10 py-6 text-center sm:flex-row sm:text-left">
        <p className="flex items-center gap-1.5 text-xs text-cream/60">
          Made with <Heart className="h-3 w-3 text-terracotta" fill="currentColor" /> by Shishir,
          Saketh, Sriharini &amp; Tanvi
        </p>
        <p className="text-xs text-cream/40">© {new Date().getFullYear()} {SITE.name}. All pieces one of a kind.</p>
      </div>
    </div>

    <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
      <p className="translate-y-[28%] text-center font-serif text-[17vw] font-bold leading-none tracking-tight text-cream/[0.06]">
        MELA &amp; CO.
      </p>
    </div>
  </footer>
);

export default Footer;
