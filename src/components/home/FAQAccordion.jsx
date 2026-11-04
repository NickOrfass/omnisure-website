import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export default function FAQAccordion({ items }) {
  const [open, setOpen] = useState(0);

  return (
    <LayoutGroup>
      <div className="divide-y divide-border rounded-2xl border border-border bg-white shadow-soft">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <motion.div layout key={i} transition={{ layout: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }} className="group">
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-start gap-4 px-6 py-6 text-left"
                aria-expanded={isOpen}
              >
                <span
                  className={cn(
                    "w-9 shrink-0 font-display text-2xl leading-none transition-colors duration-300",
                    isOpen ? "text-gold" : "text-navy/15 group-hover:text-gold/50"
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 pt-0.5 text-lg font-medium text-navy">{item.q}</span>
                <span
                  className={cn(
                    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                    isOpen ? "rotate-45 bg-gold text-navy" : "bg-canvas text-navy"
                  )}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="ml-[3.25rem] mr-6 pb-6 text-steel">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
