import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Η υπασφάλιση με τρεις μπάρες: η αξία που απαιτεί το συμβόλαιο, το ασφαλισμένο ποσό και η αποζημίωση σε μερική ζημιά.
// Στο «Υπασφάλιση» το ποσό είναι μικρότερο και, με αναλογικό όρο, μικραίνει και η αποζημίωση. Χωρίς ποσά.
function Bar({ label, pct, tone }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-semibold tracking-wide text-steel">{label}</p>
      <div className="h-6 overflow-hidden rounded-full bg-navy/[0.07]">
        <motion.div className={cn("h-full rounded-full", tone)} initial={false} animate={{ width: `${pct}%` }} transition={{ type: "spring", stiffness: 140, damping: 20 }} />
      </div>
    </div>
  );
}

export default function UnderInsurance({ under }) {
  const [id, setId] = useState("ok");
  const m = under.modes.find((x) => x.id === id);

  return (
    <div className="rounded-3xl border border-border bg-white p-5 shadow-soft sm:p-6">
      <div role="tablist" className="grid grid-cols-2 gap-1 rounded-full bg-canvas p-1">
        {under.modes.map((x) => {
          const on = x.id === id;
          return (
            <button key={x.id} role="tab" aria-selected={on} onClick={() => setId(x.id)} className={cn("relative rounded-full px-2 py-2.5 text-[0.82rem] font-semibold transition-colors sm:text-sm", on ? "text-white" : "text-navy hover:text-gold-dark")}>
              {on && <motion.span layoutId="under-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-navy" />}
              <span className="relative">{x.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 space-y-4">
        <Bar label={under.required} pct={100} tone="bg-navy/40" />
        <Bar label={under.insured} pct={m.insured} tone="bg-navy" />
        <Bar label={under.result} pct={m.result} tone="bg-gold" />
      </div>

      <AnimatePresence mode="wait">
        <motion.p key={m.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mt-5 min-h-[3rem] text-sm font-medium text-navy">{m.text}</motion.p>
      </AnimatePresence>
      <p className="mt-2 border-t border-border pt-3 text-xs text-steel">{under.note}</p>
    </div>
  );
}
