import { useState } from "react";
import { motion } from "framer-motion";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Τέσσερα πάνελ που ανοίγουν σαν ακορντεόν: οριζόντια σε μεγάλες οθόνες, κάθετα σε μικρές.
export default function WhoPanels({ items }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-3 lg:h-[360px] lg:flex-row">
      {items.map((it, i) => {
        const on = i === active;
        const Icon = iconFor(it.icon);
        return (
          <motion.button
            key={it.id}
            type="button"
            layout
            aria-expanded={on}
            onClick={() => setActive(i)}
            onMouseEnter={() => window.matchMedia("(hover: hover) and (min-width: 1024px)").matches && setActive(i)}
            transition={{ layout: { type: "spring", stiffness: 220, damping: 28 } }}
            className={cn("relative overflow-hidden rounded-3xl p-6 text-left transition-colors duration-500 lg:flex-1", on ? "bg-navy text-white shadow-soft-lg lg:flex-[3]" : "border border-border bg-white text-navy hover:border-gold/60")}
          >
            <span className={cn("flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-colors duration-500", on ? "bg-gold text-navy" : "bg-gold-light text-navy")}><Icon className="h-7 w-7" strokeWidth={1.75} /></span>
            <h3 className={cn("mt-4 text-xl leading-snug", on ? "text-white" : "text-navy")}>{it.title}</h3>
            <motion.p initial={false} animate={{ opacity: on ? 1 : 0, height: on ? "auto" : 0 }} transition={{ duration: 0.35 }} className="overflow-hidden text-white/85 lg:max-w-md">
              <span className="mt-3 block">{it.text}</span>
            </motion.p>
            <span aria-hidden="true" className={cn("absolute -bottom-6 -right-4 font-heading text-[9rem] leading-none transition-colors duration-500", on ? "text-white/[0.06]" : "text-navy/[0.04]")}>{i + 1}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
