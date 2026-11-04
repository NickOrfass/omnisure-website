import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Κάρτες με διακόπτη, σαν τις πρόσθετες επιλογές ενός πακέτου. Ο διακόπτης ανοίγει τι πρέπει να ελέγξετε.
export default function AddonSwitches({ addons }) {
  const [on, setOn] = useState([]);
  const toggle = (id) => setOn((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {addons.items.map((a) => {
        const Icon = iconFor(a.icon);
        const active = on.includes(a.id);
        return (
          <motion.div key={a.id} layout transition={{ layout: { duration: 0.35 } }} className={cn("flex flex-col rounded-3xl border p-6 transition-colors duration-300", active ? "border-navy bg-navy text-white shadow-soft-lg" : "border-border bg-white text-navy shadow-soft")}>
            <div className="flex items-start justify-between gap-4">
              <span className={cn("flex h-14 w-14 items-center justify-center rounded-2xl transition-colors", active ? "bg-gold text-navy" : "bg-gold-light text-navy")}><Icon className="h-7 w-7" strokeWidth={1.75} /></span>
              <button type="button" role="switch" aria-checked={active} aria-label={a.title} onClick={() => toggle(a.id)} className={cn("relative mt-1 h-8 w-14 shrink-0 rounded-full transition-colors duration-300", active ? "bg-gold" : "bg-navy/20")}>
                <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 30 }} className={cn("absolute top-1 h-6 w-6 rounded-full bg-white shadow", active ? "right-1" : "left-1")} />
              </button>
            </div>
            <h3 className="mt-5 text-xl">{a.title}</h3>
            <p className={cn("mt-2 transition-colors", active ? "text-white/80" : "text-steel")}>{a.text}</p>
            <motion.div initial={false} animate={{ height: active ? "auto" : 0, opacity: active ? 1 : 0 }} transition={{ duration: 0.3 }} className="overflow-hidden" aria-hidden={!active}>
              <p className="mt-4 flex items-start gap-3 rounded-2xl bg-white/10 p-4 text-sm text-white/90"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-navy"><Check className="h-4 w-4" strokeWidth={3} /></span>{a.check}</p>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
