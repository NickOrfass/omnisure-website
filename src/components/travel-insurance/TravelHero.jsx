import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";

const ARC = "M60 300 C 150 70, 410 70, 500 280";
const PLANE = "M-16 0 L-5 -3.5 L-10 -14 L-6 -14 L7 -3.5 L15 -3.5 Q20 0 15 3.5 L7 3.5 L-6 14 L-10 14 L-5 3.5 Z";

function Cloud({ x, y, s = 1, d = 40, delay = 0 }) {
  return (
    <motion.g animate={{ x: [0, 30, 0] }} transition={{ repeat: Infinity, duration: d, ease: "easeInOut", delay }}>
      <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" fillOpacity="0.12">
        <ellipse cx="0" cy="0" rx="40" ry="11" /><ellipse cx="22" cy="-8" rx="24" ry="11" /><ellipse cx="-20" cy="-6" rx="20" ry="9" />
      </g>
    </motion.g>
  );
}

// Ένα αεροπλάνο που πετά συνεχώς πάνω σε τόξο διαδρομής, με σύννεφα και ένα τρέμουλο ουράς. Διακοσμητικό (aria-hidden).
function FlightScene({ stops }) {
  const reduce = useReducedMotion();
  const path = useRef(null);
  const x = useMotionValue(60);
  const y = useMotionValue(300);
  const r = useMotionValue(-60);

  const place = (t) => {
    const p = path.current;
    if (!p) return;
    const len = p.getTotalLength();
    const a = p.getPointAtLength(t * len);
    const b = p.getPointAtLength(Math.min(len, t * len + 2));
    x.set(a.x); y.set(a.y); r.set((Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI);
  };

  useEffect(() => { place(reduce ? 0.45 : 0); }, [reduce]); // eslint-disable-line react-hooks/exhaustive-deps
  useAnimationFrame((time) => {
    if (reduce) return;
    place((time % 9000) / 9000);
  });

  return (
    <svg viewBox="0 0 560 380" className="mx-auto w-full max-w-[560px]" aria-hidden="true" role="presentation" style={{ maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)" }}>
      <defs>
        <radialGradient id="tGlow" cx="50%" cy="45%" r="55%"><stop offset="0%" stopColor="#E8A020" stopOpacity="0.28" /><stop offset="100%" stopColor="#E8A020" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="280" cy="190" r="190" fill="url(#tGlow)" />
      <Cloud x={110} y={110} s={1.1} d={36} />
      <Cloud x={430} y={90} s={0.8} d={44} delay={4} />
      <Cloud x={300} y={250} s={0.7} d={50} delay={8} />

      {[0, 1, 2].map((i) => <ellipse key={i} cx="280" cy="300" rx={150 + i * 50} ry={22 + i * 8} fill="none" stroke="#fff" strokeOpacity={0.07} />)}

      <path ref={path} d={ARC} fill="none" stroke="#E8A020" strokeOpacity="0.55" strokeWidth="2.5" strokeDasharray="3 9" strokeLinecap="round" />

      <g>
        <circle cx="60" cy="300" r="7" fill="#E8A020" />
        <circle cx="60" cy="300" r="16" fill="none" stroke="#E8A020" strokeOpacity="0.4" />
        <circle cx="500" cy="280" r="7" fill="#fff" />
        <circle cx="500" cy="280" r="16" fill="none" stroke="#fff" strokeOpacity="0.4" />
        <text x="60" y="334" textAnchor="middle" fontSize="13" fill="#fff" fillOpacity="0.8">{stops[0]}</text>
        <text x="500" y="314" textAnchor="middle" fontSize="13" fill="#fff" fillOpacity="0.8">{stops[1]}</text>
      </g>

      <motion.g style={{ x, y, rotate: r }}>
        <path d={PLANE} fill="#fff" />
        <path d={PLANE} fill="#E8A020" transform="scale(0.55)" />
      </motion.g>

      {/* πύλη προστασίας πάνω από τη διαδρομή */}
      <motion.g animate={reduce ? undefined : { y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}>
        <path d="M280 108 L318 121 V150 Q318 174 280 190 Q242 174 242 150 V121 Z" fill="#E8A020" />
        <motion.path d="M264 148 L277 161 L298 137" fill="none" stroke="#0b1a33" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.6 }} />
      </motion.g>
    </svg>
  );
}

export default function TravelHero({ hero }) {
  return (
    <section className="relative overflow-hidden bg-navy pt-14 pb-14 text-white lg:pt-36 lg:pb-20">
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 85% 15%, rgba(232,160,32,0.18), transparent 55%), linear-gradient(to bottom, rgba(16,42,79,0) 40%, rgba(16,42,79,0.9))" }} />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <SectionLabel>{hero.label}</SectionLabel>
          <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl lg:text-[3.3rem]">{hero.h1}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">{hero.sub}</p>
          <p className="mt-4 max-w-xl text-white/65">{hero.note}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark">Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#planner" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold transition-colors hover:bg-white/10">Σχεδιάστε το ταξίδι σας</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <FlightScene stops={hero.stops} />
        </motion.div>
      </div>
    </section>
  );
}
