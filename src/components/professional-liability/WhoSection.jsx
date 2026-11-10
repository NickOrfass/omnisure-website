import { motion } from "framer-motion";
import { iconFor } from "@/components/insurance/icons";

// Εκδοτική τυπογραφία αντί για κάρτες: οι ειδικότητες γράφονται σε μεγάλα γράμματα, χωρισμένες με χρυσούς ρόμβους.
// Κάθε λέξη «ανεβαίνει» μέσα από μάσκα όταν φτάνετε και, στο hover, οι υπόλοιπες χαμηλώνουν και η λέξη παίρνει χρυσή
// υπογράμμιση. Από κάτω, τέσσερις στήλες για το τι κάνετε στην πράξη.
export function ProfessionWords({ professions }) {
  return (
    <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-3 sm:gap-x-7 sm:gap-y-4 [&:hover_li.word:not(:hover)]:opacity-35">
      {professions.map((p, i) => {
        const last = i === professions.length - 1;
        const health = p.label === "Επαγγελματίες υγείας";
        return (
          <li key={p.label} className="flex items-baseline gap-x-5 sm:gap-x-7">
            <span className="word group relative cursor-default overflow-hidden pb-1 transition-opacity duration-300">
              <motion.span className="inline-block font-heading text-[1.7rem] leading-tight text-navy sm:text-5xl" initial={{ y: "105%" }} whileInView={{ y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}>
                {p.label}
              </motion.span>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
            </span>
            {health && <span className="self-center rounded-full border border-gold/60 bg-gold-light px-3 py-1 text-[0.65rem] font-bold tracking-[0.12em] text-navy">ΕΞΕΙΔΙΚΕΥΜΕΝΑ ΠΡΟΓΡΑΜΜΑΤΑ</span>}
            {!last && <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rotate-45 self-center bg-gold" />}
          </li>
        );
      })}
    </ul>
  );
}

export function WorkColumns({ who }) {
  return (
    <div>
      <p className="font-heading text-xl text-navy sm:text-2xl">{who.workTitle}</p>
      <ul className="mt-6 grid border-t border-navy/20 sm:grid-cols-2 lg:grid-cols-4">
        {who.work.map((w, i) => {
          const Icon = iconFor(w.icon);
          return (
            <motion.li key={w.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: i * 0.1, duration: 0.5 }} className="group relative border-b border-navy/20 py-6 sm:px-5 sm:first:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:[&:nth-child(4n+1)]:pl-0">
              <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100 sm:inset-x-5 sm:group-first:inset-x-0 sm:group-first:left-0" aria-hidden="true" />
              <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-navy/20 text-navy transition-colors duration-300 group-hover:border-gold group-hover:bg-gold"><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
              <p className="mt-4 font-heading text-xl text-navy">{w.label}</p>
              <p className="mt-1 text-sm text-steel">Αν {w.ask}</p>
            </motion.li>
          );
        })}
      </ul>
      <p className="mt-6 border-l-2 border-gold pl-4 text-steel">{who.workNote}</p>
    </div>
  );
}
