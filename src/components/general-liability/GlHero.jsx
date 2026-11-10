import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";

const BOX = { transformBox: "fill-box", transformOrigin: "center" };
const SKIN = "#f3d2a8";
const CYCLE = 12;
const FALL = [0, 0.38, 0.44, 0.8, 0.85, 0.86, 1];

// Ένας πελάτης διασχίζει το κατάστημα. Δίπλα στη λακκούβα με το νερό υπάρχει πινακίδα «προσοχή, βρεγμένο δάπεδο». Η σκηνή
// δείχνει το πιο καθημερινό παράδειγμα αστικής ευθύνης. Διακοσμητική (aria-hidden), χωρίς εικόνα.
function Walker({ walk }) {
  const swing = (a, delay = 0) => (walk ? { rotate: [a, -a, a] } : { rotate: 0 });
  const tr = (delay = 0) => ({ repeat: Infinity, duration: 0.9, ease: "easeInOut", delay });
  const pivot = (x, y) => ({ transformOrigin: `${x}px ${y}px`, transformBox: "view-box" });
  return (
    <g>
      {/* πίσω πόδι και χέρι */}
      <motion.g style={pivot(0, -48)} animate={swing(24)} transition={tr(0.45)}>
        <path d="M0 -48 L0 -4" stroke="#0a1a33" strokeWidth="10" strokeLinecap="round" opacity="0.75" />
        <ellipse cx="5" cy="0" rx="8" ry="3.5" fill="#cfd8e6" />
      </motion.g>
      <motion.g style={pivot(0, -86)} animate={swing(-26)} transition={tr(0.45)}>
        <path d="M0 -86 L0 -54" stroke="#2f5d9e" strokeWidth="8" strokeLinecap="round" />
        <circle cx="0" cy="-51" r="4.5" fill={SKIN} />
      </motion.g>
      {/* κορμός */}
      <rect x="-13" y="-94" width="26" height="50" rx="9" fill="#3d6aa8" />
      <path d="M-4 -94 L0 -82 L4 -94 Z" fill="#ffffff" />
      {/* κεφάλι */}
      <circle cx="0" cy="-110" r="13" fill={SKIN} />
      <path d="M-13 -112 Q-13 -126 1 -126 Q14 -126 13 -113 Q8 -120 0 -119 Q-8 -119 -13 -112 Z" fill="#3a2b2b" />
      <circle cx="6" cy="-109" r="1.6" fill="#0b1a33" />
      {/* μπροστινό πόδι */}
      <motion.g style={pivot(0, -48)} animate={swing(-24)} transition={tr(0.45)}>
        <path d="M0 -48 L0 -4" stroke="#0b1a33" strokeWidth="10" strokeLinecap="round" />
        <ellipse cx="5" cy="0" rx="8" ry="3.5" fill="#ffffff" />
      </motion.g>
      {/* μπροστινό χέρι με σακούλα */}
      <motion.g style={pivot(0, -86)} animate={swing(26)} transition={tr(0.45)}>
        <path d="M0 -86 L0 -54" stroke="#3d6aa8" strokeWidth="8" strokeLinecap="round" />
        <circle cx="0" cy="-51" r="4.5" fill={SKIN} />
        <rect x="-8" y="-48" width="16" height="20" rx="3" fill="#E8A020" />
        <path d="M-4 -48 Q0 -56 4 -48" fill="none" stroke="#c9821a" strokeWidth="2" />
      </motion.g>
    </g>
  );
}

