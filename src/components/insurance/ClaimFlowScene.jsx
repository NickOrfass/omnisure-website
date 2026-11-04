import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, FileText, Headset } from "lucide-react";
import { cn } from "@/lib/utils";

const NODES = [
  { icon: Camera, title: "Καταγράφετε", text: "Φωτογραφίες και στοιχεία του περιστατικού" },
  { icon: FileText, title: "Αναγγέλλουμε", text: "Δικαιολογητικά και δήλωση στην εταιρεία" },
  { icon: Headset, title: "Καθοδηγούμε", text: "Επικοινωνία μέχρι να ολοκληρωθεί η υπόθεση" },
];

// Διακοσμητική ροή τριών βημάτων με κινούμενο «σήμα» που περνά από κάθε βήμα.
export default function ClaimFlowScene() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(reduce ? NODES.length - 1 : 0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % NODES.length), 1800);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div aria-hidden="true" className="relative rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur sm:p-8">
      <ol className="relative space-y-6">
        <span className="absolute left-7 top-7 h-[calc(100%-3.5rem)] w-px bg-white/15" />
        <motion.span className="absolute left-7 top-7 w-px bg-gold" initial={false} animate={{ height: `${(active / (NODES.length - 1)) * (100)}%` }} style={{ maxHeight: "calc(100% - 3.5rem)" }} transition={{ duration: 0.7, ease: "easeInOut" }} />
        {NODES.map((n, i) => {
          const Icon = n.icon;
          const on = i <= active;
          const current = i === active;
          return (
            <li key={n.title} className="relative flex items-center gap-5">
              <motion.span animate={current && !reduce ? { scale: [1, 1.12, 1] } : { scale: 1 }} transition={{ duration: 0.9 }} className={cn("relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-colors duration-500", on ? "bg-gold text-navy" : "bg-white/10 text-white/60")}>
                <Icon className="h-6 w-6" strokeWidth={1.75} />
                {current && !reduce && <motion.span className="absolute inset-0 rounded-2xl border-2 border-gold" initial={{ opacity: 0.8, scale: 1 }} animate={{ opacity: 0, scale: 1.5 }} transition={{ duration: 1.3, repeat: Infinity }} />}
              </motion.span>
              <div className={cn("transition-opacity duration-500", on ? "opacity-100" : "opacity-50")}>
                <p className="font-heading text-xl text-white">{n.title}</p>
                <p className="text-sm text-white/70">{n.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
