import { useState } from "react";
import { motion } from "framer-motion";
import { CircleCheck, CircleX, Info, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const STATE = {
  yes: { Icon: CircleCheck, cls: "bg-gold text-navy" },
  maybe: { Icon: Minus, cls: "bg-gold-light text-navy" },
  no: { Icon: CircleX, cls: "bg-navy text-white" },
};

// Εναλλαγή «Μόνο ΕΚΑΑ» / «Ταξιδιωτική ασφάλιση». Η ΕΚΑΑ δεν υποκαθιστά την ταξιδιωτική ασφάλιση.
export default function EkaaCompare({ ekaa }) {
  const [tab, setTab] = useState("ekaa");

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-9">
      <div role="tablist" className="flex gap-1.5 rounded-full border border-border bg-canvas p-1.5">
        {ekaa.tabs.map((t) => {
          const on = t.id === tab;
          return (
            <button key={t.id} role="tab" aria-selected={on} onClick={() => setTab(t.id)} className={cn("relative flex-1 rounded-full px-3 py-2.5 text-sm font-semibold transition-colors", on ? "text-white" : "text-navy")}>
              {on && <motion.span layoutId="ekaa-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-navy" />}
              <span className="relative">{t.label}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-6 space-y-3">
        {ekaa.rows.map((r) => {
          const v = r[tab];
          const { Icon, cls } = STATE[v];
          return (
            <li key={r.k} className="flex flex-col items-start gap-3 rounded-2xl border border-border bg-canvas px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <span className="min-w-0 font-semibold text-navy">{r.k}</span>
              <motion.span key={tab + v} initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 400, damping: 18 }} className={cn("inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold sm:text-sm", cls)}>
                <Icon className="h-4 w-4" /> {ekaa.legend[v]}
              </motion.span>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 flex items-start gap-2 text-sm text-steel"><Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />{ekaa.note}</p>
    </div>
  );
}
