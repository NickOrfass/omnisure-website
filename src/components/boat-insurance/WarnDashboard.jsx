import { motion, useReducedMotion } from "framer-motion";
import { iconFor } from "@/components/insurance/icons";

// Πίνακας οργάνων του σκάφους: τέσσερις ίσες ενδείξεις με κεχριμπαρένια λυχνία «προσοχής» που αναβοσβήνει διαδοχικά.
// Στο hover το διακεκομμένο δαχτυλίδι γύρω από το εικονίδιο γυρίζει. Μικρό ύψος και ίδιο μέγεθος κελιών.
export default function WarnDashboard({ warn }) {
  const reduce = useReducedMotion();
  return (
    <div className="rounded-3xl border border-white/15 bg-[#0f2748] p-3 shadow-soft-lg sm:p-4">
      <ul className="grid auto-rows-fr gap-3 sm:grid-cols-2">
        {warn.items.map((it, i) => {
          const Icon = iconFor(it.icon);
          return (
            <motion.li
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative flex min-w-0 flex-col rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition-colors duration-300 hover:border-gold/60 hover:bg-white/10"
            >
              <span className="absolute right-4 top-4 flex items-center gap-1.5 text-[0.6rem] font-bold tracking-[0.14em] text-[#ffb347]">
                {warn.lamp.toUpperCase()}
                <motion.span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#ffb347]" animate={reduce ? undefined : { opacity: [1, 0.25, 1], boxShadow: ["0 0 10px 2px rgba(255,179,71,0.7)", "0 0 0 0 rgba(255,179,71,0)", "0 0 10px 2px rgba(255,179,71,0.7)"] }} transition={{ repeat: Infinity, duration: 2.4, delay: i * 0.6, ease: "easeInOut" }} />
              </span>
              <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
                <span aria-hidden="true" className="absolute -inset-1.5 rounded-full border-2 border-dashed border-gold/40 transition-transform duration-[1500ms] group-hover:rotate-180" />
              </span>
              <p className="mt-4 text-[0.98rem] font-semibold leading-snug text-white">{it.title}</p>
              <p className="mt-1 text-sm text-white/70">{it.text}</p>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
