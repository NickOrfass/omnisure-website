import { motion } from "framer-motion";
import { BellRing, Flame, Lock } from "lucide-react";

const D = { duration: 1.2, ease: "easeOut" };

// Τρία όργανα: όριο (ημικύκλιο με βελόνα), απαλλαγή (δαχτυλίδι με το δικό σας μερίδιο) και μέτρα προστασίας (τρεις
// ενδείξεις που «οπλίζουν» διαδοχικά). Ίδιο ύψος, χωρίς ποσά.
function Gauge() {
  return (
    <svg viewBox="0 0 160 100" className="mx-auto h-24 w-40" aria-hidden="true">
      <path d="M20 90 A60 60 0 0 1 140 90" fill="none" stroke="#14305f" strokeOpacity="0.12" strokeWidth="14" strokeLinecap="round" />
      <motion.path d="M20 90 A60 60 0 0 1 140 90" fill="none" stroke="#E8A020" strokeWidth="14" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 0.72 }} viewport={{ once: true }} transition={D} />
      <motion.g style={{ originX: 0.5, originY: 1 }} initial={{ rotate: -90 }} whileInView={{ rotate: 40 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 60, damping: 12, delay: 0.2 }}>
        <path d="M80 90 L80 52" stroke="#14305f" strokeWidth="4" strokeLinecap="round" />
      </motion.g>
      <circle cx="80" cy="90" r="7" fill="#14305f" />
    </svg>
  );
}

function Ring() {
  const C = 2 * Math.PI * 34;
  return (
    <svg viewBox="0 0 100 100" className="mx-auto h-24 w-24 -rotate-90" aria-hidden="true">
      <circle cx="50" cy="50" r="34" fill="none" stroke="#14305f" strokeWidth="14" />
      <motion.circle cx="50" cy="50" r="34" fill="none" stroke="#E8A020" strokeWidth="14" strokeDasharray={C} initial={{ strokeDashoffset: C }} whileInView={{ strokeDashoffset: C * 0.74 }} viewport={{ once: true }} transition={D} />
    </svg>
  );
}

function Measures() {
  return (
    <div className="flex h-24 items-center justify-center gap-3" aria-hidden="true">
      {[Flame, BellRing, Lock].map((Icon, i) => (
        <motion.span key={i} initial={{ scale: 0.6, backgroundColor: "rgba(20,48,95,0.1)", color: "#14305f" }} whileInView={{ scale: 1, backgroundColor: "#E8A020", color: "#14305f" }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.35, type: "spring", stiffness: 300, damping: 14 }} className="flex h-12 w-12 items-center justify-center rounded-2xl"><Icon className="h-6 w-6" strokeWidth={1.75} /></motion.span>
      ))}
    </div>
  );
}

const VISUAL = { limit: Gauge, deductible: Ring, measures: Measures };

export default function LimitsGauges({ limits }) {
  return (
    <ul className="grid items-stretch gap-4 md:grid-cols-3">
      {limits.cards.map((c, i) => {
        const V = VISUAL[c.kind];
        return (
          <motion.li key={c.kind} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: i * 0.1 }} className="flex h-full min-w-0 flex-col items-center rounded-3xl border border-border bg-white p-6 text-center shadow-soft">
            <div className="flex h-24 items-center"><V /></div>
            <h3 className="mt-4 text-xl text-navy">{c.title}</h3>
            <p className="mt-1 text-steel">{c.text}</p>
          </motion.li>
        );
      })}
    </ul>
  );
}
