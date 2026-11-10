import { useState } from "react";
import { motion } from "framer-motion";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

const TYPE = {
  expenses: { label: "Έξοδα", bar: "bg-navy", badge: "bg-navy text-white" },
  benefit: { label: "Επίδομα", bar: "bg-gold", badge: "bg-gold text-navy" },
  capital: { label: "Κεφάλαιο", bar: "bg-steel", badge: "bg-steel text-white" },
};

// Κάθετη λίστα παροχών με χρωματική ένδειξη ανά είδος (έξοδα, επίδομα, κεφάλαιο). Τα φίλτρα τονίζουν το είδος
// που διαλέγετε και θολώνουν τα υπόλοιπα. Κάθε γραμμή μπαίνει με καθυστέρηση και στο hover μετακινείται λίγο.
export default function BenefitList({ basics }) {
  const [f, setF] = useState("all");

  return (
    <div>
      <div role="tablist" className="mb-5 grid grid-cols-4 gap-1 rounded-full border border-border bg-white p-1 shadow-soft sm:inline-grid sm:grid-cols-[repeat(4,auto)]">
        {basics.filters.map((x) => (
          <button key={x.id} role="tab" aria-selected={f === x.id} onClick={() => setF(x.id)} className={cn("relative min-w-0 rounded-full px-1 py-2 text-[0.74rem] min-[380px]:text-[0.8rem] font-semibold transition-colors sm:px-5 sm:text-sm", f === x.id ? "text-white" : "text-navy hover:text-gold-dark")}>
            {f === x.id && <motion.span layoutId="benefit-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-navy" />}
            <span className="relative">{x.label}</span>
          </button>
        ))}
      </div>

      <ul className="space-y-3">
        {basics.cards.map((c, i) => {
          const Icon = iconFor(c.icon);
          const on = f === "all" || f === c.type;
          const t = TYPE[c.type];
          return (
            <motion.li
              key={c.title}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: on ? 1 : 0.3, x: 0 }}
              animate={{ opacity: on ? 1 : 0.3 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-border bg-white p-4 pl-6 shadow-soft transition-all duration-300 hover:translate-x-1.5 hover:border-gold/60 hover:shadow-soft-lg sm:p-5 sm:pl-7"
            >
              <span aria-hidden="true" className={cn("absolute inset-y-0 left-0 w-1.5", t.bar)} />
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-gold transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-lg text-navy">{c.title}</h3>
                  <span className={cn("rounded-full px-2.5 py-0.5 text-[0.65rem] font-bold tracking-[0.12em]", t.badge)}>{t.label.toUpperCase()}</span>
                </div>
                <p className="mt-1 text-sm text-steel sm:text-base">{c.text}</p>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
