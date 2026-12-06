import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import { iconFor } from "@/components/insurance/icons";

// Δωμάτιο νοσηλείας τη νύχτα: το φεγγάρι φωτίζει το κρεβάτι, αστέρια τρεμοπαίζουν και ένα πεφταστέρι περνά, η γραμμή του monitor
// κυλά, το παιδί κοιμάται και αναπνέει με το αρκουδάκι δίπλα του, ο γονέας σκύβει με στοργή, ανοιγοκλείνει τα μάτια και
// κρατά το χέρι του, ενώ καρδιές ανεβαίνουν και ένα μπαλόνι αιωρείται. Διακοσμητικό (aria-hidden), χωρίς εικόνα.
// Με reduced motion μένει στατικό.
const ECG = "M0 0 " + Array.from({ length: 7 }, (_, i) => { const o = i * 60; return `H${o + 14} L${o + 20} -12 L${o + 27} 12 L${o + 33} -22 L${o + 40} 8 L${o + 46} 0 H${o + 60}`; }).join(" ");
const SINE = "0.4 0 0.6 1;0.4 0 0.6 1";

function Heart({ x, y, delay, live }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={live ? 0 : 0.9}>
      <path d="M0 7 C-10 -2 -8 -10 -3.5 -10 C-1.5 -10 0 -8 0 -6.5 C0 -8 1.5 -10 3.5 -10 C8 -10 10 -2 0 7 Z" fill="#E8A020">
        {live && <animateTransform attributeName="transform" type="scale" values="0.6;1;1;0.8" keyTimes="0;0.2;0.7;1" dur="3.8s" begin={`${delay}s`} repeatCount="indefinite" />}
      </path>
      {live && <animateTransform attributeName="transform" type="translate" values="0 0;7 -20;-6 -42;4 -66" keyTimes="0;0.35;0.7;1" dur="3.8s" begin={`${delay}s`} repeatCount="indefinite" additive="sum" calcMode="spline" keySplines="0.3 0 0.7 1;0.3 0 0.7 1;0.3 0 0.7 1" />}
      {live && <animate attributeName="opacity" values="0;1;0.9;0" keyTimes="0;0.15;0.7;1" dur="3.8s" begin={`${delay}s`} repeatCount="indefinite" />}
    </g>
  );
}

function Zzz({ delay, live }) {
  return (
    <g opacity={live ? 0 : 0.7}>
      <text x="168" y="214" fontSize="17" fontWeight="700" fill="#fff" fontFamily="sans-serif">z</text>
      {live && <animateTransform attributeName="transform" type="translate" values="0 0;14 -22;26 -46" dur="3.6s" begin={`${delay}s`} repeatCount="indefinite" />}
      {live && <animate attributeName="opacity" values="0;0.85;0" dur="3.6s" begin={`${delay}s`} repeatCount="indefinite" />}
    </g>
  );
}