function ShopScene({ className = "" }) {
  const reduce = useReducedMotion();
  const live = !reduce;
  const svgRef = useRef(null);
  useEffect(() => { svgRef.current?.setCurrentTime?.(0); }, []);
  const loop = (extra = {}) => ({ repeat: Infinity, ease: "easeInOut", ...extra });

  return (
    <svg ref={svgRef} viewBox="0 0 560 340" className={className} aria-hidden="true" role="presentation" style={{ maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)" }}>
      <defs>
        <radialGradient id="glGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#E8A020" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#E8A020" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="glFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      <motion.circle cx="280" cy="150" r="170" fill="url(#glGlow)" style={BOX} animate={live ? { scale: [1, 1.05, 1] } : undefined} transition={loop({ duration: 4 })} />

      {/* ράφια στον τοίχο */}
      <g>
        {[88, 140].map((y) => <rect key={y} x="40" y={y} width="190" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.4" />)}
        {[[52, 62, 20, "#ffffff", 0.5], [78, 54, 16, "#E8A020", 0.9], [100, 66, 18, "#8fa6c8", 0.8], [124, 58, 22, "#ffffff", 0.35], [152, 64, 18, "#E8A020", 0.55], [176, 56, 24, "#8fa6c8", 0.7]].map(([x, y, w, c, o], i) => <rect key={i} x={x} y={y} width={w} height={88 - y} rx="2" fill={c} fillOpacity={o} />)}
        {[[56, 116, 24, "#8fa6c8", 0.7], [88, 108, 20, "#ffffff", 0.45], [116, 112, 28, "#E8A020", 0.75], [156, 106, 22, "#ffffff", 0.35], [186, 114, 26, "#8fa6c8", 0.6]].map(([x, y, w, c, o], i) => <rect key={`b${i}`} x={x} y={y} width={w} height={140 - y} rx="2" fill={c} fillOpacity={o} />)}
      </g>

      {/* πάγκος ταμείου */}
      <g>
        <rect x="396" y="200" width="150" height="100" rx="6" fill="#ffffff" fillOpacity="0.14" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="2" />
        <rect x="390" y="190" width="162" height="14" rx="5" fill="#ffffff" fillOpacity="0.85" />
        <rect x="430" y="150" width="50" height="40" rx="5" fill="#0b1a33" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="2" />
        <rect x="438" y="158" width="34" height="14" rx="2" fill="#E8A020" />
        <rect x="438" y="176" width="34" height="6" rx="2" fill="#ffffff" fillOpacity="0.5" />
        <motion.circle cx="500" cy="176" r="3" fill="#E8A020" animate={live ? { opacity: [1, 0.2, 1] } : undefined} transition={{ repeat: Infinity, duration: 1.6 }} />
      </g>

      {/* πάτωμα */}
      <rect x="0" y="296" width="560" height="44" fill="url(#glFloor)" />
      <line x1="0" y1="296.5" x2="560" y2="296.5" stroke="#ffffff" strokeOpacity="0.28" />
      {[60, 170, 280, 390, 500].map((x) => <line key={x} x1={x} y1="296" x2={x - 16} y2="340" stroke="#ffffff" strokeOpacity="0.07" />)}

      {/* λακκούβα με νερό */}
      <motion.ellipse cx="290" cy="312" rx="70" ry="9" fill="#8fc2ff" fillOpacity="0.28" style={BOX} animate={live ? { rx: [66, 72, 66], fillOpacity: [0.22, 0.34, 0.22] } : undefined} transition={loop({ duration: 3 })} />
      <ellipse cx="290" cy="312" rx="38" ry="4" fill="#ffffff" fillOpacity="0.22" />
      {live && [0, 1].map((i) => (
        <motion.circle key={i} cx="340" cy="258" r="3" fill="#8fc2ff" fillOpacity="0.8" animate={{ y: [0, 44], opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.8, delay: i * 0.9, ease: "easeIn" }} />
      ))}

      {/* κουβάς + σφουγγαρίστρα */}
      <g>
        <path d="M232 250 L250 188" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M218 262 Q218 248 232 248 Q246 248 246 262 Z" fill="#cfd8e6" />
        {[222, 227, 232, 237, 242].map((x) => <path key={x} d={"M" + x + " 250 V262"} stroke="#9fb0c8" strokeWidth="2" strokeLinecap="round" />)}
        <path d="M206 262 H258 L252 300 H212 Z" fill="#E8A020" />
        <path d="M206 262 H258" stroke="#c9821a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M214 280 H250" stroke="#c9821a" strokeOpacity="0.6" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* πινακίδα «προσοχή, βρεγμένο δάπεδο» */}
      <motion.g style={{ transformOrigin: "322px 300px", transformBox: "view-box" }} animate={live ? { rotate: [-2, 2, -2] } : undefined} transition={loop({ duration: 3.4 })}>
        <path d="M322 222 L362 298 H282 Z" fill="#E8A020" stroke="#c9821a" strokeWidth="4" strokeLinejoin="round" />
        <path d="M322 255 V274" stroke="#0b1a33" strokeWidth="7" strokeLinecap="round" />
        <circle cx="322" cy="286" r="4.2" fill="#0b1a33" />
      </motion.g>

      {/* πελάτης που περνά, γλιστρά και πέφτει */}
      <motion.g transform="translate(0 300) scale(1.2)" style={{ transformBox: "view-box" }}>
        <g transform={live ? undefined : "translate(100 0)"}>
          {live && <animateTransform attributeName="transform" type="translate" values="-70 0;222 0;248 0;248 0;248 0;-70 0;-70 0" keyTimes="0;0.38;0.44;0.8;0.85;0.86;1" dur="12s" repeatCount="indefinite" />}
          {live && <animate attributeName="opacity" values="1;1;1;1;0;0;1" keyTimes="0;0.38;0.44;0.8;0.85;0.86;1" dur="12s" repeatCount="indefinite" />}
          <g>
            {live && <animateTransform attributeName="transform" type="rotate" values="0;0;-86;-86;-86;0;0" keyTimes="0;0.38;0.44;0.8;0.85;0.86;1" dur="12s" repeatCount="indefinite" />}
            <motion.g animate={live ? { y: [0, -2.5, 0] } : undefined} transition={{ repeat: Infinity, duration: 0.45, ease: "easeInOut" }}>
              <Walker walk={live} />
            </motion.g>
          </g>
        </g>
      </motion.g>

      {/* αστεράκια πάνω από τον πεσμένο πελάτη */}
      {live && (
        <g transform="translate(206 262)" opacity="0">
          <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.44;0.48;0.8;0.85;1" dur="12s" repeatCount="indefinite" />
          <motion.g animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }} style={{ transformBox: "view-box", transformOrigin: "0px 0px" }}>
            {[0, 120, 240].map((a) => (
              <path key={a} d="M0 -22 l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3 z" fill="#E8A020" transform={"rotate(" + a + ")"} />
            ))}
          </motion.g>
        </g>
      )}

      {/* η απαίτηση που προκύπτει */}
      {live && (
        <g opacity="0">
          <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.46;0.53;0.8;0.85;1" dur="12s" repeatCount="indefinite" />
          <g transform="translate(138 186)">
            <path d="M0 0 H30 L44 14 V62 H0 Z" fill="#ffffff" />
            <path d="M30 0 V14 H44" fill="#d9e1ee" />
            {[24, 34, 44].map((y, i) => <rect key={y} x="7" y={y} width={i === 2 ? 20 : 30} height="3.5" rx="1.75" fill="#14305f" fillOpacity="0.3" />)}
            <rect x="7" y="8" width="14" height="5" rx="2.5" fill="#E8A020" />
            <circle cx="44" cy="2" r="11" fill="#E8A020" />
            <path d="M44 -4 V4" stroke="#0b1a33" strokeWidth="3.4" strokeLinecap="round" />
            <circle cx="44" cy="9" r="1.8" fill="#0b1a33" />
          </g>
        </g>
      )}

      {/* το μήνυμα */}
      {live && (
        <g opacity="0">
          <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.5;0.58;0.8;0.85;1" dur="12s" repeatCount="indefinite" />
          <rect x="120" y="18" width="320" height="30" rx="15" fill="#E8A020" />
          <text x="280" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0b1a33" style={{ fontFamily: "inherit" }}>Εδώ χρειάζεται η ασφάλιση αστικής ευθύνης</text>
        </g>
      )}
    </svg>
  );
}

const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark";

export function GlHero({ hero }) {
  return (
    <section className="relative overflow-hidden bg-navy pt-14 pb-12 text-white lg:pt-36 lg:pb-20">
      <div className="pointer-events-none absolute -right-32 -top-10 h-72 w-72 rounded-full border border-gold/15" />
      <div className="pointer-events-none absolute -right-44 top-10 h-96 w-96 rounded-full border border-gold/10" />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-8 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <SectionLabel>{hero.label}</SectionLabel>
          <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">{hero.h1}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/75">{hero.sub}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className={cta}>Ζητήστε δωρεάν προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#covers" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">{hero.cta2}</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <ShopScene className="mx-auto w-full max-w-[560px]" />
        </motion.div>
      </div>
    </section>
  );
}
