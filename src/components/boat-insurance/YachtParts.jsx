import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

// Σχέδιο ιστιοφόρου με πέντε σημεία (hotspots). Πατάτε ένα σημείο και το αντίστοιχο μέρος του σκάφους χρωματίζεται
// χρυσό, ενώ από κάτω εμφανίζεται μια σύντομη εξήγηση. Η θάλασσα κινείται ελαφρά.
const PINS = { sails: [41.7, 40], gear: [61.7, 54], hull: [51.7, 73], engine: [17.5, 72], tender: [10, 66] };
const WAVE = "M0 0 q30 -8 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0";

export default function YachtParts({ parts }) {
  const reduce = useReducedMotion();
  const [sel, setSel] = useState("hull");
  const cur = parts.items.find((p) => p.id === sel);
  const on = (id) => sel === id;
  const gold = "#E8A020";

  return (
    <div className="overflow-hidden rounded-3xl bg-navy p-4 shadow-soft-lg sm:p-6">
      <p className="mb-2 text-sm text-white/70">{parts.hint}</p>
      <div className="relative mx-auto aspect-[2/1] w-full max-w-[560px]">
        <svg viewBox="0 0 600 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {/* mast and sails */}
          <path d="M300 40 V190" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="3" />
          <path d="M296 50 V186 H180 Q200 120 296 50 Z" fill={on("sails") ? gold : "#ffffff"} style={{ transition: "fill .3s" }} />
          <path d="M306 66 V186 H440 Q420 120 306 66 Z" fill={on("sails") ? "#f5c25c" : "#fff4dd"} style={{ transition: "fill .3s" }} />
          {/* cabin and fixed gear */}
          <path d="M330 190 V172 Q330 166 338 166 H400 Q408 166 412 172 L420 190 Z" fill={on("gear") ? gold : "#3d6aa8"} style={{ transition: "fill .3s" }} />
          <path d="M200 190 V180 M228 190 V180 M256 190 V180 M200 180 H262" stroke={on("gear") ? gold : "#ffffff"} strokeOpacity={on("gear") ? 1 : 0.7} strokeWidth="3" strokeLinecap="round" />
          {/* hull */}
          <path d="M110 190 H500 Q508 190 502 202 Q486 232 446 232 H170 Q132 232 116 202 Q108 190 110 190 Z" fill={on("hull") ? gold : "#ffffff"} style={{ transition: "fill .3s" }} />
          <path d="M116 204 H498" stroke="#14305f" strokeOpacity="0.35" strokeWidth="4" />
          {/* outboard engine */}
          <rect x="96" y="196" width="18" height="40" rx="5" fill={on("engine") ? gold : "#8fa6c8"} style={{ transition: "fill .3s" }} />
          <rect x="92" y="190" width="26" height="9" rx="3" fill={on("engine") ? gold : "#8fa6c8"} style={{ transition: "fill .3s" }} />
          {/* tender */}
          <path d="M28 214 H92 Q88 232 70 232 H50 Q32 232 28 214 Z" fill={on("tender") ? gold : "#ffffff"} fillOpacity={on("tender") ? 1 : 0.9} style={{ transition: "fill .3s" }} />
          <path d="M34 214 Q60 200 86 214" fill="none" stroke={on("tender") ? gold : "#ffffff"} strokeOpacity="0.8" strokeWidth="3" strokeLinecap="round" />
          {/* sea */}
          <rect x="0" y="236" width="600" height="64" fill="#ffffff" fillOpacity="0.07" />
          <motion.g animate={reduce ? undefined : { x: [0, -120] }} transition={{ repeat: Infinity, duration: 5, ease: "linear" }} transform="translate(0 240)">
            <path d={WAVE} fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2.5" />
          </motion.g>
          <motion.g animate={reduce ? undefined : { x: [-120, 0] }} transition={{ repeat: Infinity, duration: 7, ease: "linear" }} transform="translate(0 262)">
            <path d={WAVE} fill="none" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="2.5" />
          </motion.g>
        </svg>

        {parts.items.map((p, i) => {
          const [x, y] = PINS[p.id];
          const active = on(p.id);
          return (
            <button key={p.id} type="button" onClick={() => setSel(p.id)} aria-pressed={active} aria-label={p.title} style={{ left: `${x}%`, top: `${y}%` }} className="absolute -ml-4 -mt-4 flex h-8 w-8 items-center justify-center">
              {!active && !reduce && <span className="absolute inset-0 animate-ping rounded-full bg-gold/50" />}
              <span className={cn("relative flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors", active ? "border-white bg-navy text-gold" : "border-navy bg-gold text-navy")}>{i + 1}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={cur.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mt-3 rounded-2xl bg-white p-4 text-navy">
          <p className="font-heading text-lg">{parts.items.findIndex((x) => x.id === cur.id) + 1}. {cur.title}</p>
          <p className="mt-1 text-sm text-steel">{cur.text}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
