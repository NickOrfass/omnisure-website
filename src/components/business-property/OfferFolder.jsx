import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";

// «Φάκελος προσφοράς»: σκούρη κάρτα με λίστα όσων χρειαζόμαστε. Τσεκάρετε όσα έχετε έτοιμα και η μπάρα γεμίζει.
// Μέσα στην ίδια κάρτα βρίσκεται και το τελικό κουμπί. Δεν αποθηκεύει τίποτα.
export default function OfferFolder({ prepare, cta }) {
  const [done, setDone] = useState([]);
  const n = prepare.items.length;
  const toggle = (i) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
  const core = prepare.items.filter((x) => !x.opt).length;
  const coreDone = prepare.items.every((x, i) => x.opt || done.includes(i));

  return (
    <div className="flex h-full flex-col rounded-3xl bg-navy p-6 text-white shadow-soft-lg sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-navy"><FolderOpen className="h-6 w-6" strokeWidth={1.75} /></span>
        <div>
          <p className="font-heading text-xl">{prepare.title}</p>
          <p className="text-sm text-white/65">{prepare.hint}</p>
        </div>
        <span className="ml-auto rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-gold">{done.length}/{n}</span>
      </div>

      <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/15">
        <motion.div className="h-full rounded-full bg-gold" initial={false} animate={{ width: `${(done.length / n) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
      </div>

      <ul className="mt-5 space-y-2.5">
        {prepare.items.map((it, i) => {
          const on = done.includes(i);
          return (
            <li key={it.t}>
              <button type="button" onClick={() => toggle(i)} aria-pressed={on} className={cn("flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors", on ? "border-gold bg-white/10" : "border-white/15 bg-white/5 hover:border-gold/60")}>
                <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors", on ? "border-gold bg-gold text-navy" : "border-white/35 text-transparent")}><Check className="h-4 w-4" strokeWidth={3.5} /></span>
                <span className="min-w-0 flex-1 text-[0.95rem] font-semibold">{it.t}</span>
                {it.opt && <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-0.5 text-[0.65rem] font-bold tracking-wide text-white/70">{it.opt.toUpperCase()}</span>}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto pt-6">
        <div className="min-h-[1.5rem]" aria-live="polite">
          <AnimatePresence>
            {coreDone && core > 0 && <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-3 text-sm font-semibold text-gold">{prepare.done}</motion.p>}
          </AnimatePresence>
        </div>
        <p className="font-heading text-xl leading-snug">{cta.h2}</p>
        <p className="mt-1 text-sm text-white/70">{cta.p}</p>
        <Link to="/contact" className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark sm:w-auto">{cta.button} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
      </div>
    </div>
  );
}
