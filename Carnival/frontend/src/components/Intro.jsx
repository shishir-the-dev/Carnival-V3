import React from "react";
import { motion } from "framer-motion";
import { HeartHandshake } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";

const STATS = [
  { value: "4", label: "Young makers" },
  { value: "4", label: "One-of-a-kind pieces" },
  { value: "₹25–₹75", label: "Pocket-money prices" },
  { value: "100%", label: "Handmade with love" },
];

const Intro = () => (
  <section className="relative py-20 sm:py-24">
    <div className="mx-auto max-w-4xl px-5 sm:px-8">
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce}>
        <motion.p variants={fadeUp} className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-terracotta">
          <HeartHandshake className="h-4 w-4" /> Our Little Carnival
        </motion.p>
        <motion.h2 variants={fadeUp} className="font-serif text-3xl font-semibold leading-snug text-cocoa sm:text-4xl">
          What started as an afternoon of glue, paint and giggles became a tiny carnival of
          handmade wonders —{" "}
          <span className="italic text-terracotta">every piece imagined, built and finished by hand.</span>
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-base leading-relaxed text-cocoa-soft/85 sm:text-lg">
          No factories, no moulds, no two alike. Just four friends, a table full of materials, and
          the joy of making things you will want to keep forever.
        </motion.p>
      </motion.div>

      <motion.dl
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
      >
        {STATS.map((s) => (
          <motion.div
            key={s.label}
            variants={fadeUp}
            className="rounded-3xl border border-cocoa/10 bg-cardwarm p-5 text-center shadow-sm"
          >
            <dt className="font-serif text-3xl font-bold text-terracotta sm:text-4xl">{s.value}</dt>
            <dd className="mt-1 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-cocoa-soft/70">
              {s.label}
            </dd>
          </motion.div>
        ))}
      </motion.dl>
    </div>
  </section>
);

export default Intro;
