import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Check } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// «Πορτοφόλι» στο κινητό: η κάρτα μπροστά αλλάζει μόνη της κάθε λίγα δευτερόλεπτα (ή όταν πατήσετε).
// Δεξιά, η λίστα δείχνει την ίδια κάρτα και ανοίγει την περιγραφή της.
export default function TravelWallet({ wallet }) {
  const reduce = useReducedMotion();
  const n = wallet.cards.length;
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => setFront((f) => (f + 1) % n), 3800);
    return () => clearTimeout(id);
  }, [front, paused, reduce, n]);

  const pos = (i) => (i - front + n) % n;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="mx-auto w-full max-w-[330px]">
        <div className="relative rounded-[2.8rem] border-[11px] border-navy bg-canvas shadow-soft-lg">
          <span aria-hidden="true" className="absolute left-1/2 top-2 z-30 h-1.5 w-20 -translate-x-1/2 rounded-full bg-navy/80" />
          <div className="px-4 pb-5 pt-9">
            <div className="flex items-center justify-between px-1">
              <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-steel">ΤΑΞΙΔΙΩΤΙΚΟ ΠΟΡΤΟΦΟΛΙ</p>
              <span className="rounded-full bg-gold px-2 py-0.5 text-[0.7rem] font-bold text-navy">{front + 1}/{n}</span>
            </div>

            <div className="relative mt-4 h-[310px]">
              {wallet.cards.map((c, i) => {
                const p = pos(i);
                const Icon = iconFor(c.icon);
                const isFront = p === 0;
                const y = p === 0 ? 0 : p === 1 ? -26 : -50;
                const scale = p === 0 ? 1 : p === 1 ? 0.94 : 0.88;
                return (
                  <motion.button
                    key={c.title}
                    type="button"
                    onClick={() => setFront(isFront ? (front + 1) % n : i)}
                    aria-label={isFront ? `${c.title}. Επόμενη κάρτα` : c.title}
                    initial={false}
                    animate={{ y, scale, opacity: p <= 2 ? 1 : 0 }}
                    transition={{ type: "spring", stiffness: 240, damping: 26 }}
                    style={{ zIndex: n - p, transformOrigin: "50% 100%" }}
                    className={cn("absolute inset-x-0 bottom-0 flex h-[250px] flex-col rounded-3xl p-5 text-left shadow-soft-lg", isFront ? "bg-gold text-navy" : "bg-navy text-white", p > 2 && "pointer-events-none")}
                  >
                    <span className="flex items-center justify-between">
                      <span className={cn("flex h-12 w-12 items-center justify-center rounded-2xl", isFront ? "bg-navy text-gold" : "bg-white/10 text-gold")}><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
                      <span className={cn("text-[0.7rem] font-semibold tracking-[0.18em]", isFront ? "text-navy/70" : "text-white/50")}>OMNISURE</span>
                    </span>
                    <span className="mt-4 block font-heading text-xl leading-tight">{c.title}</span>
                    {isFront && (
                      <motion.span key={front} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-2 block text-sm leading-snug text-navy/85">{c.text}</motion.span>
                    )}
                    {isFront && <span className="mt-auto flex items-center gap-1 text-xs font-semibold text-navy/70">Πατήστε για την επόμενη <ChevronRight className="h-4 w-4" /></span>}
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-4 flex justify-center gap-1.5" aria-hidden="true">
              {wallet.cards.map((_, i) => <span key={i} className={cn("h-1.5 rounded-full transition-all duration-300", i === front ? "w-6 bg-gold" : "w-1.5 bg-navy/20")} />)}
            </div>
          </div>
        </div>
      </div>

      <div>
        <ul className="space-y-3">
          {wallet.cards.map((c, i) => {
            const Icon = iconFor(c.icon);
            const on = front === i;
            return (
              <li key={c.title}>
                <button type="button" onClick={() => setFront(i)} aria-pressed={on} className={cn("w-full rounded-2xl border px-4 py-3 text-left transition-all duration-300", on ? "border-navy bg-navy text-white shadow-soft-lg" : "border-border bg-white text-navy hover:border-gold/60")}>
                  <span className="flex items-center gap-3">
                    <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors", on ? "bg-gold text-navy" : "bg-gold-light text-navy")}><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
                    <span className="flex-1 font-semibold">{c.title}</span>
                    <span className={cn("flex h-6 w-6 items-center justify-center rounded-full transition-colors", on ? "bg-gold text-navy" : "bg-canvas text-navy/30")}><Check className="h-4 w-4" strokeWidth={3} /></span>
                  </span>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.span initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="block overflow-hidden">
                        <span className="block pb-1 pl-12 pt-2 text-sm text-white/80">{c.text}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
