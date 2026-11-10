import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const WAVE = "M0 0 q15 -7 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V220 H0 Z";
const spring = { type: "spring", stiffness: 70, damping: 16 };

// Μέθοδος: δεξαμενές με υγρό που κυματίζει. Το συνολικό όριο είναι μια δεξαμενή. Όταν τα έξοδα υπεράσπισης μειώνουν το
// όριο, ένα σκούρο υγρό ανεβαίνει από κάτω και «τρώει» χώρο από το χρυσό. Όταν δεν το μειώνουν, χρειάζονται δική τους
// δεξαμενή. Ο διακόπτης αλλάζει την κατάσταση. Χωρίς ποσά.
function Liquid({ top, color, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.g initial={false} animate={{ y: top }} transition={spring}>
      <motion.g animate={reduce ? undefined : { x: [0, -60] }} transition={{ repeat: Infinity, duration: 2.6 + delay, ease: "linear" }}>
        <path d={WAVE} fill={color} />
      </motion.g>
    </motion.g>
  );
}

function Tank({ label, h = 200, children, id }) {
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 120 220" className="w-24 sm:w-28" style={{ height: h }} role="img" aria-label={label}>
        <defs><clipPath id={id}><rect x="8" y="8" width="104" height="204" rx="14" /></clipPath></defs>
        <rect x="8" y="8" width="104" height="204" rx="14" fill="#14305f" fillOpacity="0.05" />
        <g clipPath={`url(#${id})`}>{children}</g>
        <rect x="8" y="8" width="104" height="204" rx="14" fill="none" stroke="#14305f" strokeOpacity="0.4" strokeWidth="4" />
        {[60, 110, 160].map((y) => <line key={y} x1="8" x2="26" y1={y} y2={y} stroke="#14305f" strokeOpacity="0.35" strokeWidth="2" />)}
      </svg>
      <p className="mt-3 max-w-[8rem] text-center text-xs font-semibold leading-tight text-navy">{label}</p>
    </div>
  );
}

export default function LiquidTanks({ limits }) {
  const [inside, setInside] = useState(true);
  const m = limits.modes.find((x) => x.id === (inside ? "inside" : "outside"));

  return (
    <div className="rounded-3xl border border-border bg-white p-5 shadow-soft sm:p-7">
      <button type="button" role="switch" aria-checked={inside} onClick={() => setInside((v) => !v)} className="flex w-full items-center justify-between gap-4 rounded-2xl bg-canvas px-4 py-3 text-left">
        <span className="text-sm font-semibold text-navy">{limits.defense}: {inside ? "μειώνουν το συνολικό όριο" : "δεν μειώνουν το συνολικό όριο"}</span>
        <span className={cn("relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300", inside ? "bg-gold" : "bg-navy/25")}>
          <motion.span className="absolute top-1 h-5 w-5 rounded-full bg-white shadow" animate={{ left: inside ? 24 : 4 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} />
        </span>
      </button>

      <div className="mt-6 flex items-end justify-center gap-5 sm:gap-9">
        <Tank id="tank-claim" label={limits.perClaim} h={150}>
          <Liquid top={96} color="#E8A020" />
        </Tank>

        <Tank id="tank-agg" label={limits.aggregate}>
          <Liquid top={22} color="#E8A020" />
          <Liquid top={inside ? 150 : 232} color="#14305f" delay={0.5} />
        </Tank>

        <AnimatePresence>
          {!inside && (
            <motion.div key="def" initial={{ opacity: 0, scale: 0.8, width: 0 }} animate={{ opacity: 1, scale: 1, width: "auto" }} exit={{ opacity: 0, scale: 0.8, width: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
              <Tank id="tank-def" label={limits.defense} h={110}>
                <Liquid top={108} color="#14305f" delay={0.3} />
              </Tank>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-xs text-steel">
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-gold" />{limits.available}</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-navy" />{limits.defense}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.p key={m.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mt-5 min-h-[3rem] rounded-2xl bg-gold-light px-4 py-3 text-sm font-semibold text-navy">{m.text}</motion.p>
      </AnimatePresence>
      <p className="mt-4 border-t border-border pt-3 text-xs text-steel">{limits.note}</p>
    </div>
  );
}
