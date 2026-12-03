import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { PartyPopper, RotateCcw, Timer, Trophy } from "lucide-react";
import { MEMORY_PAIRS } from "../data/content";
import { fadeUp, stagger, viewportOnce } from "../lib/motion";

const Doodles = {
  bolt: (
    <svg viewBox="0 0 24 24" className="h-9 w-9 sm:h-11 sm:w-11" fill="currentColor" aria-hidden="true">
      <path d="M13.2 2.2 5.6 13.4h4.9L9.1 21.8l7.8-11.2h-5l1.3-8.4Z" />
    </svg>
  ),
  coconut: (
    <svg viewBox="0 0 24 24" className="h-9 w-9 sm:h-11 sm:w-11" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="8.4" />
      <path d="M8.2 7.6c1.8 1.2 1.2 2.6.4 3.8 1.6.4 2 1.8 1.2 3.6" />
      <path d="M15.5 9.2c.9 1 .9 2.4 0 3.4" />
    </svg>
  ),
  panda: (
    <svg viewBox="0 0 24 24" className="h-9 w-9 sm:h-11 sm:w-11" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <circle cx="6.4" cy="6.6" r="2.5" />
      <circle cx="17.6" cy="6.6" r="2.5" />
      <circle cx="12" cy="13.4" r="6.4" />
      <circle cx="9.6" cy="12.4" r="1" fill="currentColor" stroke="none" />
      <circle cx="14.4" cy="12.4" r="1" fill="currentColor" stroke="none" />
      <path d="M10.8 15.2c.7.7 1.7.7 2.4 0" />
    </svg>
  ),
  elephant: (
    <svg viewBox="0 0 24 24" className="h-9 w-9 sm:h-11 sm:w-11" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="7" cy="10.4" r="4.4" />
      <circle cx="17" cy="10.4" r="4.4" />
      <path d="M7 15.2v2.6M17 15.2v2.6" />
      <path d="M10.7 14.4c-.5 2.2.2 3.9 1.3 4.7 1.1-.8 1.8-2.5 1.3-4.7" />
      <circle cx="10.1" cy="11.4" r=".9" fill="currentColor" stroke="none" />
      <circle cx="13.9" cy="11.4" r=".9" fill="currentColor" stroke="none" />
    </svg>
  ),
};

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

