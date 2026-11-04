import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

const SHAPES = {
  fixed: "M60 50 L380 50 L380 190 L60 190 Z",
  declining: "M60 50 L380 170 L380 190 L60 190 Z",
};

// Γράφημα που μετασχηματίζεται: σταθερό κεφάλαιο ή κεφάλαιο που μειώνεται με τον χρόνο.
export default function CapitalChart({ basics }) {
  const [mode, setMode] = useState("fixed");
  const m = basics.modes[mode];

  return (
    <div className="h-full rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-9">
      <p className="font-heading text-2xl text-navy">{basics.chartTitle}</p>
      <p className="mt-2 text-steel">{basics.chartIntro}</p>

      <div role="tablist" className="mt-6 flex gap-1.5 rounded-full border border-border bg-canvas p-1.5">
        {Object.entries(basics.modes).map(([k, v]) => {
          const on = k === mode;
          return (
            <button key={k} role="tab" aria-selected={on} onClick={() => setMode(k)} className={cn("relative flex-1 rounded-full px-3 py-2.5 text-sm font-semibold transition-colors", on ? "text-white" : "text-navy")}>
              {on && <motion.span layoutId="capital-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-navy" />}
              <span className="relative">{v.title}</span>
            </button>
          );
        })}
      </div>

      <svg viewBox="0 0 420 230" className="mt-6 w-full" role="img" aria-label={m.text}>
        {[50, 90, 130, 170].map((y) => <line key={y} x1="60" x2="380" y1={y} y2={y} stroke="#14305f" strokeOpacity="0.08" />)}
        <line x1="60" x2="380" y1="190" y2="190" stroke="#14305f" strokeOpacity="0.35" strokeWidth="1.5" />
        <line x1="60" x2="60" y1="40" y2="190" stroke="#14305f" strokeOpacity="0.35" strokeWidth="1.5" />
        <motion.path initial={false} animate={{ d: SHAPES[mode] }} transition={{ type: "spring", stiffness: 120, damping: 20 }} fill="#E8A020" fillOpacity="0.28" stroke="#E8A020" strokeWidth="3" strokeLinejoin="round" />
        <motion.circle initial={false} animate={{ cy: mode === "fixed" ? 50 : 170 }} cx="380" r="6" fill="#14305f" transition={{ type: "spring", stiffness: 120, damping: 20 }} />
        <text x="14" y="120" fontSize="11" fill="#14305f" fillOpacity="0.7" transform="rotate(-90 14 120)" textAnchor="middle">Ασφαλισμένο κεφάλαιο</text>
        <text x="220" y="215" fontSize="11" fill="#14305f" fillOpacity="0.7" textAnchor="middle">Διάρκεια ασφάλισης</text>
      </svg>

      <AnimatePresence mode="wait">
        <motion.p key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mt-2 rounded-2xl bg-gold-light/50 p-4 text-navy">{m.text}</motion.p>
      </AnimatePresence>
    </div>
  );
}
