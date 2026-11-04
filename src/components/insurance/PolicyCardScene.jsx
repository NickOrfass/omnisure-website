import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, FileCheck2 } from "lucide-react";
import { iconFor } from "./icons";
import { cn } from "@/lib/utils";

// Διακοσμητική «κάρτα προσφοράς» που τσεκάρει τα βήματα με τη σειρά. Δεν χρειάζεται αρχείο εικόνας.
export default function PolicyCardScene({ icon, title, rows }) {
  const reduce = useReducedMotion();
  const Icon = iconFor(icon);
  const [done, setDone] = useState(reduce ? rows.length : 0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setDone((d) => (d >= rows.length + 1 ? 0 : d + 1)), 1100);
    return () => clearInterval(id);
  }, [reduce, rows.length]);

  const complete = done >= rows.length;

  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-4 rounded-[32px] bg-gold/15 blur-2xl" />
      <motion.div animate={reduce ? undefined : { y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }} className="relative rounded-3xl bg-navy p-7 text-white shadow-soft-lg">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-navy"><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
          <div><p className="text-xs tracking-[0.18em] text-gold">ΠΡΟΣΦΟΡΑ</p><p className="font-heading text-xl">{title}</p></div>
        </div>

        <ul className="mt-6 space-y-3">
          {rows.map((r, i) => {
            const on = i < done;
            return (
              <li key={r} className={cn("flex items-center gap-3 rounded-xl px-4 py-3 transition-colors duration-500", on ? "bg-white/15" : "bg-white/5")}>
                <span className={cn("flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-500", on ? "border-gold bg-gold text-navy" : "border-white/25")}>
                  <motion.span initial={false} animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}><Check className="h-4 w-4" strokeWidth={3} /></motion.span>
                </span>
                <span className={cn("transition-colors duration-500", on ? "text-white" : "text-white/50")}>{r}</span>
              </li>
            );
          })}
        </ul>

        <motion.div initial={false} animate={{ opacity: complete ? 1 : 0.35, y: complete ? 0 : 4 }} className="mt-6 flex items-center gap-2 text-sm text-gold">
          <FileCheck2 className="h-5 w-5" /> Η προσφορά είναι έτοιμη για να τη συζητήσουμε
        </motion.div>
      </motion.div>
    </div>
  );
}