const Card = ({ card, flipped, matched, onClick, idx }) => {
  const face = MEMORY_PAIRS.find((p) => p.pairId === card.pairId);
  const isUp = flipped || matched;
  return (
    <button
      data-testid={`memory-game-card-${idx}`}
      aria-label={isUp ? face.name : "Hidden card"}
      onClick={onClick}
      className="perspective-1000 aspect-square focus:outline-none active:scale-95 transition-transform duration-200"
    >
      <div
        className={`preserve-3d relative h-full w-full transition-transform duration-500 ${
          isUp ? "rotate-y-180" : ""
        }`}
      >
        {/* back (hidden face) */}
        <div className="backface-hidden absolute inset-0 grid place-items-center rounded-2xl border-2 border-gold/50 bg-cocoa shadow-sm">
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-gold/80" fill="currentColor" aria-hidden="true">
            <path d="M12 1 L15 9 L23 12 L15 15 L12 23 L9 15 L1 12 L9 9 Z" />
          </svg>
        </div>
        {/* front (product face) */}
        <div
          className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-2xl border-2 shadow-sm ${
            matched ? "border-transparent ring-2 ring-olive/60" : ""
          }`}
          style={{ background: `${face.color}14`, borderColor: `${face.color}55`, color: face.color }}
        >
          {Doodles[face.icon]}
          <span className="px-1 text-center text-[0.55rem] font-bold uppercase tracking-wide text-cocoa-soft/80 sm:text-[0.6rem]">
            {face.name}
          </span>
        </div>
      </div>
    </button>
  );
};

const MemoryGame = () => {
  const [gameKey, setGameKey] = useState(0);
  const deck = useMemo(
    () => shuffle([...MEMORY_PAIRS, ...MEMORY_PAIRS].map((p, i) => ({ pairId: p.pairId, uid: i }))),
    [gameKey]
  );
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [best, setBest] = useState(() => JSON.parse(localStorage.getItem("mela-memory-best") || "null"));
  const lockRef = useRef(false);

  const won = matched.length === MEMORY_PAIRS.length;

  useEffect(() => {
    if (!started || won) return undefined;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [started, won]);

  useEffect(() => {
    if (won && (best === null || moves < best)) {
      setBest(moves);
      localStorage.setItem("mela-memory-best", JSON.stringify(moves));
    }
  }, [won]); // eslint-disable-line react-hooks/exhaustive-deps

  const onFlip = (card) => {
    if (lockRef.current || won) return;
    if (flipped.some((c) => c.uid === card.uid) || matched.includes(card.pairId)) return;
    if (!started) setStarted(true);

    const next = [...flipped, card];
    setFlipped(next);

    if (next.length === 2) {
      setMoves((m) => m + 1);
      if (next[0].pairId === next[1].pairId) {
        setMatched((m) => [...m, next[0].pairId]);
        setFlipped([]);
      } else {
        lockRef.current = true;
        setTimeout(() => {
          setFlipped([]);
          lockRef.current = false;
        }, 750);
      }
    }
  };

  const reset = () => {
    setGameKey((k) => k + 1);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setSeconds(0);
    setStarted(false);
    lockRef.current = false;
  };

  const confetti = useMemo(
    () =>
      won
        ? Array.from({ length: 28 }, (_, i) => ({
            x: (Math.random() - 0.5) * 460,
            y: -120 - Math.random() * 260,
            r: Math.random() * 540,
            d: Math.random() * 0.35,
            c: ["#C85A32", "#E07A2C", "#D4AF37", "#4A5D4E"][i % 4],
          }))
        : [],
    [won]
  );

  return (
    <section id="game" className="scroll-mt-24 bg-parchment/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce} className="mx-auto max-w-2xl text-center">
          <motion.p variants={fadeUp} className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-terracotta">
            Carnival Corner
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-serif text-4xl font-bold text-cocoa sm:text-5xl">
            Match the <span className="italic text-terracotta">Makers</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-cocoa-soft/80">
            Find all four pairs of our creations — in as few flips as you can.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-10 max-w-xl"
        >
          <div className="mb-5 flex items-center justify-center gap-3 sm:gap-5">
            <span data-testid="memory-game-moves" className="rounded-full border border-cocoa/10 bg-cream px-4 py-2 text-xs font-bold text-cocoa sm:text-sm">
              Flips: {moves}
            </span>
            <span data-testid="memory-game-timer" className="inline-flex items-center gap-1.5 rounded-full border border-cocoa/10 bg-cream px-4 py-2 text-xs font-bold text-cocoa sm:text-sm">
              <Timer className="h-3.5 w-3.5 text-terracotta" /> {fmt(seconds)}
            </span>
            <span data-testid="memory-game-best" className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold-subtle/50 px-4 py-2 text-xs font-bold text-cocoa sm:text-sm">
              <Trophy className="h-3.5 w-3.5 text-gold" /> {best === null ? "No best yet" : `Best: ${best}`}
            </span>
          </div>

          <div className="relative">
            {won && (
              <div className="pointer-events-none absolute inset-0 z-20 overflow-visible" aria-hidden="true">
                {confetti.map((c, i) => (
                  <motion.span
                    key={i}
                    className="absolute left-1/2 top-1/2 h-2.5 w-2 rounded-sm"
                    style={{ background: c.c }}
                    initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
                    animate={{ x: c.x, y: c.y, opacity: 0, rotate: c.r }}
                    transition={{ duration: 1.5, delay: c.d, ease: "easeOut" }}
                  />
                ))}
              </div>
            )}

            <div data-testid="memory-game-board" className="grid grid-cols-4 gap-2.5 sm:gap-4">
              {deck.map((card, i) => (
                <Card
                  key={`${gameKey}-${card.uid}`}
                  card={card}
                  idx={i}
                  flipped={flipped.some((c) => c.uid === card.uid)}
                  matched={matched.includes(card.pairId)}
                  onClick={() => onFlip(card)}
                />
              ))}
            </div>
          </div>

          <div className="mt-6 text-center" aria-live="polite">
            {won ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                data-testid="memory-game-win"
                className="mx-auto max-w-sm rounded-3xl border border-gold/50 bg-cream p-6 shadow-lg"
              >
                <PartyPopper className="mx-auto h-8 w-8 text-terracotta" />
                <p className="mt-2 font-serif text-2xl font-bold text-cocoa">You know our crafts by heart!</p>
                <p className="mt-1 text-sm text-cocoa-soft/75">
                  {moves} flips · {fmt(seconds)} — {best === moves ? "a new best!" : `best is ${best} flips`}
                </p>
              </motion.div>
            ) : (
              <p className="text-sm font-medium text-cocoa-soft/70">Tap a card to begin — every maker made two!</p>
            )}
          </div>

          <div className="mt-6 text-center">
            <button
              data-testid="memory-game-reset-button"
              onClick={reset}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-terracotta px-7 text-base font-bold text-cream shadow-md shadow-terracotta/25 transition-all hover:bg-terracotta-deep active:scale-95"
            >
              <RotateCcw className="h-4 w-4" /> {won ? "Play again" : "Shuffle & restart"}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MemoryGame;
