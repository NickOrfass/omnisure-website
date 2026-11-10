import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// «Πολυκατοικία»: πέντε όροφοι που πατάτε. Ο επιλεγμένος όροφος φωτίζεται (χρυσό παράθυρο), και δεξιά ανοίγει η εξήγηση.
// Βελάκια πλοήγησης από κάτω. Στο κινητό η πολυκατοικία μπαίνει πάνω από την κάρτα.
export default function HomeAttention({ attention }) {
  const [i, setI] = useState(0);
  const n = attention.items.length;
  const cur = attention.items[i];
  const Icon = iconFor(cur.icon);
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
      <div className="mx-auto w-full max-w-md">
        <svg aria-hidden="true" viewBox="0 0 440 84" className="relative z-10 -mx-[4.5%] -mb-px block w-[109%] max-w-none">
          <rect x="318" y="10" width="34" height="46" fill="#0a1a33" />
          <rect x="313" y="5" width="44" height="9" rx="2" fill="#0a1a33" />
          <polygon points="0,80 220,6 440,80" fill="#14305f" />
          <polygon points="0,80 220,6 440,80" fill="url(#roofShine)" />
          <path d="M44 80 L220 22 L396 80 M86 80 L220 38 L354 80 M128 80 L220 54 L312 80" fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="2" />
          <rect x="0" y="77" width="440" height="7" rx="3" fill="#0a1a33" />
          <defs><linearGradient id="roofShine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.18" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></linearGradient></defs>
        </svg>
        <ul className="overflow-hidden rounded-b-2xl border-x-4 border-b-4 border-navy bg-navy shadow-soft-lg">
          {attention.items.map((it, k) => {
            const on = k === i;
            const FIcon = iconFor(it.icon);
            return (
              <li key={it.title} className={k > 0 ? "border-t-2 border-navy-dark" : ""}>
                <button type="button" onClick={() => setI(k)} aria-pressed={on} className={cn("group flex w-full items-center gap-4 px-4 py-3.5 text-left transition-colors duration-300", on ? "bg-gold-light" : "bg-[#dfe7f3] hover:bg-white")}>
                  <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-md border-2 transition-colors duration-300", on ? "border-gold bg-gold text-navy shadow-[0_0_18px_rgba(232,160,32,0.7)]" : "border-navy/40 bg-white/70 text-navy/60 group-hover:text-navy")}><FIcon className="h-5 w-5" strokeWidth={1.8} /></span>
                  <span className="flex-1">
                    <span className={cn("block text-[0.65rem] font-bold tracking-[0.14em]", on ? "text-gold-dark" : "text-navy/50")}>ΟΡΟΦΟΣ {k + 1}</span>
                    <span className="block text-sm font-semibold leading-snug text-navy">{it.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <div aria-hidden="true" className="mx-auto mt-0 h-2 w-[104%] -translate-x-[2%] rounded-full bg-navy/20" />
      </div>

      <div className="relative flex flex-col overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-soft-lg sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.3 }} className="relative min-h-[17rem] flex-1">
            <div className="flex items-center justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-navy"><Icon className="h-7 w-7" strokeWidth={1.7} /></span>
              <span aria-hidden="true" className="font-heading text-5xl leading-none text-gold/70">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <p className="mt-5 font-heading text-2xl leading-snug text-navy">{cur.title}</p>
            {cur.paras.map((p, k) => (
              <p key={k} className={cn("mt-3 leading-relaxed", k === 0 ? "text-steel" : "rounded-2xl border border-gold/40 bg-gold-light p-4 text-sm font-medium text-navy")}>{p}</p>
            ))}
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