function RoomScene({ className = "" }) {
  const live = !useReducedMotion();
  return (
    <svg viewBox="0 0 560 420" className={className} aria-hidden="true" role="presentation">
      <defs>
        <clipPath id="ch-room"><rect x="20" y="24" width="520" height="340" rx="26" /></clipPath>
        <clipPath id="ch-monitor"><rect x="388" y="66" width="110" height="68" rx="6" /></clipPath>
        <clipPath id="ch-window"><rect x="54" y="52" width="150" height="120" rx="8" /></clipPath>
        <linearGradient id="ch-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1d3f" /><stop offset="1" stopColor="#24468a" /></linearGradient>
        <linearGradient id="ch-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fde9b8" stopOpacity="0.2" /><stop offset="1" stopColor="#fde9b8" stopOpacity="0" /></linearGradient>
      </defs>

      {/* δωμάτιο */}
      <g clipPath="url(#ch-room)">
        <rect x="20" y="24" width="520" height="340" fill="#fff" fillOpacity="0.05" />
        <rect x="20" y="318" width="520" height="46" fill="#000" fillOpacity="0.16" />
        {/* φως του φεγγαριού πάνω στο κρεβάτι */}
        <path d="M60 172 H204 L360 322 H110 Z" fill="url(#ch-beam)">
          {live && <animate attributeName="opacity" values="0.7;1;0.7" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines={SINE} keyTimes="0;0.5;1" />}
        </path>
      </g>

      {/* παράθυρο με φεγγάρι */}
      <rect x="48" y="46" width="162" height="132" rx="12" fill="#fff" fillOpacity="0.14" />
      <g clipPath="url(#ch-window)">
        <rect x="54" y="52" width="150" height="120" fill="url(#ch-sky)" />
        <circle cx="146" cy="92" r="30" fill="#fde9b8" opacity="0.14">
          {live && <animate attributeName="r" values="28;34;28" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines={SINE} keyTimes="0;0.5;1" />}
        </circle>
        <path d="M140 74 a24 24 0 1 0 22 36 a19 19 0 1 1 -22 -36 Z" fill="#fde9b8" />
        {[[82, 86, 0], [112, 124, 0.8], [176, 142, 1.6], [90, 150, 2.4], [186, 68, 1.2]].map(([x, y, d]) => (
          <path key={x} transform={`translate(${x} ${y})`} d="M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z" fill="#fff">
            {live && <animate attributeName="opacity" values="0.2;1;0.2" dur="2.8s" begin={`${d}s`} repeatCount="indefinite" />}
          </path>
        ))}
        {/* πεφταστέρι */}
        <g opacity={live ? 0 : 0}>
          {live && <animateTransform attributeName="transform" type="translate" values="-30 -10;160 70" keyTimes="0;1" dur="9s" repeatCount="indefinite" />}
          {live && <animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;0.55;0.6;0.7;1" dur="9s" repeatCount="indefinite" />}
          <path d="M120 70 L96 62" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" /><circle cx="122" cy="71" r="2.6" fill="#fff" />
        </g>
        <g fill="#fff" opacity="0.16">
          {live && <animateTransform attributeName="transform" type="translate" values="-70 0;230 0" dur="28s" repeatCount="indefinite" />}
          <ellipse cx="40" cy="128" rx="30" ry="9" /><ellipse cx="62" cy="121" rx="20" ry="9" />
        </g>
      </g>
      <path d="M129 52 V172 M54 112 H204" stroke="#fff" strokeOpacity="0.45" strokeWidth="4" />
      <rect x="44" y="172" width="170" height="8" rx="4" fill="#fff" fillOpacity="0.3" />

      {/* μπαλόνι */}
      <g>
        {live && <animateTransform attributeName="transform" type="translate" values="0 0;6 -12;0 0;-6 -6;0 0" dur="6s" repeatCount="indefinite" calcMode="spline" keySplines={`${SINE};${SINE}`} keyTimes="0;0.25;0.5;0.75;1" />}
        <path d="M300 168 Q292 196 304 222 Q312 244 300 262" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="300" cy="130" rx="30" ry="38" fill="#E8A020" />
        <path d="M300 168 l-6 9 h12 Z" fill="#E8A020" />
        <ellipse cx="289" cy="116" rx="7" ry="12" fill="#fff" opacity="0.35" transform="rotate(20 289 116)" />
        <path d="M300 148 C286 136 288 122 296 122 C299 122 300 125 300 127 C300 125 301 122 304 122 C312 122 314 136 300 148 Z" fill="#fff" opacity="0.92" />
      </g>

      {/* monitor */}
      <rect x="380" y="58" width="126" height="84" rx="12" fill="#0b1d3f" stroke="#fff" strokeOpacity="0.3" strokeWidth="3" />
      <rect x="388" y="66" width="110" height="68" rx="6" fill="#071733" />
      <g clipPath="url(#ch-monitor)">
        <g transform="translate(388 112)">
          <path d={ECG} fill="none" stroke="#7cc47a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            {live && <animateTransform attributeName="transform" type="translate" values="0 0;-60 0" dur="1.6s" repeatCount="indefinite" />}
          </path>
        </g>
        <text x="458" y="88" fontSize="15" fontWeight="700" fill="#7cc47a" fontFamily="sans-serif">78</text>
        <g transform="translate(443 73)">
          <path d="M0 6 C-7 0 -6 -6 -2.5 -6 C-1 -6 0 -5 0 -3.5 C0 -5 1 -6 2.5 -6 C6 -6 7 0 0 6 Z" fill="#E8A020">
            {live && <animateTransform attributeName="transform" type="scale" values="1;1.25;1;1" keyTimes="0;0.15;0.3;1" dur="1.6s" repeatCount="indefinite" />}
          </path>
        </g>
      </g>
      <path d="M442 142 V176 M424 176 H460" stroke="#fff" strokeOpacity="0.3" strokeWidth="5" strokeLinecap="round" />

      {/* κρεβάτι */}
      <path d="M62 236 V330 M458 270 V330" stroke="#fff" strokeOpacity="0.75" strokeWidth="9" strokeLinecap="round" />
      <rect x="54" y="226" width="14" height="60" rx="7" fill="#fff" fillOpacity="0.85" />
      <rect x="62" y="282" width="400" height="30" rx="10" fill="#fff" fillOpacity="0.9" />
      <rect x="74" y="266" width="372" height="24" rx="12" fill="#fff" fillOpacity="0.95" />
      <ellipse cx="124" cy="258" rx="54" ry="17" fill="#fde9b8" />

      {/* αρκουδάκι */}
      <g>
        {live && <animateTransform attributeName="transform" type="rotate" values="-2 92 262;2 92 262;-2 92 262" dur="4.5s" repeatCount="indefinite" calcMode="spline" keySplines={SINE} keyTimes="0;0.5;1" />}
        <circle cx="80" cy="244" r="6" fill="#a9703f" /><circle cx="100" cy="244" r="6" fill="#a9703f" />
        <ellipse cx="90" cy="266" rx="13" ry="14" fill="#c98a4f" />
        <circle cx="90" cy="248" r="12" fill="#c98a4f" />
        <ellipse cx="90" cy="252" rx="5.5" ry="4.2" fill="#f0d2a8" />
        <circle cx="85.5" cy="246" r="1.6" fill="#3b2a1d" /><circle cx="94.5" cy="246" r="1.6" fill="#3b2a1d" /><circle cx="90" cy="250.5" r="1.6" fill="#3b2a1d" />
        <path d="M86 272 Q90 276 94 272" fill="none" stroke="#e8b7b0" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* παιδί */}
      <g>
        <path d="M150 246 Q150 262 158 270 H176 V246 Z" fill="#5bb5c9" />
        <circle cx="136" cy="240" r="26" fill="#f4d2b0" />
        <path d="M110 236 Q108 208 136 210 Q164 210 162 234 Q152 218 134 222 Q118 224 110 236 Z" fill="#6b4a2e" />
        <path d="M124 243 q5 4 10 0 M143 243 q5 4 10 0" fill="none" stroke="#6b4a2e" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M132 254 q6 4 12 0" fill="none" stroke="#c0706b" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="121" cy="251" r="4.8" fill="#f0a6a0" opacity="0.7" /><circle cx="152" cy="251" r="4.8" fill="#f0a6a0" opacity="0.7" />
        {live && <animateTransform attributeName="transform" type="translate" values="0 0;0 -1.5;0 0" dur="3.4s" repeatCount="indefinite" calcMode="spline" keySplines={SINE} keyTimes="0;0.5;1" />}
      </g>
      <Zzz delay={0} live={live} /><Zzz delay={1.2} live={live} />

      {/* κουβέρτα που αναπνέει */}
      <g>
        {live && <animateTransform attributeName="transform" type="translate" values="0 0;0 -3.5;0 0" dur="3.4s" repeatCount="indefinite" calcMode="spline" keySplines={SINE} keyTimes="0;0.5;1" />}
        <path d="M154 264 Q154 246 176 246 H432 Q452 246 452 268 V290 H154 Z" fill="#E8A020" />
        <path d="M154 264 Q154 246 176 246 H432 Q452 246 452 268 V274 H154 Z" fill="#fff" fillOpacity="0.18" />
        {[196, 252, 308, 364].map((x) => <circle key={x} cx={x} cy="270" r="5" fill="#fff" opacity="0.4" />)}
        {/* χέρι του παιδιού που ακουμπά πάνω στην κουβέρτα */}
        <ellipse cx="418" cy="246" rx="15" ry="7.5" fill="#f4d2b0" />
        <path d="M428 242 q5 0 6 5" fill="none" stroke="#e5b78f" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* γονέας σε καρέκλα */}
      <g>
        {/* καρέκλα */}
        <rect x="528" y="214" width="12" height="100" rx="6" fill="#fff" fillOpacity="0.35" />
        <rect x="474" y="304" width="66" height="10" rx="5" fill="#fff" fillOpacity="0.4" />
        <path d="M482 314 V336 M534 314 V336" stroke="#fff" strokeOpacity="0.4" strokeWidth="6" strokeLinecap="round" />
        {/* πόδια */}
        <path d="M512 296 H470 L468 334" fill="none" stroke="#2c3e6b" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="462" cy="338" rx="14" ry="6" fill="#14305f" />
        {/* κορμός */}
        <path d="M482 214 Q500 196 524 206 L536 296 H494 Q478 262 482 214 Z" fill="#7fb2e5" />
        <path d="M482 214 Q500 196 524 206 L526 224 Q504 214 484 228 Z" fill="#fff" fillOpacity="0.2" />
        {/* κεφάλι: γέρνει ελαφρά προς το παιδί */}
        <g>
          {live && <animateTransform attributeName="transform" type="rotate" values="-3 506 196;2 506 196;-3 506 196" dur="4.5s" repeatCount="indefinite" calcMode="spline" keySplines={SINE} keyTimes="0;0.5;1" />}
          <rect x="498" y="184" width="16" height="18" rx="7" fill="#f4d2b0" />
          <circle cx="503" cy="168" r="22" fill="#f4d2b0" />
          <path d="M481 166 Q480 142 504 144 Q526 146 525 170 Q518 154 502 156 Q489 158 481 166 Z" fill="#3b2a1d" />
          <ellipse cx="494" cy="172" rx="2.4" ry="3" fill="#3b2a1d">{live && <animate attributeName="ry" values="3;3;0.4;3;3" keyTimes="0;0.9;0.94;0.98;1" dur="4s" repeatCount="indefinite" />}</ellipse>
          <ellipse cx="510" cy="172" rx="2.4" ry="3" fill="#3b2a1d">{live && <animate attributeName="ry" values="3;3;0.4;3;3" keyTimes="0;0.9;0.94;0.98;1" dur="4s" repeatCount="indefinite" />}</ellipse>
          <path d="M495 182 q8 6 16 0" fill="none" stroke="#c0706b" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="488" cy="180" r="4.2" fill="#f0a6a0" opacity="0.6" /><circle cx="517" cy="180" r="4.2" fill="#f0a6a0" opacity="0.6" />
        </g>
        {/* χέρι προς το χέρι του παιδιού */}
        <path d="M496 224 Q470 256 436 250" fill="none" stroke="#7fb2e5" strokeWidth="14" strokeLinecap="round" />
        <circle cx="432" cy="249" r="8" fill="#f4d2b0" />
      </g>

      {/* καρδιές που ανεβαίνουν από τα ενωμένα χέρια */}
      <Heart x={426} y={236} delay={0} live={live} />
      <Heart x={434} y={236} delay={1.3} live={live} />
      <Heart x={420} y={236} delay={2.5} live={live} />

      <ellipse cx="280" cy="346" rx="240" ry="10" fill="#000" opacity="0.2" />
    </svg>
  );
}

