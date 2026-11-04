import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";

const HEART = "M0 6 C-9 -4 -4 -12 0 -6 C4 -12 9 -4 0 6 Z";

function Person({ x, bodyH, color, head = "#F3D2A8", delay = 0 }) {
  const top = 330 - bodyH;
  return (
    <motion.g animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut", delay }}>
      <circle cx={x} cy={top - 18} r={bodyH > 110 ? 20 : 16} fill={head} />
      <rect x={x - 24} y={top} width="48" height={bodyH} rx="22" fill={color} />
    </motion.g>
  );
}

// Μια οικογένεια κάτω από μια ασπίδα, με καρδιές που ανεβαίνουν. Διακοσμητικό (aria-hidden).
function FamilyScene() {
  return (
    <svg viewBox="0 0 560 400" className="mx-auto w-full max-w-[560px]" aria-hidden="true" role="presentation" style={{ maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}>
      <defs>
        <radialGradient id="lifeGlow" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#E8A020" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#E8A020" stopOpacity="0" />
        </radialGradient>
      </defs>
      <motion.circle cx="280" cy="210" r="190" fill="url(#lifeGlow)" animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }} style={{ transformBox: "fill-box", transformOrigin: "center" }} />

      {/* ασπίδα-στέγαστρο */}
      <motion.g animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}>
        <path d="M280 30 L400 70 V150 Q400 215 280 262 Q160 215 160 150 V70 Z" fill="#E8A020" fillOpacity="0.14" stroke="#E8A020" strokeWidth="4" strokeLinejoin="round" />
        <motion.path d="M280 30 L400 70 V150 Q400 215 280 262" fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="2" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: [0, 1, 1], opacity: [1, 1, 0] }} transition={{ repeat: Infinity, duration: 4.5, times: [0, 0.7, 1], ease: "easeInOut" }} />
        <path d="M280 120 C255 92 228 108 240 134 C250 154 270 168 280 178 C290 168 310 154 320 134 C332 108 305 92 280 120 Z" fill="#E8A020" />
      </motion.g>

      {/* καρδιές */}
      {[
        { x: 205, d: 0 }, { x: 255, d: 1.2 }, { x: 310, d: 2.4 }, { x: 360, d: 3.6 }, { x: 285, d: 0.6 },
      ].map((h, i) => (
        <path key={i} d={HEART} transform={`translate(${h.x} 290)`} fill="#E8A020" className="rise-heart" style={{ animationDelay: `-${h.d}s` }} />
      ))}

      {/* έδαφος */}
      <path d="M0 330 Q140 305 280 325 T560 320 V400 H0 Z" fill="#fff" fillOpacity="0.07" />
      <ellipse cx="280" cy="336" rx="190" ry="9" fill="#000" fillOpacity="0.22" />

      {/* άνθρωποι */}
      <Person x={190} bodyH={118} color="#fff" delay={0} />
      <Person x={250} bodyH={52} color="#E8A020" delay={0.5} />
      <Person x={308} bodyH={74} color="#E8A020" delay={1} head="#EBC49A" />
      <Person x={372} bodyH={124} color="#3d6aa8" delay={1.5} head="#E9C39A" />

      {/* ενωμένα χέρια */}
      <path d="M214 292 Q232 304 240 294 M274 296 Q290 306 298 298 M332 292 Q350 304 356 292" fill="none" stroke="#F3D2A8" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function LifeHero({ hero }) {
  return (
    <section className="relative overflow-hidden bg-navy pt-14 pb-14 text-white lg:pt-36 lg:pb-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(232,160,32,0.18),transparent_55%)]" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full border border-gold/15" />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <SectionLabel>{hero.label}</SectionLabel>
          <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl lg:text-[3.3rem]">{hero.h1}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">{hero.sub}</p>
          <p className="mt-4 max-w-xl text-white/65">{hero.note}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark">Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#builder" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold transition-colors hover:bg-white/10">Χτίστε την κάλυψή σας</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <FamilyScene />
        </motion.div>
      </div>
    </section>
  );
}
