import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Gamepad2, Sparkles } from "lucide-react";
import { PRODUCTS, CREATORS } from "../data/content";
import { scrollToSection } from "../lib/scroll";
import { EASE } from "../lib/motion";

const RevealLine = ({ children, delay, className }) => (
  <span className="block overflow-hidden pb-1 -mb-1">
    <motion.span
      initial={{ y: "110%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      className={`block ${className || ""}`}
    >
      {children}
    </motion.span>
  </span>
);

const Hero = () => {
  const featured = PRODUCTS[0];
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [36, -36]);

  return (
    <section id="top" className="relative overflow-x-clip pt-28 sm:pt-36 lg:pt-40 pb-16 lg:pb-24">
      {/* soft glows */}
      <div className="pointer-events-none absolute -top-32 right-[-15%] h-[480px] w-[480px] rounded-full bg-gold/25 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[420px] w-[420px] rounded-full bg-emberlight blur-[110px]" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-terracotta/25 bg-emberlight/60 px-4 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-terracotta"
          >
            <Sparkles className="h-3.5 w-3.5" /> The Handmade Carnival
          </motion.p>

          <h1 className="font-serif text-5xl font-bold leading-[1.04] tracking-tight text-cocoa sm:text-6xl lg:text-[4.2rem]">
            <RevealLine delay={0.18}>Handmade with</RevealLine>
            <RevealLine delay={0.3} className="italic text-terracotta">
              Creativity.
            </RevealLine>
            <RevealLine delay={0.42}>
              Made to <span className="relative inline-block">Inspire.
                <svg viewBox="0 0 120 12" className="absolute -bottom-1 left-0 w-full" aria-hidden="true">
                  <path d="M3 9 C 30 3, 80 3, 117 8" fill="none" stroke="#D4AF37" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </RevealLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
            className="mt-6 max-w-md text-base leading-relaxed text-cocoa-soft/85 sm:text-lg"
          >
            Four young makers — Shishir, Saketh, Sriharini and Tanvi — turning coconut shells,
            cardboard, clay and little sparks into one-of-a-kind treasures.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.72 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              data-testid="hero-explore-button"
              onClick={() => scrollToSection("#collection")}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-terracotta px-7 text-base font-bold text-cream shadow-lg shadow-terracotta/25 transition-all hover:bg-terracotta-deep hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
            >
              Explore Collection <ArrowDown className="h-4 w-4" />
            </button>
            <button
              data-testid="hero-game-button"
              onClick={() => scrollToSection("#game")}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-cocoa/15 bg-cream px-7 text-base font-bold text-cocoa transition-all hover:border-gold hover:bg-gold-subtle/40 active:scale-95"
            >
              <Gamepad2 className="h-4 w-4 text-terracotta" /> Play the Memory Game
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-9 flex items-center gap-3"
          >
            <div className="flex -space-x-3">
              {CREATORS.map((c) => (
                <img
                  key={c.id}
                  src={c.avatar}
                  alt={c.name}
                  className="h-10 w-10 rounded-full border-2 border-cream object-cover"
                  loading="lazy"
                />
              ))}
            </div>
            <p className="text-xs font-semibold leading-snug text-cocoa-soft/70 sm:text-sm">
              Made by four friends,
              <br className="sm:hidden" /> start at ₹25
            </p>
          </motion.div>
        </div>

        <div ref={frameRef} className="relative lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.45 }}
            className="relative mx-auto w-[86%] max-w-[360px]"
          >
            {/* arch frame */}
            <div className="rounded-t-[999px] rounded-b-[2rem] border-[6px] border-terracotta/90 bg-parchment p-2.5 shadow-2xl shadow-terracotta/20">
              <div className="overflow-hidden rounded-t-[999px] rounded-b-[1.4rem] bg-cocoa">
                <motion.img
                  src={featured.image}
                  alt={featured.alt}
                  style={{ y: parallaxY }}
                  className="aspect-[4/5] w-full scale-[1.16] object-cover"
                />
              </div>
            </div>

            {/* rotating stamp */}
            <div className="absolute -left-6 top-6 hidden sm:grid h-24 w-24 place-items-center sm:grid md:-left-10">
              <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 h-full w-full">
                <defs>
                  <path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <text className="fill-cocoa text-[10.5px] font-bold uppercase tracking-[0.18em]">
                  <textPath href="#circ">Handmade with love • Mela &amp; Co. •</textPath>
                </text>
              </svg>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gold">
                <Sparkles className="h-5 w-5 text-cocoa" />
              </span>
            </div>

            {/* price chip */}
            <div className="animate-floaty absolute -right-2 bottom-10 rounded-2xl border border-cocoa/10 bg-cream/95 px-4 py-2.5 shadow-lg backdrop-blur sm:-right-6">
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-cocoa-soft/60">
                Featured piece
              </p>
              <p className="font-serif text-lg font-bold leading-tight text-cocoa">
                {featured.name.split(" ").slice(0, 2).join(" ")} · {featured.price}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
