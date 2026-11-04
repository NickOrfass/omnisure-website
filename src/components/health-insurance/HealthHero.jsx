import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, HeartPulse } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";

// Ένα παλμογράφημα (ECG) που επαναλαμβάνεται κατά πλάτος.
const BEAT = "h70 l10 -10 l10 10 h46 l12 -64 l18 128 l12 -64 h56 l10 -16 l12 16 h66";
const ECG = `M0 120 ${Array.from({ length: 6 }).map(() => BEAT).join(" ")}`;

function Orbit({ items, live }) {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span key={i} className="pulse-ring absolute inset-[18%] rounded-full border border-gold/50" style={{ "--ring-scale": 1.9, animationDuration: "3.6s", animationDelay: `-${i * 1.2}s`, ...(live ? null : { animation: "none", opacity: 0 }) }} />
      ))}
      <span className="absolute inset-[6%] rounded-full border border-dashed border-white/15" />

      <motion.div className="absolute inset-0" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 36, ease: "linear" }}>
        {items.map((label, i) => {
          const angle = (i / items.length) * 2 * Math.PI - Math.PI / 2;
          const left = 50 + 42 * Math.cos(angle);
          const top = 50 + 42 * Math.sin(angle);
          return (
            <div key={label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${left}%`, top: `${top}%` }}>
              <motion.span className="block whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur" animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 36, ease: "linear" }}>{label}</motion.span>
            </div>
          );
        })}
      </motion.div>

      <motion.div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-gold text-navy shadow-soft-lg" animate={{ scale: [1, 1.07, 1, 1.12, 1] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut", times: [0, 0.15, 0.3, 0.45, 1] }}>
        <HeartPulse className="h-20 w-20" strokeWidth={1.6} />
      </motion.div>
    </div>
  );
}

export default function HealthHero({ hero }) {
  const reduce = useReducedMotion();
  const live = !reduce;

  return (
    <section className="relative overflow-hidden bg-navy pt-14 pb-16 text-white lg:pt-36 lg:pb-24">
      {/* ECG γραμμή στο φόντο */}
      <svg aria-hidden="true" viewBox="0 0 1200 240" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full opacity-70">
        <path d={ECG} fill="none" stroke="#E8A020" strokeOpacity="0.18" strokeWidth="2" />
        <motion.path d={ECG} fill="none" stroke="#E8A020" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0, opacity: 1 }} animate={{ pathLength: [0, 1, 1], opacity: [1, 1, 0] }} transition={{ repeat: Infinity, duration: 5, times: [0, 0.8, 1], ease: "easeInOut" }} />
      </svg>
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <SectionLabel>{hero.label}</SectionLabel>
          <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl lg:text-[3.3rem]">{hero.h1}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">{hero.sub}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark">Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#journey" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold transition-colors hover:bg-white/10">Η πορεία μιας νοσηλείας</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <Orbit items={hero.orbit} live={live} />
        </motion.div>
      </div>
    </section>
  );
}
