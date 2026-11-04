import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Διαδρομή τριών σταδίων. Ένας «δείκτης» κινείται πάνω στη γραμμή καθώς αλλάζετε στάδιο.
export default function JourneyStepper({ phases }) {
  const [active, setActive] = useState(0);
  const phase = phases[active];
  const last = phases.length - 1;

  return (
    <div>
      <div className="relative mx-auto max-w-3xl px-6">
        <div className="absolute left-[calc(1.5rem+28px)] right-[calc(1.5rem+28px)] top-7 h-1 -translate-y-1/2 rounded-full bg-white/15" />
        <motion.div className="absolute left-[calc(1.5rem+28px)] top-7 h-1 -translate-y-1/2 rounded-full bg-gold" initial={false} animate={{ width: `calc((100% - 3rem - 56px) * ${active / last})` }} transition={{ type: "spring", stiffness: 140, damping: 22 }} />
        <ol className="relative flex justify-between">
          {phases.map((p, i) => {
            const Icon = iconFor(p.icon);
            const done = i <= active;
            return (
              <li key={p.title} className="flex w-20 flex-col items-center sm:w-28">
                <button type="button" onClick={() => setActive(i)} aria-current={i === active ? "step" : undefined} aria-label={p.title} className={cn("relative flex h-14 w-14 items-center justify-center rounded-full border-2 transition-all duration-300", done ? "border-gold bg-gold text-navy" : "border-white/30 bg-navy text-white hover:border-gold")}>
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                  {i === active && <motion.span layoutId="journey-ring" className="absolute -inset-2 rounded-full border-2 border-gold/60" transition={{ type: "spring", stiffness: 300, damping: 24 }} />}
                </button>
                <span className={cn("mt-3 text-center text-xs font-semibold tracking-wide transition-colors sm:text-sm", i === active ? "text-gold" : "text-white/70")}>{p.title}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mx-auto mt-10 max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.28 }} className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur sm:p-8">
            <h3 className="text-2xl text-white">{phase.title}</h3>
            <p className="mt-3 text-lg text-white/85">{phase.text}</p>
            <p className="mt-5 border-l-2 border-gold pl-4 text-sm italic text-white/75">{phase.help}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
