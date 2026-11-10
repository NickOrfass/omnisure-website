import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Anchor, Snowflake } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";

// Τρία ίσα πάνελ ανά τύπο σκάφους. Το εικονίδιο κάθε σκάφους κουνιέται ελαφρά, σαν πάνω στα κύματα, με διαφορετική
// καθυστέρηση. Από κάτω, μια λωρίδα για την περίοδο εκτός χρήσης.
export default function BoatTypes({ types }) {
  const reduce = useReducedMotion();
  return (
    <div>
      <ul className="grid items-stretch gap-5 md:grid-cols-3">
        {types.items.map((t, i) => {
          const Icon = iconFor(t.icon);
          return (
            <motion.li key={t.title} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: i * 0.1 }} className="flex h-full min-w-0 flex-col rounded-3xl border border-border bg-canvas p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-soft-lg">
              <motion.span animate={reduce ? undefined : { y: [0, -5, 0], rotate: [0, -3, 0, 3, 0] }} transition={{ repeat: Infinity, duration: 3.6, delay: i * 0.5, ease: "easeInOut" }} className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold shadow-soft"><Icon className="h-7 w-7" strokeWidth={1.6} /></motion.span>
              <h3 className="mt-5 text-xl text-navy">{t.title}</h3>
              <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-gold-dark">{types.lead.toUpperCase()}</p>
              <ul className="mt-2 space-y-2">
                {t.points.map((p) => <li key={p} className="flex items-start gap-2.5 text-navy"><Anchor className="mt-1 h-3.5 w-3.5 shrink-0 text-gold-dark" />{p}</li>)}
              </ul>
            </motion.li>
          );
        })}
      </ul>

      <div className="mt-6 grid items-center gap-5 rounded-3xl bg-navy p-6 text-white shadow-soft-lg sm:p-8 lg:grid-cols-[auto_1fr] lg:gap-8">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-navy"><Snowflake className="h-7 w-7" strokeWidth={1.75} /></span>
        <div>
          <p className="font-heading text-xl">{types.winter.title}</p>
          <p className="mt-2 text-white/80">{types.winter.text}</p>
          <p className="mt-2 text-white/70">{types.winter.pro}</p>
          <Link to="/insurance-solutions" className="mt-3 inline-block font-semibold text-gold underline decoration-gold/60 underline-offset-4">Όλες οι ασφαλιστικές λύσεις</Link>
        </div>
      </div>
    </div>
  );
}