const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark";

export function ChildHealthHero({ hero }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy to-[#14305f] pt-14 pb-12 text-white lg:pt-36 lg:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(#fff 1.2px, transparent 1.2px)", backgroundSize: "26px 26px" }} />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:px-8">
        <motion.div className="order-2 lg:order-1" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}>
          <div className="rounded-[2rem] border border-white/15 bg-white/5 p-3 shadow-soft-lg backdrop-blur-sm sm:p-5">
            <RoomScene className="mx-auto w-full" />
          </div>
        </motion.div>
        <motion.div className="order-1 lg:order-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <SectionLabel>{hero.label}</SectionLabel>
          <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">{hero.h1}</h1>
          <p className="mt-4 max-w-lg text-lg text-white/75">{hero.sub}</p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {hero.badges.map((b, i) => {
              const Icon = iconFor(b.icon);
              return (
                <motion.li key={b.text} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }} className="flex items-center gap-2 rounded-full border border-gold/50 bg-white/10 py-1.5 pl-1.5 pr-4 text-sm font-semibold">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold text-navy"><Icon className="h-4 w-4" strokeWidth={2} /></span>{b.text}
                </motion.li>
              );
            })}
          </ul>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link to="/contact" className={cta}>{hero.button} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#covers" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">{hero.cta2}</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
