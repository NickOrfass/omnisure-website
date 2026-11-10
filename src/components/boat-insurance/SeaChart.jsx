import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Ναυτικός χάρτης με τα συμφωνημένα όρια ως διακεκομμένο κύκλο. Διαλέγετε ένα σενάριο και το σκάφος μετακινείται στο
// αντίστοιχο σημείο, ενώ από κάτω φαίνεται αν είναι εντός προβλέψεων ή χρειάζεται έλεγχο.
const PORT = { x: 120, y: 160 };
const POS = { inside: { x: 290, y: 120 }, outside: { x: 500, y: 62 }, race: { x: 215, y: 82 }, charter: { x: 330, y: 168 } };
const CIRCLE = { cx: 270, cy: 125, r: 105 };

export default function SeaChart({ chart }) {
  const [id, setId] = useState("inside");
  const cur = chart.scenarios.find((s) => s.id === id);
  const p = POS[id];
  const ok = cur.status === "ok";

  return (
    <div className="rounded-3xl border border-border bg-white p-4 shadow-soft sm:p-6">
      <p className="mb-3 text-sm font-semibold text-steel">{chart.hint}</p>

      <div className="relative overflow-hidden rounded-2xl bg-navy">
        <svg viewBox="0 0 600 230" className="block w-full" aria-hidden="true">
          <defs>
            <pattern id="chartGrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#fff" strokeOpacity="0.08" /></pattern>
          </defs>
          <rect width="600" height="230" fill="url(#chartGrid)" />
          {/* coasts and islands */}
          <path d="M0 0 H70 Q96 40 70 88 Q50 130 80 168 Q92 190 70 230 H0 Z" fill="#E8A020" fillOpacity="0.16" />
          <path d="M395 150 Q420 132 450 146 Q470 160 450 178 Q420 190 398 172 Z" fill="#E8A020" fillOpacity="0.16" />
          <path d="M520 190 Q545 176 575 188 Q590 204 566 220 Q536 224 520 210 Z" fill="#E8A020" fillOpacity="0.16" />
          {/* agreed limits */}
          <motion.circle cx={CIRCLE.cx} cy={CIRCLE.cy} r={CIRCLE.r} fill="#E8A020" fillOpacity="0.07" stroke="#E8A020" strokeWidth="2" strokeDasharray="8 7" initial={false} animate={{ strokeDashoffset: [0, -30] }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} />
          <text x={CIRCLE.cx} y={CIRCLE.cy + CIRCLE.r + 18} textAnchor="middle" fontSize="12" fontWeight="700" fill="#E8A020" letterSpacing="1.5">{chart.limit.toUpperCase()}</text>
          {/* home port */}
          <circle cx={PORT.x} cy={PORT.y} r="7" fill="#ffffff" />
          <circle cx={PORT.x} cy={PORT.y} r="12" fill="none" stroke="#ffffff" strokeOpacity="0.5" />
          {/* route */}
          <motion.line x1={PORT.x} y1={PORT.y} initial={false} animate={{ x2: p.x, y2: p.y }} transition={{ type: "spring", stiffness: 90, damping: 18 }} stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="4 6" />
          {/* boat marker */}
          <motion.g initial={false} animate={{ x: p.x, y: p.y }} transition={{ type: "spring", stiffness: 90, damping: 18 }}>
            <motion.g animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}>
              <path d="M0 -26 V6 H-18 Q-12 -10 0 -26 Z" fill="#ffffff" />
              <path d="M3 -18 V6 H20 Q17 -6 3 -18 Z" fill="#fff4dd" />
              <path d="M-22 8 H24 Q22 16 14 16 H-14 Q-20 16 -22 8 Z" fill="#E8A020" />
            </motion.g>
            <circle r="22" cy="2" fill="none" stroke={ok ? "#E8A020" : "#ffb4a8"} strokeWidth="2" strokeOpacity="0.8" />
          </motion.g>
        </svg>
      </div>

      <div role="tablist" className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {chart.scenarios.map((s) => {
          const Icon = iconFor(s.icon);
          const on = s.id === id;
          return (
            <button key={s.id} role="tab" aria-selected={on} onClick={() => setId(s.id)} className={cn("relative flex min-w-0 items-center justify-center gap-2 rounded-xl border px-2 py-3 text-[0.8rem] font-semibold transition-colors sm:text-sm", on ? "border-navy text-white" : "border-border bg-canvas text-navy hover:border-gold")}>
              {on && <motion.span layoutId="chart-tab" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-xl bg-navy" />}
              <Icon className={cn("relative h-4 w-4 shrink-0", on && "text-gold")} />
              <span className="relative truncate">{s.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={cur.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className={cn("mt-3 flex min-h-[4.5rem] items-start gap-3 rounded-2xl p-4", ok ? "bg-gold-light" : "bg-[#fdeee9]")}>
          {ok ? <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" /> : <CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#c4553b]" />}
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-[0.14em] text-navy/60">{(ok ? chart.okLabel : chart.checkLabel).toUpperCase()}</p>
            <p className="mt-0.5 text-sm font-medium text-navy">{cur.text}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
