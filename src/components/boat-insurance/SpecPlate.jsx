import { motion } from "framer-motion";

// «Δελτίο σκάφους»: μεταλλική πλάκα με βίδες στις γωνίες. Κάθε στοιχείο που επηρεάζει το κόστος έχει μια ενδεικτική
// λυχνία που ανάβει διαδοχικά, σαν πίνακας οργάνων, όταν η πλάκα φαίνεται. Όλα τα κελιά έχουν το ίδιο ύψος.
export default function SpecPlate({ cost }) {
  return (
    <div className="relative rounded-3xl border-2 border-navy bg-navy p-5 pt-6 text-white shadow-soft-lg sm:p-7 sm:pt-8">
      {["left-3 top-3", "right-3 top-3", "bottom-3 left-3", "bottom-3 right-3"].map((pos) => (
        <span key={pos} aria-hidden="true" className={`absolute ${pos} h-2.5 w-2.5 rounded-full bg-white/25 ring-1 ring-white/20`} />
      ))}
      <p className="text-center text-xs font-bold tracking-[0.3em] text-gold">{cost.plateTitle.toUpperCase()}</p>
      <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {cost.fields.map((f, i) => (
          <li key={f} className="flex min-h-[3.25rem] items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5">
            <motion.span
              aria-hidden="true"
              initial={{ backgroundColor: "rgba(255,255,255,0.2)", boxShadow: "0 0 0 0 rgba(232,160,32,0)" }}
              whileInView={{ backgroundColor: "#E8A020", boxShadow: "0 0 10px 2px rgba(232,160,32,0.55)" }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: 0.2 + i * 0.12, duration: 0.3 }}
              className="h-2.5 w-2.5 shrink-0 rounded-full"
            />
            <span className="text-sm font-semibold leading-tight">{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
