import { motion } from "framer-motion";
import { iconFor } from "@/components/insurance/icons";

// Οριζόντια ροή τεσσάρων βημάτων με γραμμή που σχεδιάζεται καθώς κάνετε scroll.
export default function ClaimsStepper({ steps }) {
  return (
    <div className="relative">
      <motion.span aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1.4, ease: "easeOut" }} style={{ originX: 0 }} className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-gold/60 lg:block" />
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {steps.map((s, i) => {
          const Icon = iconFor(s.icon);
          return (
            <motion.li key={s.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.55, delay: i * 0.15 }} className="group relative text-center sm:text-left lg:text-center">
              <span className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold text-navy shadow-soft-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-6deg] sm:mx-0 lg:mx-auto"><Icon className="h-7 w-7" strokeWidth={1.75} /></span>
              <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-gold">ΒΗΜΑ {i + 1}</p>
              <h3 className="mt-1 text-xl text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-white/70">{s.text}</p>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
