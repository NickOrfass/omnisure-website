import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { iconFor } from "./icons";
import { cn } from "@/lib/utils";

export default function CoverageExplorer({ covers, label = "Καλύψεις" }) {
  const [active, setActive] = useState(0);
  const cover = covers[active];
  const Icon = iconFor(cover.icon);
  const last = covers.length - 1;

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <div role="tablist" aria-label={label} className="grid grid-cols-2 gap-2 lg:col-span-5 lg:flex lg:flex-col lg:gap-2.5">
        {covers.map((c, i) => {
          const I = iconFor(c.icon);
          const on = i === active;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={on}
              aria-controls="cover-panel"
              onClick={() => setActive(i)}
              className={cn(
                "group flex w-full items-center gap-2.5 rounded-2xl border px-3 py-3 text-left transition-all duration-300 sm:gap-3 sm:px-4",
                i === last && covers.length % 2 === 1 && "col-span-2 lg:col-span-1",
                on ? "border-navy bg-navy text-white shadow-soft-lg lg:translate-x-1.5" : "border-border bg-white text-navy hover:-translate-y-0.5 hover:border-gold/60"
              )}
            >
              <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors", on ? "bg-gold text-navy" : "bg-gold-light text-navy")}><I className="h-5 w-5" strokeWidth={1.75} /></span>
              <span className="text-sm font-semibold leading-tight sm:text-base">{c.title}</span>
            </button>
          );
        })}
      </div>

      <div id="cover-panel" role="tabpanel" className="relative flex flex-col overflow-hidden rounded-3xl bg-navy p-7 text-white shadow-soft-lg sm:p-10 lg:col-span-7 lg:min-h-[520px]">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-gold/20" />
        <AnimatePresence mode="wait">
          <motion.div key={cover.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="relative flex flex-1 flex-col">
            <motion.span initial={{ scale: 0.6, rotate: -12 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 14 }} className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold text-navy">
              <Icon className="h-8 w-8" strokeWidth={1.75} />
            </motion.span>
            <h3 className="mt-6 text-2xl sm:text-3xl">{cover.title}</h3>
            <p className="mt-3 text-lg text-white/90">{cover.text}</p>
            <p className="mt-3 text-white/70">{cover.more}</p>
            <p className="mb-8 mt-5 border-l-2 border-gold pl-4 text-sm italic text-white/70">{cover.example}</p>
            <p className="flex items-start gap-3 rounded-xl bg-white/10 p-4 text-sm text-white/90 lg:mt-auto"><AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold" /><span><strong className="text-gold">Πριν αποφασίσετε:</strong> {cover.watch}</span></p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
