import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

// Λίστα ελέγχου για τη σύγκριση δύο προσφορών. Ο δακτύλιος γεμίζει καθώς τσεκάρετε. Δεν αποθηκεύει τίποτα.
export default function CompareChecklist({ cost }) {
  const [done, setDone] = useState([]);
  const n = cost.items.length;
  const R = 26;
  const C = 2 * Math.PI * R;
  const toggle = (i) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
  const all = done.length === n;

  return (
    <div className="rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-8" aria-live="polite">
      <div className="flex items-center gap-4">
        <svg viewBox="0 0 64 64" className="h-16 w-16 shrink-0 -rotate-90" aria-hidden="true">
          <circle cx="32" cy="32" r={R} fill="none" stroke="#14305f1a" strokeWidth="7" />
          <motion.circle cx="32" cy="32" r={R} fill="none" stroke="#E8A020" strokeWidth="7" strokeLinecap="round" strokeDasharray={C} initial={false} animate={{ strokeDashoffset: C * (1 - done.length / n) }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
        </svg>
        <div>
          <h3 className="text-xl text-navy">{cost.compareTitle}</h3>
          <p className="text-sm text-steel">{cost.compareSub} <span className="font-semibold text-navy">{done.length}/{n}</span></p>
        </div>
      </div>

      <ul className="mt-6 space-y-3">
        {cost.items.map((it, i) => {
          const on = done.includes(i);
          return (
            <li key={it.title}>
              <button type="button" onClick={() => toggle(i)} aria-pressed={on} className={cn("flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-colors", on ? "border-gold bg-gold-light" : "border-border bg-canvas hover:border-gold/60")}>
                <span className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors", on ? "border-gold bg-gold text-navy" : "border-navy/25 text-transparent")}><Check className="h-4 w-4" strokeWidth={3.5} /></span>
                <span className="min-w-0"><span className="block font-semibold text-navy">{it.title}</span><span className="block text-sm text-steel">{it.text}</span></span>
              </button>
            </li>
          );
        })}
      </ul>

      <AnimatePresence>
        {all && (
          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-5 overflow-hidden rounded-2xl bg-navy px-5 py-3 text-sm font-semibold text-white">{cost.doneText}</motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
