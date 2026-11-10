import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// «Λίστα ελέγχου» πριν την ασφάλιση: έξι κάρτες που τσεκάρετε όταν τις έχετε ελέγξει. Η μπάρα προόδου γεμίζει και, όταν
// ελεγχθούν όλες, εμφανίζεται το κλείσιμο της ενότητας. Δεν αποθηκεύεται τίποτα.
export default function BoatAttention({ attention }) {
  const [done, setDone] = useState([]);
  const toggle = (i) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
  const n = attention.items.length;
  const pct = (done.length / n) * 100;
  return (
    <div>
      <div className="mb-6 flex items-center gap-4">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-navy/10">
          <motion.div className="h-full rounded-full bg-gold" initial={false} animate={{ width: pct + "%" }} transition={{ duration: 0.5, ease: "easeOut" }} />
        </div>
        <span className="rounded-full bg-gold-light px-3 py-1 text-xs font-bold text-gold-dark" aria-live="polite">{done.length}/{n}</span>
      </div>

      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {attention.items.map((it, i) => {
          const Icon = iconFor(it.icon);
          const on = done.includes(i);
          return (
            <motion.li key={it.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}>
              <button type="button" onClick={() => toggle(i)} aria-pressed={on} className={cn("group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border-2 p-5 text-left transition-all duration-300 sm:p-6", on ? "border-gold bg-gradient-to-br from-gold-light to-white shadow-soft-lg" : "border-border bg-white shadow-soft hover:-translate-y-1 hover:border-gold/60")}>
                <span aria-hidden="true" className="absolute -bottom-3 right-3 font-heading text-7xl leading-none text-navy/5 transition-colors group-hover:text-gold/20">{String(i + 1).padStart(2, "0")}</span>
                <div className="relative flex items-start justify-between gap-3">
                  <span className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300", on ? "bg-gold text-navy" : "bg-navy text-gold")}><Icon className="h-6 w-6" strokeWidth={1.7} /></span>
                  <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300", on ? "scale-110 border-gold bg-gold text-navy" : "border-navy/20 text-transparent")}><Check className="h-4 w-4" strokeWidth={3.5} /></span>
                </div>
                <p className="relative mt-4 font-heading text-lg leading-snug text-navy">{it.title}</p>
                <p className="relative mt-2 text-sm leading-relaxed text-steel">{it.text}</p>
              </button>
            </motion.li>
          );
        })}
      </ul>

      <Reveal className="mt-8">
        <p className={cn("flex items-center gap-3 rounded-2xl border p-5 font-heading text-lg leading-snug transition-colors duration-500", done.length === n ? "border-gold bg-gold text-navy" : "border-gold/50 bg-gold-light text-navy")}>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-gold"><Check className="h-5 w-5" strokeWidth={3} /></span>
          {attention.closing}
        </p>
      </Reveal>
    </div>
  );
}
