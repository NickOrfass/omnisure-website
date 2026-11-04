import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CircleCheck, CircleX, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

function Row({ label, yes }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-canvas px-5 py-4">
      <span className="font-semibold text-navy">{label}</span>
      <motion.span key={String(yes)} initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 400, damping: 18 }} className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold", yes ? "bg-gold text-navy" : "bg-navy text-white")}>
        {yes ? <CircleCheck className="h-4 w-4" /> : <CircleX className="h-4 w-4" />} {yes ? "Περιλαμβάνεται" : "Δεν περιλαμβάνεται"}
      </motion.span>
    </div>
  );
}

// Εναλλαγή «ασθένεια και ατύχημα» / «μόνο ατύχημα», ώστε να φαίνεται η διαφορά ανάμεσα σε δύο τύπους παροχής.
export default function ScenarioToggle({ scenario }) {
  const [id, setId] = useState("both");
  const opt = scenario.options.find((o) => o.id === id);

  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-9">
        <div role="tablist" className="flex gap-1.5 rounded-full border border-border bg-canvas p-1.5">
          {scenario.options.map((o) => {
            const on = o.id === id;
            return (
              <button key={o.id} role="tab" aria-selected={on} onClick={() => setId(o.id)} className={cn("relative flex-1 rounded-full px-3 py-2.5 text-sm font-semibold transition-colors", on ? "text-white" : "text-navy")}>
                {on && <motion.span layoutId="scenario-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-navy" />}
                <span className="relative">{o.title}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-6 space-y-3">
          <Row label={scenario.illnessLabel} yes={opt.illness} />
          <Row label={scenario.accidentLabel} yes={opt.accident} />
        </div>
        <p className="mt-5 text-sm text-steel">{scenario.link.before} <Link to={scenario.link.to} className="font-semibold text-navy underline decoration-gold underline-offset-4">{scenario.link.text}</Link>.</p>
      </div>

      <div className="relative overflow-hidden rounded-3xl bg-navy p-7 text-white shadow-soft-lg sm:p-9">
        <ShieldAlert aria-hidden="true" className="pointer-events-none absolute -bottom-6 -right-4 h-48 w-48 text-white/[0.05]" strokeWidth={1} />
        <p className="relative font-heading text-2xl">{scenario.limitsTitle}</p>
        <p className="relative mt-4 text-white/85">{scenario.limits}</p>
      </div>
    </div>
  );
}
