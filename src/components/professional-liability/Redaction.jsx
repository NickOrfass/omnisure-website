import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

// Δύο νέα στοιχεία: (1) «λογοκριμένη» λίστα εξαιρέσεων με μαύρες λωρίδες που αποκαλύπτονται με πάτημα, και (2) μια
// σύμβαση όπου δύο ρήτρες διαγράφονται με κόκκινο μαρκαδόρο που σχεδιάζεται καθώς φτάνετε στο πάνελ.
const SCRIBBLE = "M4 12 C60 4 120 20 190 8 S300 18 396 8";

export default function Redaction({ excl }) {
  const [open, setOpen] = useState([]);
  const all = open.length === excl.items.length;
  const toggle = (i) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));

  return (
    <div className="grid items-stretch gap-5 md:grid-cols-2">
      <div className="flex h-full flex-col rounded-3xl bg-[#fbf7ee] p-6 shadow-soft-lg">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold tracking-[0.16em] text-navy/60">{excl.listTitle.toUpperCase()}</p>
          <button type="button" onClick={() => setOpen(all ? [] : excl.items.map((_, i) => i))} className="inline-flex items-center gap-1.5 rounded-full border border-navy/20 px-3 py-1 text-xs font-semibold text-navy transition-colors hover:border-gold hover:bg-gold-light">
            {all ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}{all ? "Απόκρυψη" : "Αποκάλυψη όλων"}
          </button>
        </div>
        <ul className="mt-3 flex flex-1 flex-col justify-between">
          {excl.items.map((t, i) => {
            const on = open.includes(i);
            return (
              <li key={t} className="border-b border-dashed border-navy/20 last:border-b-0">
                <button type="button" onClick={() => toggle(i)} aria-pressed={on} className="relative block w-full overflow-hidden py-3.5 text-left">
                  <span className={cn("block font-heading text-[1.02rem] leading-snug text-navy transition-opacity", on ? "opacity-100" : "opacity-90")}>{t}</span>
                  <motion.span aria-hidden="true" className="absolute inset-y-2 left-0 right-0 flex items-center justify-end rounded-sm bg-navy pr-3 text-[0.6rem] font-bold tracking-[0.2em] text-white/45" initial={false} animate={{ scaleX: on ? 0 : 1 }} style={{ transformOrigin: "100% 50%" }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>ΕΞΑΙΡΕΣΗ {i + 1}</motion.span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-soft-lg">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold-dark">{excl.contractLabel.toUpperCase()}</p>
        <p className="mt-2 font-heading text-xl text-navy">{excl.contractTitle}</p>
        <div className="mt-4 space-y-3">
          {[78, 94].map((w, i) => <span key={i} className="block h-2 rounded-full bg-navy/10" style={{ width: `${w}%` }} />)}
          {excl.flags.map((f, i) => (
            <div key={f} className="relative py-1.5">
              <p className="font-heading text-[1.02rem] text-navy/80">{f}</p>
              <svg viewBox="0 0 400 20" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-1/2 h-4 w-full -translate-y-1/2" aria-hidden="true">
                <motion.path d={SCRIBBLE} fill="none" stroke="#dc2626" strokeOpacity="0.85" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay: 0.5 + i * 0.7, ease: "easeInOut" }} />
              </svg>
            </div>
          ))}
          {[64, 86, 42].map((w, i) => <span key={`b${i}`} className="block h-2 rounded-full bg-navy/10" style={{ width: `${w}%` }} />)}
        </div>
        <p className="mt-auto border-t border-border pt-4 text-sm text-steel">{excl.contractText}</p>
      </div>
    </div>
  );
}
