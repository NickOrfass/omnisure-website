import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Home, ShieldCheck, Sofa } from "lucide-react";
import { cn } from "@/lib/utils";

const MODE_ICON = { building: Home, contents: Sofa, both: ShieldCheck };
const GOLD = "#E8A020";
const MUTED = "#9fb0c8";

// Διατομή σπιτιού: το κτίριο ή το περιεχόμενο φωτίζονται ανάλογα με την επιλογή.
function Cutaway({ mode }) {
  const b = mode === "building" || mode === "both";
  const c = mode === "contents" || mode === "both";
  const bc = b ? GOLD : MUTED;
  const cc = c ? GOLD : MUTED;
  const t = { duration: 0.5 };

  return (
    <svg viewBox="0 0 400 290" className="w-full" aria-hidden="true" role="presentation">
      {/* building */}
      <motion.g animate={{ opacity: b ? 1 : 0.35 }} transition={t} stroke={bc} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" fill="none">
        <motion.path d="M30 112 L200 22 L370 112" animate={{ stroke: bc }} transition={t} />
        <motion.rect x="60" y="112" width="280" height="150" animate={{ stroke: bc }} transition={t} />
        <motion.path d="M60 262 H340" strokeWidth="9" animate={{ stroke: bc }} transition={t} />
        <motion.path d="M290 69.5 V40 H320 V85.5" animate={{ stroke: bc }} transition={t} />
        <motion.path d="M200 112 V262" strokeDasharray="2 9" strokeWidth="3" animate={{ stroke: bc }} transition={t} />
        <motion.rect x="80" y="130" width="46" height="38" rx="3" strokeWidth="3.5" animate={{ stroke: bc }} transition={t} />
        <motion.rect x="268" y="130" width="46" height="38" rx="3" strokeWidth="3.5" animate={{ stroke: bc }} transition={t} />
        <motion.path d="M291 130 V168 M268 149 H314" strokeWidth="2.5" animate={{ stroke: bc }} transition={t} />
      </motion.g>
      <motion.path d="M30 112 L200 22 L370 112 Z" fill={GOLD} animate={{ opacity: b ? 0.12 : 0 }} transition={t} />
      <motion.rect x="60" y="112" width="280" height="150" fill={GOLD} animate={{ opacity: b ? 0.06 : 0 }} transition={t} />

      {/* contents */}
      <motion.g animate={{ opacity: c ? 1 : 0.35 }} transition={t} fill="none" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
        {/* sofa */}
        <motion.path d="M84 252 V222 Q84 210 96 210 H168 Q180 210 180 222 V252 M78 252 H186 M78 226 Q70 226 70 238 V252 M186 226 Q194 226 194 238 V252" animate={{ stroke: cc }} transition={t} />
        {/* tv */}
        <motion.rect x="222" y="198" width="76" height="46" rx="4" animate={{ stroke: cc }} transition={t} />
        <motion.path d="M246 252 H274 M260 244 V252" animate={{ stroke: cc }} transition={t} />
        {/* lamp */}
        <motion.path d="M318 252 V218 M306 218 H330 L324 196 H312 Z" animate={{ stroke: cc }} transition={t} />
        {/* frame */}
        <motion.rect x="134" y="140" width="40" height="30" rx="2" strokeWidth="3.5" animate={{ stroke: cc }} transition={t} />
      </motion.g>
      <motion.g animate={{ opacity: c ? 0.18 : 0 }} transition={t} fill={GOLD}>
        <rect x="222" y="198" width="76" height="46" rx="4" />
        <rect x="84" y="210" width="96" height="42" rx="6" />
      </motion.g>

      {/* sparkle */}
      <motion.g animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.1, 0.9] }} transition={{ repeat: Infinity, duration: 2.4 }} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <path d="M352 56 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 z" fill={GOLD} />
      </motion.g>
    </svg>
  );
}

export default function ScopeExplorer({ scope }) {
  const [mode, setMode] = useState("both");
  const info = scope.modes[mode];
  const ModeIcon = MODE_ICON[mode];
  const order = ["building", "contents", "both"];

  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-14">
      <div className="flex items-center rounded-3xl bg-navy p-6 shadow-soft-lg sm:p-9">
        <Cutaway mode={mode} />
      </div>

      <div>
        <div role="tablist" aria-label={scope.h2} className="flex gap-1.5 rounded-full border border-border bg-white p-1.5 shadow-soft">
          {order.map((k) => {
            const on = k === mode;
            return (
              <button key={k} role="tab" aria-selected={on} onClick={() => setMode(k)} className={cn("relative flex-1 rounded-full px-3 py-2.5 text-sm font-semibold transition-colors sm:px-5", on ? "text-white" : "text-navy hover:bg-canvas")}>
                {on && <motion.span layoutId="scope-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-navy" />}
                <span className="relative">{scope.modes[k].title}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout transition={{ duration: 0.3 }} className="mt-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={mode} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
              <p className="text-lg text-navy">{info.text}</p>
              <ul className="mt-5 grid grid-cols-2 gap-2.5">
                {info.items.map((it, i) => (
                  <motion.li key={it} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.07, type: "spring", stiffness: 320, damping: 18 }} className={cn("flex items-center gap-2.5 rounded-2xl border border-border bg-white px-3 py-3 text-left", i === info.items.length - 1 && info.items.length % 2 === 1 && "col-span-2")}><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-light text-navy"><ModeIcon className="h-5 w-5" strokeWidth={1.75} /></span><span className="text-sm font-semibold leading-tight text-navy">{it}</span></motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <motion.div layout transition={{ duration: 0.3 }} className="mt-6 rounded-2xl bg-navy p-5 text-white shadow-soft-lg sm:p-6">
          <p className="flex items-center gap-2 font-semibold"><AlertCircle className="h-5 w-5 text-gold" /> {scope.specialTitle}</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {scope.special.map((s) => <li key={s} className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-center text-sm">{s}</li>)}
          </ul>
          <p className="mt-3 text-sm text-white/70">{scope.specialNote}</p>
        </motion.div>
      </div>
    </div>
  );
}

