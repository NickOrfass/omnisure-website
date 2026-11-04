import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

const ARCS = [
  "M40 150 C 100 40, 200 40, 260 150",
  "M70 150 C 130 60, 240 60, 300 150",
  "M20 150 C 100 20, 260 20, 330 150",
  "M100 150 C 160 70, 260 70, 340 150",
];

// Εναλλαγή «μεμονωμένο ταξίδι» / «ετήσιο πρόγραμμα»: ένα τόξο ή πολλά τόξα διαδρομών που σχεδιάζονται.
export default function TripModes({ trips }) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState("single");
  const m = trips.modes[mode];

  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-9">
        <div role="tablist" className="flex gap-1.5 rounded-full border border-border bg-canvas p-1.5">
          {Object.entries(trips.modes).map(([k, v]) => {
            const on = k === mode;
            return (
              <button key={k} role="tab" aria-selected={on} onClick={() => setMode(k)} className={cn("relative flex-1 rounded-full px-3 py-2.5 text-sm font-semibold transition-colors", on ? "text-white" : "text-navy")}>
                {on && <motion.span layoutId="trip-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-navy" />}
                <span className="relative">{v.title}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl bg-navy p-4" aria-hidden="true">
          <svg viewBox="0 0 360 170" className="w-full">
            <line x1="10" x2="350" y1="152" y2="152" stroke="#fff" strokeOpacity="0.2" />
            <AnimatePresence initial={false}>
              {ARCS.slice(0, m.arcs).map((d, i) => (
                <g key={`${mode}-${i}`}>
                  <motion.path d={d} fill="none" stroke="#E8A020" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 7" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : i * 0.35 }} />
                  <motion.circle cx={d.match(/^M(\d+)/)[1]} cy="150" r="5" fill="#fff" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: reduce ? 0 : i * 0.35 }} />
                  <motion.circle cx={d.match(/(\d+) 150$/)[1]} cy="150" r="5" fill="#E8A020" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: reduce ? 0 : i * 0.35 + 0.8 }} />
                </g>
              ))}
            </AnimatePresence>
          </svg>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={mode} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <p className="mt-6 text-lg text-navy">{m.text}</p>
            {mode === "annual" && <p className="mt-4 flex items-start gap-2 rounded-2xl bg-gold-light/50 p-4 text-sm text-navy"><Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />{trips.annualNote}</p>}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative flex flex-col overflow-hidden rounded-3xl bg-navy p-7 text-white shadow-soft-lg sm:p-9">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-gold/20" />
        <p className="relative text-xs font-semibold tracking-[0.18em] text-gold">ΕΙΔΙΚΕΣ ΠΕΡΙΠΤΩΣΕΙΣ</p>
        <p className="relative mt-4 text-lg text-white/90">{trips.special}</p>
        <p className="relative mt-5 text-white/75">{trips.existing}</p>
        <p className="relative mt-auto pt-6 text-sm text-white/80">{trips.link.before} <Link to={trips.link.to} className="font-semibold text-white underline decoration-gold underline-offset-4">{trips.link.text}</Link>.</p>
      </div>
    </div>
  );
}
