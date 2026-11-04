import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { cn, upperNoTones } from "@/lib/utils";

// Πέντε κάρτες σαν σελίδες διαβατηρίου: πατάτε και σφραγίζονται. Δεν αποθηκεύει ούτε στέλνει τίποτα.
export default function StampCards({ checks }) {
  const [done, setDone] = useState([]);
  const toggle = (i) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
  const all = done.length === checks.items.length;

  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {checks.items.map((c, i) => {
          const Icon = iconFor(c.icon);
          const on = done.includes(i);
          return (
            <li key={c.title} className={cn(i === 3 && "lg:col-start-1", "h-full")}>
              <button type="button" aria-pressed={on} onClick={() => toggle(i)} className={cn("group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border p-6 text-left transition-all duration-300", on ? "border-gold bg-white shadow-soft-lg" : "border-border bg-white shadow-soft hover:-translate-y-1 hover:border-gold/60")}>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
                <h3 className="mt-4 text-xl text-navy">{c.title}</h3>
                <p className="mt-2 flex-1 text-steel">{c.text}</p>
                <motion.span aria-hidden="true" initial={false} animate={on ? { opacity: 1, scale: 1, rotate: -12 } : { opacity: 0, scale: 1.8, rotate: -24 }} transition={{ type: "spring", stiffness: 340, damping: 16 }} className="pointer-events-none absolute right-4 top-4 rounded-lg border-[3px] border-gold px-3 py-1 text-xs font-extrabold tracking-[0.18em] text-gold-dark">
                  {upperNoTones(checks.stamp)}
                </motion.span>
                <span className="mt-4 text-xs font-semibold text-gold-dark">{on ? "Πατήστε για να αναιρέσετε" : "Πατήστε για σφραγίδα"}</span>
              </button>
            </li>
          );
        })}
        <li className="flex h-full">
          <div className="flex w-full flex-col justify-center rounded-3xl bg-navy p-6 text-white shadow-soft-lg">
            <p className="font-heading text-3xl text-gold">{done.length}/{checks.items.length}</p>
            <p className="mt-2 text-sm text-white/80">σημεία ελεγμένα</p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/15"><motion.div className="h-full bg-gold" initial={false} animate={{ width: `${(done.length / checks.items.length) * 100}%` }} transition={{ duration: 0.4 }} /></div>
          </div>
        </li>
      </ul>

      <motion.div initial={false} animate={{ opacity: all ? 1 : 0, height: all ? "auto" : 0 }} className="overflow-hidden">
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy p-5 text-white sm:p-6">
          <p className="max-w-xl font-heading text-xl">{checks.done}</p>
          <Link to="/contact" tabIndex={all ? 0 : -1} className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-navy transition-all hover:bg-gold-dark">Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
        </div>
      </motion.div>

      <p className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-gold/40 bg-white p-5 text-steel shadow-soft"><Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />{checks.warn}</p>
    </div>
  );
}
