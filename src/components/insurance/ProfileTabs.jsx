import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { iconFor } from "./icons";
import { cn } from "@/lib/utils";

// Επιλογή «ποιος είστε»: τρεις καρτέλες με εξατομικευμένο κείμενο και σημεία προσοχής.
export default function ProfileTabs({ items }) {
  const [active, setActive] = useState(0);
  const item = items[active];
  const Icon = iconFor(item.icon);

  return (
    <div className="mx-auto max-w-4xl">
      <div role="tablist" className="mx-auto flex max-w-lg gap-1.5 rounded-full border border-border bg-white p-1.5 shadow-soft">
        {items.map((p, i) => {
          const on = i === active;
          return (
            <button key={p.id} role="tab" aria-selected={on} onClick={() => setActive(i)} className={cn("relative flex-1 rounded-full px-3 py-2.5 text-sm font-semibold transition-colors sm:px-5", on ? "text-white" : "text-navy hover:bg-canvas")}>
              {on && <motion.span layoutId="profile-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-navy" />}
              <span className="relative">{p.title}</span>
            </button>
          );
        })}
      </div>

      <div className="relative mt-8 overflow-hidden rounded-3xl border border-border bg-white p-7 shadow-soft sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div key={item.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.28 }} className="grid items-start gap-6 sm:grid-cols-[auto_1fr]">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold text-navy"><Icon className="h-8 w-8" strokeWidth={1.75} /></span>
            <div>
              <h3 className="text-2xl text-navy sm:text-3xl">{item.title}</h3>
              <p className="mt-3 text-lg text-steel">{item.text}</p>
              <ul className="mt-5 space-y-3">
                {item.points.map((pt, i) => (
                  <motion.li key={pt} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.1 }} className="flex items-start gap-3 text-navy">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-light"><Check className="h-4 w-4" /></span>{pt}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
