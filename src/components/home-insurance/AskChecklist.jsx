import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

// Λίστα ερωτήσεων που ο χρήστης τσεκάρει. Δεν αποθηκεύεται και δεν στέλνεται πουθενά.
export default function AskChecklist({ asks }) {
  const [checked, setChecked] = useState([]);
  const total = asks.items.length;
  const toggle = (i) => setChecked((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]));
  const all = checked.length === total;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center gap-4" aria-live="polite">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-navy/10">
          <motion.div className="h-full rounded-full bg-gold" initial={false} animate={{ width: `${(checked.length / total) * 100}%` }} transition={{ duration: 0.4 }} />
        </div>
        <span className="text-sm font-semibold text-navy">{checked.length} από {total}</span>
      </div>

      <ul className="space-y-3">
        {asks.items.map((q, i) => {
          const on = checked.includes(i);
          return (
            <li key={q}>
              <button type="button" role="checkbox" aria-checked={on} onClick={() => toggle(i)} className={cn("flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5", on ? "border-gold bg-white shadow-soft" : "border-border bg-white hover:-translate-y-0.5 hover:border-gold/60")}>
                <span className={cn("mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300", on ? "border-gold bg-gold text-navy" : "border-navy/25 text-transparent")}>
                  <motion.span initial={false} animate={{ scale: on ? 1 : 0 }} transition={{ type: "spring", stiffness: 500, damping: 16 }}><Check className="h-4 w-4" strokeWidth={3} /></motion.span>
                </span>
                <span className="text-navy">{q}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <motion.div initial={false} animate={{ opacity: all ? 1 : 0, height: all ? "auto" : 0 }} className="overflow-hidden">
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy p-5 text-white sm:p-6">
          <p className="font-heading text-xl">{asks.done}</p>
          <Link to="/contact" tabIndex={all ? 0 : -1} className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-navy transition-all hover:bg-gold-dark">Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
        </div>
      </motion.div>
    </div>
  );
}
