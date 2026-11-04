import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

const INTERVAL = 6000;

// Τρία βήματα: αριστερά η επιλογή, δεξιά οι λεπτομέρειες. Αλλάζει μόνο του και σταματά όταν το πάτε από πάνω.
export default function StepsExplorer({ items }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = items.length;

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % n), INTERVAL);
    return () => clearTimeout(id);
  }, [active, paused, n]);

  const step = items[active];
  const Icon = iconFor(step.icon);

  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-5 lg:gap-8" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <ol className="flex flex-col gap-3 lg:col-span-2">
        {items.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.title} className="lg:flex-1">
              <button type="button" onClick={() => setActive(i)} aria-current={on ? "step" : undefined} className={cn("relative flex h-full w-full items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5", on ? "border-navy bg-navy text-white shadow-soft-lg lg:translate-x-1.5" : "border-border bg-white text-navy hover:-translate-y-0.5 hover:border-gold/60")}>
                <span className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-heading text-xl transition-colors", on ? "bg-gold text-navy" : "bg-gold-light text-navy")}>{i + 1}</span>
                <span className="text-lg font-semibold leading-snug">{s.title}</span>
                {on && !paused && <motion.span key={active} className="absolute bottom-0 left-0 h-1 bg-gold" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: INTERVAL / 1000, ease: "linear" }} />}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="relative overflow-hidden rounded-3xl bg-navy p-7 text-white shadow-soft-lg sm:p-9 lg:col-span-3">
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-2 font-heading text-[12rem] leading-none text-white/[0.05]">{active + 1}</span>
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.28 }} className="relative">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-navy"><Icon className="h-7 w-7" strokeWidth={1.75} /></span>
            <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-gold">ΒΗΜΑ {active + 1}</p>
            <h3 className="mt-1 text-2xl sm:text-3xl">{step.title}</h3>
            <p className="mt-3 text-lg text-white/85">{step.text}</p>
            <p className="mt-6 text-sm font-semibold text-gold">Καλό είναι να έχετε υπόψη:</p>
            <ul className="mt-3 space-y-2.5">
              {step.ready.map((r, i) => (
                <motion.li key={r} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.1 }} className="flex items-start gap-3 text-white/90">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-navy"><Check className="h-4 w-4" strokeWidth={3} /></span>{r}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
