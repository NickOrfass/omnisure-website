import { motion } from "framer-motion";
import { Search } from "lucide-react";
import Reveal from "@/components/Reveal";
import { iconFor } from "@/components/insurance/icons";

// Τέσσερα σημεία προσοχής σε κάρτες 2×2. Κάθε κάρτα έχει την εξήγηση και, χωριστά σε χρυσό πλαίσιο, το «τι να ελέγξετε».
// Ο αριθμός μπαίνει σε κύκλο που ζωγραφίζεται όταν η κάρτα εμφανιστεί στην οθόνη.
export default function HealthAttention({ attention }) {
  return (
    <div>
      <ul className="grid gap-5 md:grid-cols-2">
        {attention.items.map((it, i) => {
          const Icon = iconFor(it.icon);
          return (
            <motion.li key={it.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: (i % 2) * 0.1 }} className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg sm:p-7">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              <div className="flex items-center gap-4">
                <span className="relative flex h-14 w-14 shrink-0 items-center justify-center">
                  <svg viewBox="0 0 56 56" className="absolute inset-0 -rotate-90" aria-hidden="true">
                    <circle cx="28" cy="28" r="25" fill="none" stroke="#14305f" strokeOpacity="0.1" strokeWidth="3" />
                    <motion.circle cx="28" cy="28" r="25" fill="none" stroke="#E8A020" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.2 + i * 0.12, ease: "easeOut" }} />
                  </svg>
                  <span className="font-heading text-lg text-navy">{i + 1}</span>
                </span>
                <p className="flex-1 font-heading text-xl leading-snug text-navy">{it.title}</p>
                <Icon className="hidden h-6 w-6 shrink-0 text-gold-dark sm:block" strokeWidth={1.6} />
              </div>
              <p className="mt-4 leading-relaxed text-steel">{it.text}</p>
              {it.note && <p className="mt-3 text-sm leading-relaxed text-steel">{it.note}</p>}
              <div className="mt-auto pt-5">
                <div className="rounded-2xl border border-gold/40 bg-gold-light p-4">
                  <p className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-gold-dark"><Search className="h-3.5 w-3.5" strokeWidth={2.5} />{attention.checkLabel}</p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-navy">{it.check}</p>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ul>
      <Reveal className="mt-8">
        <p className="flex items-center gap-3 rounded-2xl bg-navy p-5 font-heading text-lg leading-snug text-white">
          <span className="h-8 w-1 shrink-0 rounded-full bg-gold" />{attention.closing}
        </p>
      </Reveal>
    </div>
  );
}
