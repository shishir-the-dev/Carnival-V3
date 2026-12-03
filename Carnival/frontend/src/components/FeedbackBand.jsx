import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, MessageCircleHeart } from "lucide-react";
import { SITE } from "../data/content";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";

const FeedbackBand = () => (
  <section id="feedback" className="scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20">
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-terracotta via-terracotta-deep to-cocoa px-6 py-16 text-center shadow-2xl shadow-terracotta/30 sm:px-12 sm:py-20"
    >
      <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full border-[26px] border-gold/20" />
      <div className="pointer-events-none absolute -bottom-20 -right-14 h-64 w-64 rounded-full border-[30px] border-cream/10" />

      <p className="relative mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-cream/15 px-4 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-gold-subtle backdrop-blur">
        <MessageCircleHeart className="h-3.5 w-3.5" /> We&apos;d love to hear from you
      </p>
      <h2 className="relative mx-auto max-w-2xl font-serif text-4xl font-bold leading-tight text-cream sm:text-5xl">
        Have ideas for our <span className="italic text-gold">next craft?</span>
      </h2>
      <p className="relative mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream/85">
        Your encouragement means the world to our young makers. Tell us which piece you loved — or
        what we should make next!
      </p>
      <a
        href={SITE.feedbackUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="cta-share-feedback-button"
        className="relative mt-8 inline-flex min-h-14 items-center gap-2.5 rounded-full bg-gold px-9 text-lg font-bold text-cocoa shadow-xl shadow-cocoa/30 transition-all hover:-translate-y-0.5 hover:brightness-105 active:scale-95"
      >
        Share Your Feedback <ExternalLink className="h-5 w-5" />
      </a>
      <p className="relative mt-4 text-xs text-cream/60">Opens our little Google Form in a new tab</p>
    </motion.div>
  </section>
);

export default FeedbackBand;
