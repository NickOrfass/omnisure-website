import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";

// Ένα διαβατήριο με υδρόγειο, μια ασπίδα προστασίας που πάλλεται και μια σφραγίδα που «πατιέται» κάθε λίγα δευτερόλεπτα.
// Διακοσμητικό (aria-hidden), χωρίς εικόνα. Με reduced motion μένει στατικό.
function PassportScene({ className = "" }) {
  const live = !useReducedMotion();
  return (
    <svg viewBox="0 0 560 420" className={className} aria-hidden="true" role="presentation">
      <circle cx="280" cy="214" r="176" fill="#E8A020" opacity="0.13" />
      <circle cx="280" cy="214" r="128" fill="#14305f" opacity="0.05" />

      {/* τροχιά */}
      <ellipse cx="280" cy="214" rx="214" ry="70" fill="none" stroke="#14305f" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="4 8" transform="rotate(-14 280 214)">
        {live && <animate attributeName="stroke-dashoffset" values="24;0" dur="2s" repeatCount="indefinite" />}
      </ellipse>
      <g transform="rotate(-14 280 214)">
        <g>
          {live && <animateTransform attributeName="transform" type="rotate" values="0 280 214;360 280 214" dur="14s" repeatCount="indefinite" />}
          <circle cx="494" cy="214" r="9" fill="#E8A020" />
          <circle cx="494" cy="214" r="15" fill="#E8A020" opacity="0.25" />
        </g>
      </g>

      {/* διαβατήριο */}
      <g transform="translate(280 220) rotate(-5)">
        <rect x="-104" y="-142" width="208" height="284" rx="16" fill="#0d2147" transform="translate(10 12)" opacity="0.25" />
        <rect x="-104" y="-142" width="208" height="284" rx="16" fill="#14305f" />
        <rect x="-94" y="-132" width="188" height="264" rx="10" fill="none" stroke="#E8A020" strokeWidth="2" opacity="0.7" />
        <g fill="none" stroke="#E8A020" strokeWidth="2.4">
          <circle cx="0" cy="-30" r="46" />
          <ellipse cx="0" cy="-30" rx="20" ry="46" />
          <path d="M-46 -30 H46 M-40 -50 H40 M-40 -10 H40" />
        </g>
        <text x="0" y="-84" textAnchor="middle" fontSize="13" fontWeight="700" letterSpacing="4" fill="#E8A020">ΔΙΑΒΑΤΗΡΙΟ</text>
        <rect x="-44" y="48" width="88" height="6" rx="3" fill="#E8A020" opacity="0.8" />
        <rect x="-30" y="64" width="60" height="5" rx="2.5" fill="#E8A020" opacity="0.45" />
        <circle cx="0" cy="104" r="10" fill="#E8A020" opacity="0.9" />
      </g>

      {/* ασπίδα με τσεκ */}
      <g transform="translate(404 112)">
        {live && <circle r="40" fill="none" stroke="#E8A020" strokeWidth="2">
          <animate attributeName="r" values="36;62;62" keyTimes="0;0.7;1" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.55;0;0" keyTimes="0;0.7;1" dur="2.8s" repeatCount="indefinite" />
        </circle>}
        <g>
          {live && <animateTransform attributeName="transform" type="scale" values="1;1.07;1" dur="1.8s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" keyTimes="0;0.5;1" />}
          <path d="M0 -42 L36 -30 V0 Q36 30 0 46 Q-36 30 -36 0 V-30 Z" fill="#E8A020" />
          <path d="M0 -42 L36 -30 V0 Q36 30 0 46 Q-36 30 -36 0 V-30 Z" fill="none" stroke="#14305f" strokeWidth="3" />
          <path d="M-14 2 L-3 14 L16 -10" fill="none" stroke="#14305f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* σφραγίδα */}
      <g transform="translate(160 322) rotate(-16)">
        <g opacity={live ? 0 : 0.9}>
          {live && <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.2;0.3;0.8;1" dur="5s" repeatCount="indefinite" />}
          {live && <animateTransform attributeName="transform" type="scale" values="1.6;1.6;1;1;1" keyTimes="0;0.2;0.3;0.8;1" dur="5s" repeatCount="indefinite" />}
          <circle r="46" fill="#fff" fillOpacity="0.85" stroke="#c0392b" strokeWidth="4" />
          <circle r="37" fill="none" stroke="#c0392b" strokeWidth="2" />
          <text x="0" y="-4" textAnchor="middle" fontSize="12" fontWeight="800" letterSpacing="2" fill="#c0392b">ΑΣΦΑΛΕΣ</text>
          <path d="M-14 10 L-4 20 L16 -2" fill="none" stroke="#c0392b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 6)" />
        </g>
      </g>
    </svg>
  );
}

const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-dark";

export function ForeignersHero({ hero }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gold-light via-canvas to-white pt-14 pb-12 lg:pt-36 lg:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-gold/20 blur-[100px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-navy/5 blur-[90px]" />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <SectionLabel className="!text-gold-dark">{hero.label}</SectionLabel>
          <h1 className="mt-5 text-4xl leading-[1.1] text-navy sm:text-5xl">{hero.h1}</h1>
          <p className="mt-5 max-w-xl text-lg text-steel">{hero.sub}</p>
          <p className="mt-4 max-w-xl border-l-2 border-gold pl-4 text-steel">{hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className={cta}>{hero.button} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#program" className="inline-flex items-center justify-center rounded-full border-2 border-navy/20 px-7 py-3.5 font-semibold text-navy transition-colors hover:border-gold hover:bg-gold-light">{hero.cta2}</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <PassportScene className="mx-auto w-full max-w-[560px]" />
        </motion.div>
      </div>
    </section>
  );
}
