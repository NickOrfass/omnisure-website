import { motion } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";

// Κάρτες που σέρνονται οριζόντια στο κινητό (scroll-snap) και γίνονται πλέγμα σε μεγάλες οθόνες.
export default function SituationsCarousel({ situations }) {
  return (
    <div>
      <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
        {situations.items.map((s, i) => {
          const Icon = iconFor(s.icon);
          return (
            <motion.li key={s.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: i * 0.1, duration: 0.5 }} className="group relative w-[78%] shrink-0 snap-center overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-soft-lg sm:w-[44%] lg:w-auto">
              <span aria-hidden="true" className="absolute right-6 top-6 font-heading text-5xl leading-none text-navy/15 transition-colors duration-300 group-hover:text-gold">{String(i + 1).padStart(2, "0")}</span>
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"><Icon className="h-7 w-7" strokeWidth={1.75} /></span>
              <h3 className="relative mt-5 text-xl text-navy">{s.title}</h3>
              <p className="relative mt-2 text-steel">{s.text}</p>
            </motion.li>
          );
        })}
      </ul>
      <p className="mt-2 flex items-center justify-end gap-1.5 text-xs text-steel lg:hidden">Σύρετε για περισσότερα <ArrowRight className="h-3.5 w-3.5" /></p>

      <motion.figure initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-3xl bg-navy p-8 text-white shadow-soft-lg sm:p-12">
        <Quote aria-hidden="true" className="pointer-events-none absolute -right-4 -top-4 h-36 w-36 rotate-180 text-gold/15" strokeWidth={1} />
        <blockquote className="relative font-heading text-2xl leading-snug sm:text-3xl">{situations.quote}</blockquote>
        <p className="relative mt-5 text-lg text-white/80">{situations.quoteMore}</p>
      </motion.figure>
      <p className="mx-auto mt-8 max-w-3xl text-center text-steel">{situations.review}</p>
    </div>
  );
}
