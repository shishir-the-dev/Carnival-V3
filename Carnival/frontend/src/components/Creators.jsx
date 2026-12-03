import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { CREATORS } from "../data/content";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";

const Creators = () => (
  <section id="creators" className="scroll-mt-24 py-20 sm:py-24">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce} className="mx-auto max-w-2xl text-center">
        <motion.p variants={fadeUp} className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-terracotta">
          Meet the Creators
        </motion.p>
        <motion.h2 variants={fadeUp} className="font-serif text-4xl font-bold text-cocoa sm:text-5xl">
          The Creative Minds <span className="italic text-terracotta">Behind the Collection</span>
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-cocoa-soft/80">
          Four friends, four crafts, one tiny carnival.
        </motion.p>
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
      >
        {CREATORS.map((c, i) => (
          <motion.article
            key={c.id}
            variants={fadeUp}
            data-testid={`creator-card-${c.id}`}
            className={`group rounded-[1.8rem] border border-cocoa/10 bg-cardwarm p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-terracotta/10 ${
              i % 2 === 1 ? "lg:mt-12" : ""
            }`}
          >
            <div className="relative mx-auto h-36 w-36 sm:h-40 sm:w-40">
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full text-terracotta/70" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 5" aria-hidden="true">
                <path d="M50 4 C 78 4 96 22 96 50 C 96 82 76 96 50 96 C 22 96 4 80 4 50 C 4 20 24 4 50 4 Z" />
              </svg>
              <img
                src={c.avatar}
                alt={`Illustrated portrait of ${c.name}`}
                loading="lazy"
                className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] rounded-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-bold text-cocoa">{c.name}</h3>
            <p className="mt-0.5 text-xs font-bold uppercase tracking-[0.18em] text-terracotta">{c.role}</p>
            <p className="mt-3 text-sm leading-relaxed text-cocoa-soft/80">{c.bio}</p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-cocoa/10 bg-cream px-4 py-1.5 text-xs font-bold text-cocoa">
              <Quote className="h-3 w-3 text-gold" /> Made the {c.piece}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Creators;
