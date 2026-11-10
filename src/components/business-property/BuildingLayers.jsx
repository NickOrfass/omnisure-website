import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Σχέδιο κτιρίου με τρία «στρώματα»: κτίριο, περιεχόμενο, διακοπή εργασιών. Επιλέγετε ένα και το αντίστοιχο μέρος του
// σχεδίου φωτίζεται χρυσό, ενώ δεξιά εμφανίζονται τι εξετάζουμε. Και οι δύο κάρτες έχουν το ίδιο ύψος.
export default function BuildingLayers({ layers }) {
  const [id, setId] = useState("building");
  const cur = layers.items.find((l) => l.id === id);
  const gold = "#E8A020";
  const is = (x) => id === x;
  const t = { transition: "fill .35s, stroke .35s, opacity .35s" };

  return (
    <div className="grid items-stretch gap-5 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="flex flex-col rounded-3xl bg-navy p-4 shadow-soft-lg sm:p-5">
        <p className="mb-2 text-sm text-white/70">{layers.hint}</p>
        <svg viewBox="0 0 360 250" className="mx-auto w-full max-w-[400px] flex-1" aria-hidden="true">
          <rect x="0" y="228" width="360" height="22" fill="#ffffff" fillOpacity="0.07" />
          {/* shell */}
          <rect x="60" y="48" width="240" height="180" rx="4" fill={is("building") ? "#fff1d1" : "#ffffff"} stroke={is("building") ? gold : "none"} strokeWidth="5" style={t} />
          <rect x="54" y="38" width="252" height="14" rx="3" fill={is("building") ? gold : "#8fa6c8"} style={t} />
          {[84, 156, 228].map((x) => [68, 112].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="48" height="32" rx="3" fill={is("building") ? gold : "#14305f"} fillOpacity={is("building") ? 0.75 : 0.9} style={t} />))}
          {/* ground floor cutaway */}
          <rect x="78" y="156" width="204" height="72" rx="3" fill="#14305f" fillOpacity="0.92" />
          {/* shelf with boxes */}
          <path d="M92 192 H160 M92 216 H160" stroke={is("contents") ? gold : "#ffffff"} strokeOpacity={is("contents") ? 1 : 0.45} strokeWidth="3" style={t} />
          {[[96, 172, 18, 20], [118, 176, 16, 16], [138, 172, 18, 20], [100, 196, 20, 20], [126, 198, 18, 18]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx="2" fill={is("contents") ? gold : "#8fa6c8"} style={t} />)}
          {/* desk + monitor */}
          <rect x="190" y="206" width="76" height="6" rx="2" fill={is("contents") ? gold : "#8fa6c8"} style={t} />
          <rect x="200" y="212" width="5" height="16" fill={is("contents") ? gold : "#8fa6c8"} style={t} />
          <rect x="252" y="212" width="5" height="16" fill={is("contents") ? gold : "#8fa6c8"} style={t} />
          <rect x="214" y="182" width="34" height="22" rx="3" fill={is("contents") ? gold : "#ffffff"} fillOpacity={is("contents") ? 1 : 0.8} style={t} />
          <rect x="228" y="204" width="6" height="4" fill={is("contents") ? gold : "#ffffff"} style={t} />
          {/* continuity: clock + calendar sign above the door */}
          <g style={t}>
            <circle cx="180" cy="26" r="17" fill={is("continuity") ? gold : "#ffffff"} fillOpacity={is("continuity") ? 1 : 0.85} style={t} />
            <motion.path d="M180 16 V26 L187 30" fill="none" stroke="#14305f" strokeWidth="3" strokeLinecap="round" animate={is("continuity") ? { rotate: 360 } : { rotate: 0 }} transition={is("continuity") ? { repeat: Infinity, duration: 6, ease: "linear" } : { duration: 0 }} style={{ transformOrigin: "180px 26px", transformBox: "view-box" }} />
          </g>
          {/* awning */}
          {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${72 + i * 27} 150 h27 v10 q-13.5 8 -27 0 Z`} fill={i % 2 ? "#ffffff" : gold} />)}
        </svg>

        <div role="tablist" className="mt-3 grid grid-cols-3 gap-1 rounded-2xl bg-white/10 p-1">
          {layers.items.map((l) => {
            const Icon = iconFor(l.icon);
            const on = l.id === id;
            return (
              <button key={l.id} role="tab" aria-selected={on} onClick={() => setId(l.id)} className={cn("relative flex min-w-0 flex-col items-center gap-1 rounded-xl px-1 py-2.5 text-[0.7rem] font-semibold leading-tight transition-colors sm:text-xs", on ? "text-navy" : "text-white hover:text-gold")}>
                {on && <motion.span layoutId="layer-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-xl bg-gold" />}
                <Icon className="relative h-4 w-4" />
                <span className="relative text-center">{l.title.split(" ")[0] === "Κτίριο" ? "Κτίριο" : l.title.split(" ")[0] === "Εξοπλισμός" ? "Περιεχόμενο" : "Διακοπή εργασιών"}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={cur.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="flex flex-col rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-7">
          <h3 className="text-xl text-navy sm:text-2xl">{cur.title}</h3>
          <p className="mt-3 text-steel">{cur.text}</p>
          <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-gold-dark">{cur.lead.toUpperCase()}</p>
          <ul className={cn("mt-3 grid gap-2.5", cur.points.length > 3 && "sm:grid-cols-2")}>
            {cur.points.map((p, i) => {
              const I = iconFor(p.icon);
              return (
                <motion.li key={p.text} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.06 }} className="flex items-center gap-3 rounded-xl bg-canvas px-3.5 py-2.5 text-sm font-semibold text-navy">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy text-gold"><I className="h-4 w-4" strokeWidth={1.75} /></span>{p.text}
                </motion.li>
              );
            })}
          </ul>
          {cur.foot && <p className="mt-auto pt-5 text-sm text-steel">{cur.foot}</p>}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
