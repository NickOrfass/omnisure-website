import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";

// Η πορεία μιας απαίτησης γραμμένη ως ενιαία πρόταση, και μια καθαρή λίστα με όσα μπορεί να καλύπτονται. Κάθε γραμμή έχει
// σταθερή στήλη για το εικονίδιο, ώστε όλα τα κείμενα να ξεκινούν στην ίδια θέση. Στο hover το εικονίδιο γεμίζει χρυσό.
export function ClaimPath({ flow }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-heading text-lg text-navy sm:text-xl">
      {flow.map((s, i) => (
        <motion.span key={s.title} className="flex items-center gap-3" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2, duration: 0.5 }}>
          {i > 0 && <ArrowRight className="h-4 w-4 text-gold-dark" />}
          <span className={i === flow.length - 1 ? "text-gold-dark" : ""}>{s.title}</span>
        </motion.span>
      ))}
    </p>
  );
}

export function CoverList({ title, items }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.16em] text-gold-dark">{title.toUpperCase()}</p>
      <ul className="mt-3 border-t border-navy/20">
        {items.map((it, i) => {
          const Icon = iconFor(it.icon);
          return (
            <motion.li key={it.text} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: i * 0.1, duration: 0.45 }} className="group grid grid-cols-[3rem_1fr] items-center gap-x-4 border-b border-navy/20 py-5 transition-colors hover:bg-white/60 sm:grid-cols-[3rem_1fr_auto]">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-navy/20 text-navy transition-colors duration-300 group-hover:border-gold group-hover:bg-gold"><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
              <div>
                <p className="font-heading text-[1.12rem] leading-snug text-navy sm:text-xl">{it.text}</p>
                {it.tag && <span className="mt-2 inline-block rounded-full border border-gold/60 bg-gold-light px-3 py-0.5 text-[0.65rem] font-bold tracking-[0.14em] text-navy">{it.tag.toUpperCase()}</span>}
              </div>
              <span aria-hidden="true" className="hidden font-heading text-3xl text-navy/15 transition-colors duration-300 group-hover:text-gold sm:block">{String(i + 1).padStart(2, "0")}</span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
