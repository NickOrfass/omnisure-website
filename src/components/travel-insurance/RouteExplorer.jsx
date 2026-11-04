import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plane } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Οριζόντια διαδρομή με τέσσερις στάσεις. Το αεροπλάνο κινείται στη στάση που επιλέγετε και η γραμμή γεμίζει.
export default function RouteExplorer({ route }) {
  const [active, setActive] = useState(0);
  const n = route.stops.length;
  const stop = route.stops[active];
  const Icon = iconFor(stop.icon);

  return (
    <div>
      <div className="relative mx-auto max-w-4xl pt-8">
        <div className="absolute left-[12.5%] right-[12.5%] top-[3.75rem] h-1 rounded-full bg-navy/10" />
        <motion.div className="absolute left-[12.5%] top-[3.75rem] h-1 rounded-full bg-gold" initial={false} animate={{ width: `${(active / n) * 100}%` }} transition={{ type: "spring", stiffness: 110, damping: 20 }} />
        <ol className="relative grid grid-cols-4">
          {route.stops.map((s, i) => {
            const SI = iconFor(s.icon);
            const reached = i <= active;
            return (
              <li key={s.id} className="flex flex-col items-center px-1">
                <button type="button" onClick={() => setActive(i)} aria-current={i === active ? "step" : undefined} aria-label={`${s.title}: ${s.sub}`} className={cn("relative flex h-14 w-14 items-center justify-center rounded-full border-2 transition-all duration-300", reached ? "border-gold bg-gold text-navy" : "border-navy/20 bg-white text-navy hover:border-gold")}>
                  <SI className="h-6 w-6" strokeWidth={1.75} />
                  {i === active && <motion.span layoutId="route-ring" className="absolute -inset-2 rounded-full border-2 border-gold/60" transition={{ type: "spring", stiffness: 300, damping: 24 }} />}
                </button>
                <span className={cn("mt-3 text-center text-xs font-semibold leading-tight sm:text-sm", i === active ? "text-navy" : "text-steel")}>{s.title.slice(0, s.title.lastIndexOf(" "))}<br className="sm:hidden" /><span className="hidden sm:inline"> </span>{s.title.slice(s.title.lastIndexOf(" ") + 1)}</span>
                <span className="hidden text-center text-xs text-steel sm:block">{s.sub}</span>
              </li>
            );
          })}
        </ol>
        <motion.span aria-hidden="true" className="pointer-events-none absolute top-0 flex h-7 w-7 -translate-x-1/2 items-center justify-center" initial={false} animate={{ left: `${((active + 0.5) / n) * 100}%` }} transition={{ type: "spring", stiffness: 110, damping: 20 }}>
          <Plane className="h-7 w-7 rotate-45 fill-gold text-navy" strokeWidth={1.5} />
        </motion.span>
      </div>

      <div className="mx-auto mt-10 max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.div key={stop.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.28 }} className="relative overflow-hidden rounded-3xl bg-navy p-7 text-white shadow-soft-lg sm:p-9">
            <Icon aria-hidden="true" className="pointer-events-none absolute -bottom-6 -right-4 h-48 w-48 text-white/[0.05]" strokeWidth={1} />
            <p className="relative text-xs font-semibold tracking-[0.18em] text-gold">ΣΤΑΣΗ {active + 1}</p>
            <h3 className="relative mt-1 text-2xl sm:text-3xl">{stop.title}: {stop.sub}</h3>
            <p className="relative mt-4 text-lg text-white/85">{stop.text}</p>
            <ul className="relative mt-5 space-y-3">
              {stop.points.map((p, i) => (
                <motion.li key={p} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.1 }} className="flex items-start gap-3 text-white/90">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-navy"><Check className="h-4 w-4" strokeWidth={3} /></span>{p}
                </motion.li>
              ))}
            </ul>
            <div className="relative mt-7 flex gap-3">
              <button type="button" disabled={active === 0} onClick={() => setActive((a) => a - 1)} className="rounded-full border border-white/30 px-5 py-2 text-sm font-semibold transition-colors hover:bg-white/10 disabled:opacity-30">Προηγούμενη</button>
              <button type="button" disabled={active === n - 1} onClick={() => setActive((a) => a + 1)} className="rounded-full bg-gold px-5 py-2 text-sm font-semibold text-navy transition-colors hover:bg-gold-dark disabled:opacity-40">Επόμενη στάση</button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
