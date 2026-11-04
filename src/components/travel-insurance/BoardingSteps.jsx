import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Plane, RotateCcw, Scissors } from "lucide-react";
import { cn } from "@/lib/utils";

// Τρία εισιτήρια επιβίβασης. Πατήστε «Σκίστε για έλεγχο»: το κομμάτι ελέγχου κόβεται και πέφτει,
// η πύλη ανοίγει και σφραγίζεται. Όταν περάσετε και τις τρεις, ο «αεροδιάδρομος» ανοίγει. Δεν αποθηκεύει τίποτα.
// Πραγματικά «τρύπες» στο εισιτήριο (μάσκα), όχι λευκοί κύκλοι, ώστε να φαίνεται το φόντο της σελίδας.
const hole = (x, y) => `radial-gradient(circle 12px at ${x} ${y}, #0000 11px, #000 12px)`;
const maskStyle = (points) => ({ maskImage: points.map(([x, y]) => hole(x, y)).join(", "), WebkitMaskImage: points.map(([x, y]) => hole(x, y)).join(", "), maskComposite: "intersect", WebkitMaskComposite: "source-in" });
const CARD_MASK = maskStyle([["0", "100%"], ["100%", "100%"]]);
const STUB_MASK = maskStyle([["0", "0"], ["100%", "0"]]);

function Ticket({ step, index, torn, onTear }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 30, rotate: index % 2 ? 1.5 : -1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative flex flex-col"
    >
      <div className={cn("relative flex flex-1 flex-col overflow-hidden border bg-white shadow-soft transition-colors duration-500", torn ? "rounded-3xl border-gold" : "rounded-t-3xl border-b-0 border-border")} style={torn ? undefined : CARD_MASK}>
        <div className="flex items-center justify-between bg-navy px-6 py-4 text-white">
          <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em]">
            <motion.span animate={torn ? { x: [0, 8, 0], y: [0, -3, 0] } : undefined} transition={{ duration: 0.8 }}><Plane className="h-4 w-4 text-gold" /></motion.span>
            ΠΥΛΗ
          </span>
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gold font-heading text-xl text-navy">
            {step.gate}
            <AnimatePresence>
              {torn && (
                <motion.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 380, damping: 14 }} className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-white text-navy shadow"><Check className="h-3 w-3" strokeWidth={3.5} /></motion.span>
              )}
            </AnimatePresence>
          </span>
        </div>

        <div className="relative flex-1 px-6 pb-16 pt-5">
          <p className="text-xs font-semibold tracking-[0.18em] text-gold-dark">ΒΗΜΑ {index + 1}</p>
          <h3 className="mt-2 text-xl text-navy">{step.title}</h3>
          <p className="mt-3 text-steel">{step.text}</p>
          <AnimatePresence>
            {torn && (
              <motion.span initial={{ opacity: 0, scale: 1.8, rotate: -26 }} animate={{ opacity: 1, scale: 1, rotate: -12 }} transition={{ type: "spring", stiffness: 320, damping: 15 }} className="pointer-events-none absolute bottom-6 right-5 rounded-lg border-[3px] border-gold px-3 py-1 text-xs font-extrabold tracking-[0.18em] text-gold-dark">ΕΠΙΒΙΒΑΣΤΗΚΕ</motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* διάτρηση + κομμάτι ελέγχου */}
      <motion.div className="relative shrink-0" initial={false} animate={{ height: torn ? 0 : 84 }} transition={{ duration: 0.4, delay: torn ? 0.6 : 0 }}>
        {!torn && <div aria-hidden="true" className="absolute inset-x-0 top-0 z-10 border-t-2 border-dashed border-navy/25" />}
        <AnimatePresence>
          {!torn && (
            <motion.div
              key="stub"
              exit={{ y: 120, rotate: index % 2 ? 14 : -14, opacity: 0, transition: { duration: 0.7, ease: "easeIn" } }}
              className="absolute inset-x-0 top-0 flex h-full origin-top-left flex-col items-center justify-center gap-2 rounded-b-3xl border border-t-0 border-border bg-white px-4 shadow-soft"
              style={STUB_MASK}
            >
              <span aria-hidden="true" className="text-xs tracking-[0.3em] text-steel/70">||| || ||||| || |||</span>
              <button type="button" onClick={onTear} className="group inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy/90">
                <Scissors className="h-4 w-4 text-gold transition-transform group-hover:-rotate-12" /> Σκίστε για έλεγχο
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.li>
  );
}

export default function BoardingSteps({ items }) {
  const [torn, setTorn] = useState([]);
  const count = torn.length;
  const all = count === items.length;
  const tear = (i) => setTorn((t) => (t.includes(i) ? t : [...t, i]));

  return (
    <div>
      <ol className="grid gap-6 lg:grid-cols-3">
        {items.map((s, i) => <Ticket key={s.title} step={s} index={i} torn={torn.includes(i)} onTear={() => tear(i)} />)}
      </ol>

      <div className="mx-auto mt-8 max-w-3xl" aria-live="polite">
        <div className="relative overflow-hidden rounded-3xl bg-navy p-6 text-white shadow-soft-lg sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold tracking-[0.18em] text-gold">ΕΛΕΓΧΟΣ ΕΠΙΒΙΒΑΣΗΣ · {count}/{items.length}</p>
            {count > 0 && <button type="button" onClick={() => setTorn([])} className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-white"><RotateCcw className="h-3.5 w-3.5" />Από την αρχή</button>}
          </div>

          <div className="relative mt-5 h-10" aria-hidden="true">
            <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-white/25" />
            <motion.div className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-gold" initial={false} animate={{ width: `${(count / items.length) * 100}%` }} transition={{ type: "spring", stiffness: 90, damping: 18 }} />
            <motion.span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" initial={false} animate={{ left: `calc(16px + (100% - 32px) * ${count / items.length})` }} transition={{ type: "spring", stiffness: 90, damping: 18 }}>
              <Plane className="h-8 w-8 fill-gold text-gold" strokeWidth={1.5} style={{ transform: "rotate(45deg)" }} />
            </motion.span>
          </div>

          <AnimatePresence mode="wait">
            {all ? (
              <motion.div key="go" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <p className="font-heading text-xl">Όλα έτοιμα για απογείωση.</p>
                <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-navy transition-all hover:bg-gold-dark">Ζητήστε προσφορά ταξιδιού <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
              </motion.div>
            ) : (
              <motion.p key="wait" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-5 text-white/75">Σκίστε και τα τρία εισιτήρια για να ανοίξει η πύλη.</motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
