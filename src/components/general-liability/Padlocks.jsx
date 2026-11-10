import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Δύο «κλειδωμένες» παροχές. Πατάτε το λουκέτο: το άρμα ανεβαίνει, το λουκέτο ανοίγει και η κάρτα δείχνει ότι την
// παροχή την επιβεβαιώνουμε ξεχωριστά. Ίδιο ύψος και ίδια δομή στις δύο κάρτες.
function Padlock({ open }) {
  return (
    <svg viewBox="0 -16 64 88" className="-mt-1 h-[5.25rem] w-14 shrink-0 overflow-visible" aria-hidden="true">
      <motion.path d="M18 34 V22 a14 14 0 0 1 28 0 V34" fill="none" stroke={open ? "#E8A020" : "#ffffff"} strokeWidth="6" strokeLinecap="round" initial={false} animate={{ y: open ? -9 : 0, rotate: open ? -14 : 0 }} transition={{ type: "spring", stiffness: 260, damping: 16 }} style={{ transformOrigin: "46px 34px", transformBox: "view-box" }} />
      <rect x="10" y="32" width="44" height="34" rx="8" fill={open ? "#E8A020" : "#ffffff"} />
      <circle cx="32" cy="46" r="4.5" fill="#14305f" />
      <rect x="30" y="48" width="4" height="9" rx="2" fill="#14305f" />
    </svg>
  );
}

export default function Padlocks({ special }) {
  const [open, setOpen] = useState([]);
  const toggle = (i) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));

  return (
    <div>
      <p className="mb-4 text-sm font-semibold text-steel">{special.hint}</p>
      <ul className="grid items-stretch gap-5 md:grid-cols-2">
        {special.items.map((it, i) => {
          const Icon = iconFor(it.icon);
          const on = open.includes(i);
          return (
            <li key={it.title} className="flex">
              <button type="button" onClick={() => toggle(i)} aria-pressed={on} className={cn("flex w-full items-start gap-5 rounded-3xl border p-6 text-left transition-colors duration-300", on ? "border-gold bg-white shadow-soft-lg" : "border-navy bg-navy text-white shadow-soft")}>
                <Padlock open={on} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2.5">
                    <Icon className={cn("h-5 w-5", on ? "text-gold-dark" : "text-gold")} strokeWidth={1.75} />
                    <span className={cn("font-heading text-xl", on ? "text-navy" : "text-white")}>{it.title}</span>
                  </span>
                  <span className={cn("mt-2 block text-sm", on ? "text-steel" : "text-white/75")}>{it.text}</span>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={on ? "o" : "l"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className={cn("mt-4 inline-block rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide", on ? "bg-gold text-navy" : "bg-white/10 text-gold")}>
                      {(on ? special.open : special.locked).toUpperCase()}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
