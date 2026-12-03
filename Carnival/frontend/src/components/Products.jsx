import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Hammer, HandMetal, Layers, X } from "lucide-react";
import { PRODUCTS } from "../data/content";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";
import { lockScroll } from "../lib/scroll";

const SectionHead = () => (
  <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce} className="mx-auto max-w-2xl text-center">
    <motion.p variants={fadeUp} className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-terracotta">
      The Carnival Collection
    </motion.p>
    <motion.h2 variants={fadeUp} className="font-serif text-4xl font-bold text-cocoa sm:text-5xl">
      Little wonders, <span className="italic text-terracotta">big stories</span>
    </motion.h2>
    <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-cocoa-soft/80">
      Tap any creation to peek at its materials, how it was made, and the maker behind it.
    </motion.p>
  </motion.div>
);

const ProductCard = ({ p, i, onOpen }) => (
  <motion.div variants={fadeUp} className={i % 2 === 1 ? "lg:mt-12" : ""}>
    <button
      data-testid={`product-card-${p.id}`}
      onClick={() => onOpen(p)}
      className="group block w-full text-left focus:outline-none"
    >
      <div className="flex h-full flex-col rounded-[1.8rem] border border-cocoa/10 bg-white p-3 shadow-sm transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-terracotta/40 group-hover:shadow-xl group-hover:shadow-terracotta/10">
        <div className="relative overflow-hidden rounded-[1.3rem] bg-parchment">
          <img
            src={p.image}
            alt={p.alt}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-3 py-1 font-serif text-sm font-bold text-terracotta shadow-sm backdrop-blur">
            {p.price}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-4">
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ember">By {p.creator}</p>
          <h3 className="mt-1 font-serif text-xl font-bold leading-tight text-cocoa">{p.name}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-cocoa-soft/75">{p.shortDesc}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-terracotta">
            View the story
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </button>
  </motion.div>
);

const ProductModal = ({ product, onClose }) => {
  useEffect(() => {
    lockScroll(true);
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", esc);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[85] flex items-end justify-center bg-cocoa/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      data-testid="product-modal-backdrop"
    >
      <motion.div
        initial={{ y: 60, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        data-testid="product-modal"
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[2rem] bg-cream p-5 shadow-2xl sm:rounded-[2rem] sm:p-8"
      >
        <button
          data-testid="product-modal-close-button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-cocoa text-cream active:scale-90 transition-transform"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
          <div>
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[1.5rem] border-4 border-terracotta/80 bg-parchment">
              <img src={product.image} alt={product.alt} className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="mt-4 rounded-2xl border border-gold/40 bg-gold-subtle/40 p-4">
              <p className="font-serif text-lg italic leading-snug text-cocoa">“{product.note}”</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
                — {product.creator}, the maker
              </p>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-terracotta px-4 py-1.5 font-serif text-lg font-bold text-cream">
                {product.price}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cocoa/15 bg-white px-4 py-1.5 text-sm font-bold text-cocoa">
                <HandMetal className="h-4 w-4 text-terracotta" /> By {product.creator}
              </span>
            </div>
            <h3 className="mt-4 font-serif text-3xl font-bold leading-tight text-cocoa sm:text-4xl">
              {product.name}
            </h3>
            <p className="mt-1 font-serif text-lg italic text-ember">{product.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-cocoa-soft/85 sm:text-base">{product.longDesc}</p>

            <div className="mt-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-terracotta">
                <Layers className="h-4 w-4" /> Materials
              </p>
              <ul className="mt-3 space-y-2">
                {product.materials.map((m) => (
                  <li key={m} className="flex items-start gap-2.5 text-sm font-medium text-cocoa-soft">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-olive/15 text-olive">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {m}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-terracotta">
                <Hammer className="h-4 w-4" /> How it&apos;s made
              </p>
              <ol className="mt-3 space-y-2.5">
                {product.process.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-cocoa-soft">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-terracotta font-serif text-xs font-bold text-cream">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Products = () => {
  const [active, setActive] = useState(null);

  return (
    <section id="collection" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} p={p} i={i} onOpen={setActive} />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>{active && <ProductModal product={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </section>
  );
};

export default Products;
