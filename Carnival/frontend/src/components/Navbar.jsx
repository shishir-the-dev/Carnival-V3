import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ExternalLink } from "lucide-react";
import Logo from "./Logo";
import { SITE } from "../data/content";
import { scrollToSection, lockScroll } from "../lib/scroll";

const LINKS = [
  { label: "Collection", hash: "#collection" },
  { label: "Game", hash: "#game" },
  { label: "Creators", hash: "#creators" },
  { label: "About", hash: "#about" },
];

const go = (hash, close) => {
  close();
  setTimeout(() => scrollToSection(hash), 60);
};

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    lockScroll(open);
    return () => lockScroll(false);
  }, [open]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50" data-testid="site-header">
        <div className="mx-auto max-w-6xl px-4 pt-3 sm:px-6 sm:pt-4">
          <div className="flex items-center justify-between rounded-full border border-cocoa/10 bg-cream/90 px-4 py-2.5 shadow-sm backdrop-blur-xl sm:px-6">
            <button
              data-testid="nav-logo-home"
              onClick={() => go("#top", () => {})}
              aria-label="Back to top"
              className="active:scale-95 transition-transform"
            >
              <Logo />
            </button>

            <nav className="hidden md:flex items-center gap-1">
              {LINKS.map((l) => (
                <button
                  key={l.hash}
                  data-testid={`nav-link-${l.hash.slice(1)}`}
                  onClick={() => go(l.hash, () => {})}
                  className="rounded-full px-4 py-2 text-sm font-semibold text-cocoa-soft hover:text-terracotta hover:bg-emberlight/70 transition-colors"
                >
                  {l.label}
                </button>
              ))}
              <a
                href={SITE.feedbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="nav-feedback-button"
                className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-terracotta px-5 py-2.5 text-sm font-bold text-cream shadow-sm transition-all hover:bg-terracotta-deep hover:shadow-md active:scale-95"
              >
                Share Feedback <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </nav>

            <button
              data-testid="mobile-menu-trigger"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="md:hidden grid h-11 w-11 place-items-center rounded-full bg-cocoa text-cream active:scale-90 transition-transform"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] flex flex-col bg-cocoa text-cream md:hidden"
          >
            <div className="flex items-center justify-between px-5 pt-5">
              <Logo dark />
              <button
                data-testid="mobile-menu-close"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 active:scale-90 transition-transform"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-1 px-8">
              {[{ label: "Home", hash: "#top" }, ...LINKS].map((l, i) => (
                <motion.button
                  key={l.hash}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => go(l.hash, () => setOpen(false))}
                  data-testid={`mobile-nav-link-${l.hash.slice(1)}`}
                  className="flex items-baseline gap-4 border-b border-cream/10 py-4 text-left"
                >
                  <span className="font-serif text-sm italic text-gold">0{i + 1}</span>
                  <span className="font-serif text-4xl font-semibold">{l.label}</span>
                </motion.button>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="px-8 pb-10"
            >
              <a
                href={SITE.feedbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="mobile-menu-feedback-button"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-base font-bold text-cocoa active:scale-95 transition-transform"
              >
                Share Your Feedback <ExternalLink className="h-4 w-4" />
              </a>
              <p className="mt-4 text-center text-xs text-cream/50">
                Made with love by our four young makers
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
