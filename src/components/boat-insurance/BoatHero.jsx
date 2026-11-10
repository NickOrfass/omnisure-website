import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";

const BOX = { transformBox: "fill-box", transformOrigin: "center" };
const WAVE = "M0 0 q40 -14 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0";

// Animated side-view yacht sailing across a moving sea. Decorative only (aria-hidden); no image file needed.
// Same idea as the car on the road: the yacht sails off to the right and straight back in from the left.
export default function BoatScene({ className = "" }) {
  const reduce = useReducedMotion();
  const live = !reduce;

  return (
    <svg viewBox="0 0 640 320" className={className} aria-hidden="true" role="presentation" style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}>
      <defs>
        <radialGradient id="boatGlow" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#E8A020" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#E8A020" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="seaFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* sun glow */}
      <motion.circle cx="330" cy="150" r="128" fill="url(#boatGlow)" style={BOX} animate={live ? { scale: [1, 1.06, 1] } : undefined} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} />
      <circle cx="470" cy="92" r="26" fill="#E8A020" fillOpacity="0.9" />

      {/* far coast (slow parallax) */}
      <motion.g animate={live ? { x: [0, -160] } : undefined} transition={{ repeat: Infinity, duration: 40, ease: "linear" }}>
        <path d="M-160 236 L-120 214 L-80 236 L-20 206 L40 236 L100 218 L160 236 L200 212 L260 236 L320 208 L380 236 L440 216 L500 236 L560 210 L620 236 L680 214 L740 236 L800 206 L860 236 L920 218 L960 236 V250 H-160 Z" fill="white" fillOpacity="0.07" />
      </motion.g>

      {/* sea body */}
      <rect x="0" y="238" width="640" height="82" fill="url(#seaFade)" />
      <line x1="0" y1="238.5" x2="640" y2="238.5" stroke="white" strokeOpacity="0.22" />

      {/* back waves */}
      <motion.g animate={live ? { x: [0, -160] } : undefined} transition={{ repeat: Infinity, duration: 7, ease: "linear" }} transform="translate(0 252)">
        <path d={WAVE} fill="none" stroke="white" strokeOpacity="0.25" strokeWidth="2.5" />
      </motion.g>

      {/* yacht + badge sail forward non-stop: off to the right, then back in from the left */}
      <motion.g initial={{ x: 0 }} animate={{ x: [-100, 700, -700, -100] }} transition={{ repeat: Infinity, duration: 10, times: [0, 0.5, 0.5001, 1], ease: "linear" }}>
        {/* wake behind the stern */}
        {[0, 1, 2, 3].map((i) => (
          <motion.ellipse key={i} cx="150" cy="248" rx="14" ry="3.5" fill="white" fillOpacity="0.55" style={BOX}
            animate={live ? { x: [0, -90], scaleX: [0.6, 2.4], opacity: [0.55, 0] } : { opacity: 0 }}
            transition={{ repeat: Infinity, duration: 1.8, delay: i * 0.45, ease: "easeOut" }} />
        ))}

        {/* hull rocking on the waves */}
        <motion.g style={{ transformBox: "view-box", transformOrigin: "320px 246px" }}
          animate={live ? { y: [0, -5, 0, -3, 0], rotate: [0, -1.6, 0, 1.4, 0] } : { y: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}>
          <ellipse cx="320" cy="256" rx="200" ry="8" fill="#000" fillOpacity="0.22" />
          {/* sails */}
          <path d="M312 104 L312 214 L216 214 Q236 168 312 104 Z" fill="#ffffff" />
          <path d="M324 122 L324 214 L416 214 Q404 170 324 122 Z" fill="#fff4dd" />
          <path d="M312 104 L312 214" stroke="#14305f" strokeWidth="3" />
          <path d="M324 122 V214" stroke="#14305f" strokeWidth="2" opacity="0.4" />
          <path d="M312 104 l16 7 l-16 7 Z" fill="#E8A020" />
          {/* hull */}
          <path d="M150 218 H492 Q500 218 494 228 Q478 252 440 252 H210 Q172 252 156 228 Q148 218 150 218 Z" fill="#ffffff" />
          <path d="M156 230 H488" stroke="#E8A020" strokeWidth="5" />
          <path d="M210 252 H440 Q478 252 494 228 L492 218 H150 L156 228 Q172 252 210 252 Z" fill="none" stroke="#0b1a33" strokeOpacity="0.15" />
          {/* cabin */}
          <path d="M360 218 V200 Q360 192 368 192 H430 Q440 192 444 200 L452 218 Z" fill="#14305f" />
          {[374, 396, 418].map((x) => <rect key={x} x={x} y="199" width="14" height="9" rx="2" fill="#E8A020" fillOpacity="0.85" />)}
          {/* rail */}
          <path d="M170 218 V210 M200 218 V210 M230 218 V210 M170 210 H238" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="2.5" strokeLinecap="round" />
        </motion.g>

      </motion.g>

      {/* front waves (over the hull, so it sits in the water) */}
      <motion.g animate={live ? { x: [-160, 0] } : undefined} transition={{ repeat: Infinity, duration: 5, ease: "linear" }} transform="translate(0 262)">
        <path d={WAVE} fill="none" stroke="white" strokeOpacity="0.4" strokeWidth="3" />
      </motion.g>
      <rect x="0" y="262" width="640" height="58" fill="#15355b" fillOpacity="0.55" />
      <motion.g animate={live ? { x: [0, -160] } : undefined} transition={{ repeat: Infinity, duration: 9, ease: "linear" }} transform="translate(0 284)">
        <path d={WAVE} fill="none" stroke="white" strokeOpacity="0.18" strokeWidth="2.5" />
      </motion.g>
    </svg>
  );
}

const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark";

export function BoatHero({ hero }) {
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
            <Link to="/contact" className={cta}>Ζητήστε προσφορά σκάφους <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#covers" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">{hero.cta2}</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <BoatScene className="mx-auto w-full max-w-[560px]" />
        </motion.div>
      </div>
    </section>
  );
}
