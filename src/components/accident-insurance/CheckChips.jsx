import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Μέθοδος: ευθεία λίστα-ευρετήριο με εικονίδιο και τίτλο, σε δύο στήλες και με διαχωριστικές γραμμές (όχι κάψουλες).
// Η επιλεγμένη γραμμή παίρνει χρυσή λωρίδα αριστερά και η εξήγηση εμφανίζεται από κάτω σε μία γραμμή.
export default function CheckChips({ checks }) {
  const [sel, setSel] = useState(0);
  const cur = checks.items[sel];

  return (
    <div>
      <p className="mb-2 text-sm text-white/70">{checks.hint}</p>
      <ul className="grid auto-rows-fr border-t border-white/15 sm:grid-cols-2 sm:gap-x-6">
        {checks.items.map((it, i) => {
          const I = iconFor(it.icon);
          const on = i === sel;
          return (
            <li key={it.title} className={cn("flex", i === checks.items.length - 1 && "sm:col-span-2")}>
              <button type="button" onClick={() => setSel(i)} aria-pressed={on} className={cn("group relative flex h-full min-h-[3.4rem] w-full items-center gap-3 border-b border-white/15 px-3 py-3 text-left transition-colors", on ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/5 hover:text-white")}>
                {on && <motion.span layoutId="check-bar" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-y-0 left-0 w-1 bg-gold" />}
                <I className={cn("h-5 w-5 shrink-0 transition-colors", on ? "text-gold" : "text-white/60 group-hover:text-gold")} strokeWidth={1.75} />
                <span className="flex-1 text-sm font-semibold leading-snug">{it.title}</span>
                <ChevronRight className={cn("h-4 w-4 shrink-0 transition-all", on ? "translate-x-0 text-gold" : "-translate-x-1 text-transparent group-hover:translate-x-0 group-hover:text-white/50")} />
              </button>
            </li>
          );
        })}
      </ul>

      <AnimatePresence mode="wait">
        <motion.p key={cur.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mt-4 border-l-2 border-gold pl-4 text-[0.95rem] leading-snug text-white/90">{cur.text}</motion.p>
      </AnimatePresence>
    </div>
  );
}
