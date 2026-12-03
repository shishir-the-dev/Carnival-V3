import React from "react";
import { motion } from "framer-motion";
import { Heart, Leaf, Package, IndianRupee } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";

const BENTO = [
  {
    span: "md:col-span-8",
    icon: Leaf,
    badge: "Earth-first materials",
    title: "Found, foraged, upcycled",
    desc: "Fallen coconut shells from the garden, delivery boxes headed for the bin, soft mouldable clay — every carnival piece begins with something the Earth already gave us.",
    bg: "bg-parchment",
  },
  {
    span: "md:col-span-4",
    icon: Package,
    badge: "Slow craft",
    title: "Patience in every step",
    desc: "Clay dries in the shade, paint dries between coats, edges get sanded twice. Good things simply take the time they take.",
    bg: "bg-cream",
  },
  {
    span: "md:col-span-4",
    icon: IndianRupee,
    badge: "Pocket-money prices",
    title: "₹25 to ₹75, always",
    desc: "Handmade should be for everyone — every friend, neighbour and classmate can take home a real piece of art.",
    bg: "bg-emberlight",
  },
  {
    span: "md:col-span-8",
    icon: Heart,
    badge: "The human touch",
    title: "Every wobble tells the truth",
    desc: "No moulds, no machines, no two alike. The little wobbles and brushstrokes are the signature of hands at play — that is what makes each piece one of a kind.",
    bg: "bg-cardwarm",
  },
];

const About = () => (
  <section id="about" className="scroll-mt-24 py-20 sm:py-24">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce} className="mx-auto max-w-2xl text-center">
        <motion.p variants={fadeUp} className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-terracotta">
          About the Craft
        </motion.p>
        <motion.h2 variants={fadeUp} className="font-serif text-4xl font-bold text-cocoa sm:text-5xl">
          How the magic <span className="italic text-terracotta">gets made</span>
        </motion.h2>
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6"
      >
        {BENTO.map((b) => (
          <motion.div
            key={b.title}
            variants={fadeUp}
            className={`rounded-[1.8rem] border border-cocoa/10 ${b.bg} p-7 shadow-sm transition-shadow hover:shadow-lg sm:p-8 ${b.span}`}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-terracotta/10 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-terracotta">
              <b.icon className="h-3.5 w-3.5" /> {b.badge}
            </span>
            <h3 className="mt-4 font-serif text-2xl font-bold text-cocoa sm:text-3xl">{b.title}</h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-cocoa-soft/85 sm:text-base">{b.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default About;
