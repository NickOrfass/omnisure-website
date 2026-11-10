import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Επτά σημεία προσοχής ως «φάκελος» με καρτέλες: αριστερά η λίστα με αριθμούς, δεξιά η εξήγηση του επιλεγμένου. Βελάκια
// πλοήγησης από κάτω. Η λίστα είναι κάθετη σε οθόνη υπολογιστή και οριζόντια (με κύλιση) στο κινητό.
export default function BpAttention({ attention }) {
  const [i, setI] = useState(0);
  const n = attention.items.length;
  const cur = attention.items[i];
  const Icon = iconFor(cur.icon);
  return (
    <div className="grid items-stretch gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
      <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
        {attention.items.map((it, k) => {
          const on = k === i;
          const TIcon = iconFor(it.icon);
          return (
            <li key={it.title} className="shrink-0 lg:shrink">
              <button type="button" onClick={() => setI(k)} aria-pressed={on} className={cn("group flex w-64 items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition-all duration-300 lg:w-full", on ? "border-gold bg-navy text-white shadow-soft-lg lg:translate-x-2" : "border-border bg-white text-navy hover:border-gold/60")}>
                <span className={cn("font-heading text-lg leading-none transition-colors", on ? "text-gold" : "text-navy/30")}>{String(k + 1).padStart(2, "0")}</span>
                <span className="flex-1 text-sm font-semibold leading-snug">{it.title}</span>
                <TIcon className={cn("hidden h-5 w-5 shrink-0 sm:block", on ? "text-gold" : "text-gold-dark")} strokeWidth={1.75} />
              </button>
            </li>
          );
        })}
      </ul>

      <div className="relative flex flex-col overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-soft-lg sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.3 }} className="relative min-h-[15rem] flex-1">
            <div className="flex items-center justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-navy"><Icon className="h-7 w-7" strokeWidth={1.7} /></span>
              <span aria-hidden="true" className="font-heading text-5xl leading-none text-gold/70">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <p className="mt-5 font-heading text-2xl leading-snug text-navy">{cur.title}</p>
            <p className="mt-3 leading-relaxed text-steel">{cur.text}</p>
          </motion.div>
        </AnimatePresence>
        <div className="relative mt-6 flex items-center justify-between border-t border-border pt-4">
          <button type="button" onClick={() => setI((k) => Math.max(0, k - 1))} disabled={i === 0} className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-opacity disabled:opacity-30"><ArrowLeft className="h-4 w-4" />Προηγούμενο</button>
          <span className="text-xs font-bold text-steel">{i + 1} / {n}</span>
          <button type="button" onClick={() => setI((k) => Math.min(n - 1, k + 1))} disabled={i === n - 1} className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-opacity disabled:opacity-30">Επόμενο<ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );
}
