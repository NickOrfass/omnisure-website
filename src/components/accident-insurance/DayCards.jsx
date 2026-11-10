import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";

// Έξι κάρτες με όλο το περιεχόμενο ορατό, χωρίς κλικ. Μπαίνουν η μία μετά την άλλη, και στο hover η κάρτα
// ανεβαίνει, το εικονίδιο γέρνει και η χρυσή λωρίδα γεμίζει.
export default function DayCards({ day }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {day.items.map((it, i) => {
        const Icon = iconFor(it.icon);
        return (
          <motion.li
            key={it.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
            className="group relative flex min-w-0 flex-col overflow-hidden rounded-3xl border border-border bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-soft-lg"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-[0.28] bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100" />
            <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-4 select-none font-heading text-[7rem] leading-none text-navy/[0.045]">{String(i + 1).padStart(2, "0")}</span>

            <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-gold shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
              <Icon className="h-8 w-8" strokeWidth={1.6} />
              <span aria-hidden="true" className="absolute -inset-1.5 rounded-[1.25rem] border border-gold/30 transition-all duration-500 group-hover:-inset-2.5 group-hover:border-gold/60" />
            </span>

            <h3 className="relative mt-6 text-xl text-navy">{it.label}</h3>
            <p className="relative mt-2 flex-1 text-steel">{it.text}</p>

            <div className="relative mt-5 border-t border-dashed border-border pt-4">
              <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-gold-dark">{day.mention.toUpperCase()}</p>
              <ul className="mt-3 space-y-2">
                {it.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm font-medium text-navy">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold text-navy"><Check className="h-3 w-3" strokeWidth={3.5} /></span>{p}
                  </li>
                ))}
              </ul>
            </div>
          </motion.li>
        );
      })}
    </ul>
  );
}
