import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";

const SKIN = ["#f3d2a8", "#e4b98b", "#c98f63", "#f0c9a0", "#d9a577"];
const SHIRT = ["#14305f", "#2a5392", "#14305f", "#2a5392", "#14305f"];
const DUR = "6s";
const T = "0;0.3;0.38;0.5;0.6;1";

// Μια εργάτρια/ένας εργάτης με κράνος. Τα πόδια πατούν στο y = 0.
function Worker({ x, i, live }) {
  return (
    <motion.g
      transform={`translate(${x} 130)`}
      animate={live ? { y: [0, -3, 0] } : undefined}
      transition={{ repeat: Infinity, duration: 2.6 + (i % 3) * 0.4, delay: i * 0.35, ease: "easeInOut" }}
    >
      <rect x="-9" y="-24" width="7" height="24" rx="3" fill="#0b1a33" />
      <rect x="2" y="-24" width="7" height="24" rx="3" fill="#0b1a33" />
      <rect x="-13" y="-58" width="26" height="38" rx="9" fill={SHIRT[i]} />
      <rect x="-13" y="-44" width="26" height="5" fill="#E8A020" />
      <circle cx="0" cy="-70" r="11" fill={SKIN[i]} />
      <path d="M-13 -72 Q-13 -88 0 -88 Q13 -88 13 -72 Z" fill="#E8A020" />
      <rect x="-15" y="-73" width="30" height="4" rx="2" fill="#c9821a" />
    </motion.g>
  );
}

// Ένα «δίχτυ προστασίας» κάτω από μια ομάδα εργαζομένων. Ένα κράνος πέφτει, το δίχτυ λυγίζει, το συγκρατεί και το
// επιστρέφει. Η κίνηση είναι SMIL (ίδιο ρολόι για όλα τα μέρη). Διακοσμητικό (aria-hidden), χωρίς εικόνα.
function NetScene({ className = "" }) {
  const live = !useReducedMotion();
  const base = "M70 250 Q285 262 500 250";
  const dip = "M70 250 Q285 322 500 250";
  const up = "M70 250 Q285 256 500 250";
  const ropes = [0, 14, 28];
  const d = (off, p) => p.replace(/(\d+) (\d+) Q(\d+) (\d+) (\d+) (\d+)/, (_, a, b, c, d2, e, f) => `${a} ${+b + off} Q${c} ${+d2 + off} ${e} ${+f + off}`);
  return (
    <svg viewBox="0 0 560 360" className={className} aria-hidden="true" role="presentation">
      <circle cx="285" cy="190" r="165" fill="#E8A020" opacity="0.12" />
      <circle cx="285" cy="190" r="120" fill="#14305f" opacity="0.05" />
      {/* δοκός και στύλοι */}
      <rect x="60" y="130" width="450" height="12" rx="3" fill="#14305f" />
      <rect x="60" y="130" width="450" height="4" rx="2" fill="#2a5392" />
      <rect x="64" y="142" width="8" height="188" fill="#14305f" />
      <rect x="498" y="142" width="8" height="188" fill="#14305f" />
      <path d="M48 332 H88 M482 332 H522" stroke="#14305f" strokeWidth="6" strokeLinecap="round" />
      <path d="M68 142 L96 130 M502 142 L474 130" stroke="#14305f" strokeWidth="3" />
      <line x1="30" y1="332" x2="540" y2="332" stroke="#14305f" strokeOpacity="0.2" strokeWidth="2" />

      {/* εργαζόμενοι */}
      {[130, 205, 285, 365, 440].map((x, i) => <Worker key={x} x={x} i={i} live={live} />)}

      {/* δίχτυ: τρία σχοινιά + κάθετοι κρίκοι */}
      {ropes.map((off, k) => (
        <path key={off} d={d(off, base)} fill="none" stroke="#E8A020" strokeWidth={k === 0 ? 4 : 2.5} strokeLinecap="round" opacity={k === 0 ? 1 : 0.7}>
          {live && <animate attributeName="d" values={[d(off, base), d(off, base), d(off, dip), d(off, up), d(off, base), d(off, base)].join(";")} keyTimes={T} dur={DUR} repeatCount="indefinite" calcMode="spline" keySplines="0 0 1 1;0.3 0 0.7 1;0.3 0 0.7 1;0.3 0 0.7 1;0 0 1 1" />}
        </path>
      ))}
      <rect x="62" y="244" width="12" height="40" rx="4" fill="#c9821a" />
      <rect x="496" y="244" width="12" height="40" rx="4" fill="#c9821a" />

      {/* το κράνος που πέφτει */}
      {live && (
        <g opacity="0">
          <animate attributeName="opacity" values="0;1;1;1;0;0" keyTimes="0;0.03;0.62;0.9;0.96;1" dur={DUR} repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate" values="285 20;285 252;285 281;285 190;285 252;285 252" keyTimes={T} dur={DUR} repeatCount="indefinite" calcMode="spline" keySplines="0.55 0 1 0.6;0.3 0 0.7 1;0.2 0.6 0.4 1;0.5 0 1 0.6;0 0 1 1" />
          <path d="M-15 0 Q-15 -20 0 -20 Q15 -20 15 0 Z" fill="#E8A020" stroke="#c9821a" strokeWidth="2" />
          <rect x="-18" y="-2" width="36" height="5" rx="2.5" fill="#c9821a" />
          <rect x="-2" y="-20" width="4" height="9" rx="2" fill="#c9821a" />
        </g>
      )}
    </svg>
  );
}

const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-dark";

export function EmployerHero({ hero }) {
  return (
    <section className="relative overflow-hidden bg-canvas pt-14 pb-12 lg:pt-36 lg:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.5]" style={{ backgroundImage: "radial-gradient(hsl(var(--navy) / 0.12) 1.2px, transparent 1.2px)", backgroundSize: "26px 26px", maskImage: "linear-gradient(to bottom, black, transparent 85%)", WebkitMaskImage: "linear-gradient(to bottom, black, transparent 85%)" }} />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-gold/15 blur-[90px]" />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <SectionLabel className="!text-gold-dark">{hero.label}</SectionLabel>
          <h1 className="mt-5 text-4xl leading-[1.1] text-navy sm:text-5xl">{hero.h1}</h1>
          <p className="mt-5 max-w-xl text-lg text-steel">{hero.sub}</p>
          <p className="mt-4 max-w-xl border-l-2 border-gold pl-4 text-steel">{hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className={cta}>Ζητήστε δωρεάν προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#covers" className="inline-flex items-center justify-center rounded-full border-2 border-navy/20 px-7 py-3.5 font-semibold text-navy transition-colors hover:border-gold hover:bg-gold-light">{hero.cta2}</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <NetScene className="mx-auto w-full max-w-[560px]" />
        </motion.div>
      </div>
    </section>
  );
}
