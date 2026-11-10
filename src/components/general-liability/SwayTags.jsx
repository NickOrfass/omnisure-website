import { motion, useReducedMotion } from "framer-motion";

// Πέντε ετικέτες που κρέμονται από μια ράγα με κορδόνι και λικνίζονται σαν εκκρεμές, με διαφορετική φάση η καθεμία. Στο
// hover (ή πάτημα) η ετικέτα «σταματά» και τονίζεται. Όλες έχουν το ίδιο ύψος.
export default function SwayTags({ excl }) {
  const reduce = useReducedMotion();
  return (
    <div>
      <p className="mb-2 text-sm text-white/70">{excl.hint}</p>
      <div className="relative">
                <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
          {excl.tags.map((t, i) => (
            <li key={t.title} className="relative flex justify-center pt-2">
              <span aria-hidden="true" className="absolute -inset-x-2 top-0 h-1 rounded-full bg-white/30" />
              <motion.div
                className="group flex h-full w-full max-w-[12rem] origin-top flex-col items-center"
                style={{ transformOrigin: "50% 0%" }}
                animate={reduce ? undefined : { rotate: [-2.5, 2.5, -2.5] }}
                whileHover={{ rotate: 0, scale: 1.04 }}
                whileTap={{ rotate: 0, scale: 1.04 }}
                transition={{ repeat: Infinity, duration: 4.2 + (i % 3) * 0.5, delay: i * 0.35, ease: "easeInOut" }}
              >
                <span aria-hidden="true" className="h-9 w-0.5 bg-white/60" />
                <span className="relative flex w-full flex-1 flex-col sm:min-h-[13rem] rounded-2xl bg-white p-4 text-navy shadow-soft-lg transition-colors group-hover:bg-gold-light">
                  <span aria-hidden="true" className="absolute left-1/2 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-navy" />
                  <span className="mt-5 font-heading text-[0.95rem] leading-snug sm:text-base">{t.title}</span>
                  <span className="mt-2 text-[0.72rem] leading-snug text-steel sm:text-xs">{t.text}</span>
                </span>
              </motion.div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
