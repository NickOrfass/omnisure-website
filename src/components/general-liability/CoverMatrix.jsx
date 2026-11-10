import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Πίνακας «κίνδυνος × κάλυψη». Κάθε γραμμή είναι ένας κίνδυνος και μια χρυσή κουκκίδα δείχνει σε ποια στήλη-κάλυψη ανήκει
// κυρίως. Η επιλεγμένη γραμμή ανοίγει και εξηγεί. Στο κινητό οι στήλες γίνονται ετικέτα μέσα στη γραμμή.
export default function CoverMatrix({ matrix }) {
  const [sel, setSel] = useState(0);
  const cols = matrix.cols;
  const grid = { gridTemplateColumns: `minmax(0, 2.3fr) repeat(${cols.length}, minmax(0, 1fr))` };

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-soft">
      <p className="px-5 pt-5 text-sm font-semibold text-steel sm:px-7 md:hidden">{matrix.hint}</p>

      <div className="hidden items-center gap-2 border-b border-border px-5 py-4 sm:px-7 md:grid" style={grid}>
        <span className="text-sm font-semibold text-steel">{matrix.hint}</span>
        {cols.map((c) => <span key={c.id} className="text-center text-xs font-bold tracking-wide text-navy">{c.label}</span>)}
      </div>

      <ul>
        {matrix.rows.map((r, i) => {
          const Icon = iconFor(r.icon);
          const on = i === sel;
          const col = cols.find((c) => c.id === r.cover);
          return (
            <li key={r.risk} className={cn("border-b border-border transition-colors last:border-b-0", on ? "bg-gold-light/60" : "hover:bg-canvas")}>
              <button type="button" onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} aria-expanded={on} className="grid w-full items-center gap-2 px-5 py-4 text-left sm:px-7 md:[grid-template-columns:var(--cols)]" style={{ "--cols": grid.gridTemplateColumns }}>
                <span className="flex items-center gap-3">
                  <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors", on ? "bg-navy text-gold" : "bg-canvas text-navy")}><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
                  <span className="text-sm font-semibold leading-snug text-navy">{r.risk}</span>
                </span>
                {cols.map((c) => (
                  <span key={c.id} className="hidden justify-center md:flex">
                    {c.id === r.cover ? <motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 380, damping: 16, delay: 0.1 + i * 0.1 }} className={cn("h-4 w-4 rounded-full ring-4", on ? "bg-navy ring-gold" : "bg-gold ring-gold/30")} /> : <span className="h-1.5 w-1.5 rounded-full bg-navy/15" />}
                  </span>
                ))}
                <span className="mt-1 inline-block w-fit rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy md:hidden">{col.label}</span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                    <div className="px-5 pb-5 pl-[4.75rem] text-sm text-steel sm:pl-[5.25rem] sm:pr-7">
                      {r.text}
                      {r.to && <> <Link to={r.to} className="font-semibold text-navy underline decoration-gold underline-offset-4">{r.link}</Link>.</>}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
