import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";

const BOX = { transformBox: "fill-box", transformOrigin: "center" };
const COLS = [222, 298, 374];
const ROWS = [104, 164];

// Animated commercial building in a city street. The windows light up one after another like a shift of work,
// clouds drift past, the skyline slowly scrolls. Decorative only.
export default function BuildingScene({ className = "" }) {
  const reduce = useReducedMotion();
  const live = !reduce;

  return (
    <svg viewBox="0 0 640 320" className={className} aria-hidden="true" role="presentation" style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}>
      <defs>
        <radialGradient id="bizGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#E8A020" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E8A020" stopOpacity="0" />
        </radialGradient>
      </defs>

      <motion.circle cx="320" cy="160" r="135" fill="url(#bizGlow)" style={BOX} animate={live ? { scale: [1, 1.06, 1] } : undefined} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} />

      {/* clouds */}
      <motion.g animate={live ? { x: [-60, 700] } : undefined} transition={{ repeat: Infinity, duration: 32, ease: "linear" }} fill="white" fillOpacity="0.09">
        <ellipse cx="0" cy="58" rx="46" ry="12" /><ellipse cx="22" cy="48" rx="26" ry="12" /><ellipse cx="-20" cy="50" rx="20" ry="9" />
      </motion.g>
      <motion.g animate={live ? { x: [660, -80] } : undefined} transition={{ repeat: Infinity, duration: 44, ease: "linear" }} fill="white" fillOpacity="0.06">
        <ellipse cx="0" cy="104" rx="38" ry="10" /><ellipse cx="18" cy="96" rx="22" ry="10" />
      </motion.g>

      {/* skyline (slow parallax) */}
      <motion.g animate={live ? { x: [0, -200] } : undefined} transition={{ repeat: Infinity, duration: 50, ease: "linear" }} fill="white" fillOpacity="0.06">
        {Array.from({ length: 8 }).map((_, i) => {
          const h = [90, 130, 70, 110, 150, 80, 120, 100][i];
          return <rect key={i} x={i * 100 - 40} y={262 - h} width={64} height={h} />;
        })}
      </motion.g>

      {/* neighbours */}
      <rect x="92" y="170" width="92" height="92" rx="3" fill="#ffffff" fillOpacity="0.16" />
      <rect x="456" y="150" width="96" height="112" rx="3" fill="#ffffff" fillOpacity="0.16" />
      {[108, 140].map((x) => <rect key={x} x={x} y="190" width="22" height="24" rx="2" fill="#14305f" fillOpacity="0.6" />)}
      {[474, 508].map((x) => <rect key={x} x={x} y="172" width="22" height="24" rx="2" fill="#14305f" fillOpacity="0.6" />)}

      {/* ground */}
      <rect x="0" y="262" width="640" height="58" fill="#ffffff" fillOpacity="0.07" />
      <line x1="0" y1="262.5" x2="640" y2="262.5" stroke="white" strokeOpacity="0.22" />
      <motion.g animate={live ? { x: [0, -80] } : undefined} transition={{ repeat: Infinity, duration: 3, ease: "linear" }}>
        {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={i * 80} y="292" width="44" height="4" rx="2" fill="white" fillOpacity="0.35" />)}
      </motion.g>

      {/* main building */}
      <ellipse cx="320" cy="266" rx="170" ry="7" fill="#000" fillOpacity="0.22" />
      <rect x="200" y="86" width="240" height="176" rx="4" fill="#ffffff" />
      <rect x="196" y="78" width="248" height="14" rx="3" fill="#E8A020" />
      <path d="M200 92 H440" stroke="#14305f" strokeOpacity="0.15" />
      {ROWS.map((y, r) => COLS.map((x, c) => (
        <g key={`${r}-${c}`}>
          <rect x={x - 4} y={y - 4} width="52" height="48" rx="4" fill="#14305f" fillOpacity="0.1" />
          <rect x={x} y={y} width="44" height="40" rx="3" fill="#14305f" />
          <motion.rect x={x} y={y} width="44" height="40" rx="3" fill="#E8A020" initial={{ opacity: 0 }} animate={live ? { opacity: [0, 1, 1, 0] } : { opacity: 1 }} transition={{ repeat: Infinity, duration: 5, times: [0, 0.2, 0.7, 1], delay: (r * 3 + c) * 0.55, ease: "easeInOut" }} />
          <path d={`M${x + 22} ${y} V${y + 40} M${x} ${y + 20} H${x + 44}`} stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2" />
        </g>
      )))}
      {/* storefront */}
      <rect x="216" y="222" width="208" height="40" fill="#14305f" fillOpacity="0.12" />
      <rect x="222" y="226" width="62" height="36" rx="2" fill="#14305f" fillOpacity="0.85" />
      <rect x="356" y="226" width="62" height="36" rx="2" fill="#14305f" fillOpacity="0.85" />
      <rect x="296" y="226" width="48" height="36" rx="2" fill="#E8A020" fillOpacity="0.9" />
      <path d="M320 226 V262" stroke="#14305f" strokeOpacity="0.5" strokeWidth="2" />
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} d={`M${212 + i * 26} 208 h26 v10 q-13 8 -26 0 Z`} fill={i % 2 ? "#ffffff" : "#E8A020"} />
      ))}

    </svg>
  );
}

const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark";

export function BusinessHero({ hero }) {
  return (
    <section className="relative overflow-hidden bg-navy pt-14 pb-12 text-white lg:pt-36 lg:pb-20">
      <div className="pointer-events-none absolute -right-32 -top-10 h-72 w-72 rounded-full border border-gold/15" />
      <div className="pointer-events-none absolute -right-44 top-10 h-96 w-96 rounded-full border border-gold/10" />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-8 px-5 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <SectionLabel>{hero.label}</SectionLabel>
          <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">{hero.h1}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/75">{hero.sub}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className={cta}>Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#covers" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">{hero.cta2}</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <BuildingScene className="mx-auto w-full max-w-[560px]" />
        </motion.div>
      </div>
    </section>
  );
}
