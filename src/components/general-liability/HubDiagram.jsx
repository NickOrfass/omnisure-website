import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Ομπρέλα που προστατεύει την επιχείρηση: κάθε τμήμα του θόλου είναι μία κάλυψη. Σταγόνες (οι κίνδυνοι) πέφτουν και
// σκάνε πάνω της. Πατάτε ένα τμήμα ή μια γραμμή της λίστας και το τμήμα γίνεται χρυσό, με την εξήγηση από κάτω.
const T = "120 30";
const WEDGES = [
  "M120 30 Q30 48 20 128 Q45 144 70 128 Z",
  "M120 30 L70 128 Q95 144 120 128 Z",
  "M120 30 L120 128 Q145 144 170 128 Z",
  "M120 30 L170 128 Q195 144 220 128 Q210 48 120 30 Z",
];
const FILL = ["#14305f", "#2a5392", "#14305f", "#2a5392"];
// οριζόντια θέση και σημείο όπου η σταγόνα συναντά το θόλο
const DROPS = [
  { x: 34, end: 92, d: 0 }, { x: 62, end: 62, d: 0.7 }, { x: 96, end: 36, d: 0.3 },
  { x: 146, end: 36, d: 1.1 }, { x: 180, end: 62, d: 0.5 }, { x: 208, end: 92, d: 1.3 },
];

export default function HubDiagram({ covers }) {
  const reduce = useReducedMotion();
  const [sel, setSel] = useState(0);
  const cur = covers.items[sel];

  return (
    <div className="rounded-3xl border border-border bg-white p-5 shadow-soft sm:p-7">
      <p className="mb-3 text-sm font-semibold text-steel">{covers.hint}</p>
      <div className="grid items-center gap-5 sm:grid-cols-[15rem_1fr]">
        <svg viewBox="0 0 240 240" className="mx-auto h-60 w-60" role="group" aria-label={covers.center}>
          {!reduce && DROPS.map((d) => (
            <motion.path key={d.x} d={`M${d.x} 0 v9`} stroke="#5b9be0" strokeWidth="3" strokeLinecap="round" initial={{ y: 0, opacity: 0 }} animate={{ y: [0, d.end - 12], opacity: [0, 1, 1, 0] }} transition={{ repeat: Infinity, duration: 1.6, delay: d.d, ease: "easeIn", times: [0, 0.15, 0.85, 1] }} />
          ))}
          {/* χερούλι και κορυφή */}
          <path d="M120 128 V208 Q120 226 102 226 Q88 226 88 212" fill="none" stroke="#14305f" strokeWidth="5" strokeLinecap="round" />
          {WEDGES.map((w, i) => {
            const on = sel === i;
            return (
              <motion.path key={i} d={w} className="cursor-pointer" initial={false} animate={{ fill: on ? "#E8A020" : FILL[i], y: on ? -3 : 0 }} transition={{ duration: 0.25 }} stroke="#ffffff" strokeWidth="2.5" strokeLinejoin="round" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} />
            );
          })}
          <circle cx="120" cy="28" r="5" fill="#14305f" stroke="#ffffff" strokeWidth="2" />
          {/* η επιχείρηση κάτω από την ομπρέλα */}
          <ellipse cx="120" cy="233" rx="62" ry="4" fill="#14305f" fillOpacity="0.1" />
        </svg>

        <div className="flex flex-col gap-2">
          {covers.items.map((it, i) => {
            const Icon = iconFor(it.icon);
            const on = i === sel;
            return (
              <button key={it.id} type="button" onClick={() => setSel(i)} aria-pressed={on} className={cn("flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition-colors", on ? "border-gold bg-gold-light text-navy" : "border-border bg-canvas text-navy hover:border-gold/60")}>
                <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", on ? "bg-gold text-navy" : "bg-white text-navy")}><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
                {it.title}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.p key={cur.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mt-5 min-h-[4.5rem] rounded-2xl bg-navy px-4 py-3 text-sm text-white"><span className="font-heading text-base text-gold">{cur.title}. </span>{cur.text}</motion.p>
      </AnimatePresence>
    </div>
  );
}

