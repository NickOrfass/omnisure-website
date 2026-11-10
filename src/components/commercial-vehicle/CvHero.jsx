import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";

// Το βαν σχεδιασμένο με τα πόδια του (τροχοί) στο y = 0. Οι τροχοί γυρίζουν με SMIL (ίδιο ρολόι σε όλη τη σκηνή).
export function Van({ spin = true }) {
  const wheel = (cx) => (
    <g transform={`translate(${cx} 0)`}>
      <circle r="30" fill="#0b1a33" />
      <g>
        <circle r="15" fill="#cfd8e6" />
        <path d="M0 -15 V15 M-15 0 H15 M-10.6 -10.6 L10.6 10.6 M10.6 -10.6 L-10.6 10.6" stroke="#8aa0c0" strokeWidth="2.5" />
        <circle r="5" fill="#0b1a33" />
        {spin && <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="0.7s" repeatCount="indefinite" />}
      </g>
    </g>
  );
  return (
    <g transform="translate(0 -30)">
      {/* κάθετος σκιά */}
      <ellipse cx="215" cy="32" rx="215" ry="8" fill="#000" opacity="0.25" />
      {/* χώρος φορτίου */}
      <rect x="0" y="-150" width="250" height="142" rx="10" fill="#14305f" />
      <rect x="0" y="-48" width="250" height="10" fill="#E8A020" />
      <rect x="14" y="-136" width="222" height="3" rx="1.5" fill="#fff" opacity="0.12" />
      {/* καμπίνα */}
      <path d="M250 -108 H330 Q352 -108 366 -86 L402 -42 Q416 -30 416 -12 V-8 H250 Z" fill="#2a5392" />
      <path d="M268 -96 H326 Q338 -96 346 -84 L374 -50 H268 Z" fill="#cfe3ff" opacity="0.92" />
      <path d="M272 -92 H300 L282 -54 H272 Z" fill="#fff" opacity="0.35" />
      <rect x="404" y="-26" width="20" height="16" rx="4" fill="#0b1a33" />
      <circle cx="410" cy="-40" r="5" fill="#E8A020" />
      {/* φώτα πίσω */}
      <rect x="-3" y="-40" width="6" height="22" rx="2" fill="#E8A020" />
      {wheel(82)}
      {wheel(342)}
    </g>
  );
}

// Όλη η σκηνή: ηλιοβασίλεμα, κτίρια που κινούνται αργά, δρόμος με διακεκομμένη γραμμή που «τρέχει» και ένα βαν που ταξιδεύει.
function RoadScene({ className = "", live }) {
  const buildings = [[0, 80, 54], [60, 120, 40], [110, 64, 60], [180, 140, 46], [236, 90, 52], [296, 110, 40], [346, 70, 58], [414, 132, 44], [466, 84, 56], [530, 118, 42]];
  const skyline = (dx) => buildings.map(([x, h, w], i) => <rect key={dx + i} x={x + dx} y={170 - h} width={w} height={h} fill="#0f2547" />);
  return (
    <svg viewBox="0 0 1200 240" preserveAspectRatio="xMaxYMax slice" className={className} style={{ overflow: "visible" }} aria-hidden="true" role="presentation">
      <defs>
        <radialGradient id="cv-glow"><stop offset="0" stopColor="#f4b73c" stopOpacity="0.55" /><stop offset="0.55" stopColor="#f4b73c" stopOpacity="0.18" /><stop offset="1" stopColor="#f4b73c" stopOpacity="0" /></radialGradient>
        <linearGradient id="cv-road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14305f" /><stop offset="1" stopColor="#0a1a33" /></linearGradient>
      </defs>
      {/* κτίρια — δύο στρώματα parallax */}
      <g>
        {skyline(0)}{skyline(560)}{skyline(1120)}
        {live && <animateTransform attributeName="transform" type="translate" from="0 0" to="-560 0" dur="30s" repeatCount="indefinite" />}
      </g>
      {/* ήλιος: ψηλά δεξιά, πάνω από την καμπίνα, με απαλή λάμψη */}
      <circle cx="1085" cy="6" r="130" fill="url(#cv-glow)" />
      <circle cx="1085" cy="6" r="28" fill="#f6c453" />
      {/* έδαφος και δρόμος */}
      <rect x="0" y="168" width="1200" height="80" fill="url(#cv-road)" />
      <rect x="0" y="168" width="1200" height="3" fill="#E8A020" opacity="0.5" />
      <line x1="-60" y1="214" x2="1260" y2="214" stroke="#fff" strokeOpacity="0.55" strokeWidth="5" strokeDasharray="46 36">
        {live && <animate attributeName="stroke-dashoffset" from="0" to="-82" dur="0.9s" repeatCount="indefinite" />}
      </line>
      {/* βαν */}
      <g transform="translate(700 226)">
        <g>
          <Van spin={live} />
          {live && <animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0;0 -1.5;0 0" dur="1.1s" repeatCount="indefinite" />}
        </g>
      </g>
      {/* γραμμές ταχύτητας */}
      {live && [0, 1, 2].map((k) => (
        <line key={k} x1="200" y1={196 + k * 11} x2="150" y2={196 + k * 11} stroke="#fff" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round">
          <animate attributeName="x1" values="230;120;230" keyTimes="0;0.5;1" dur={`${0.9 + k * 0.2}s`} repeatCount="indefinite" />
          <animate attributeName="x2" values="215;60;215" keyTimes="0;0.5;1" dur={`${0.9 + k * 0.2}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.8;0" dur={`${0.9 + k * 0.2}s`} repeatCount="indefinite" />
        </line>
      ))}
    </svg>
  );
}

const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark";

export function CvHero({ hero }) {
  const live = !useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-dark via-navy to-[#8a4b1b]">
      <RoadScene className="pointer-events-none absolute inset-x-0 bottom-0 block h-[max(11rem,20vw)] w-full" live={live} />
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 pb-48 pt-14 sm:pb-[max(14rem,16vw)] lg:px-8 lg:pb-[max(10rem,12.4vw)] lg:pt-36">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl text-white">
          <SectionLabel>{hero.label}</SectionLabel>
          <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">{hero.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">{hero.sub}</p>
          <p className="mt-4 max-w-2xl border-l-2 border-gold pl-4 text-white/75">{hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className={cta}>Ζητήστε δωρεάν προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#covers" className="inline-flex items-center justify-center rounded-full border border-white/35 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">{hero.cta2}</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
