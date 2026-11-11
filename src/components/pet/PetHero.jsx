import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";

function Paw({ x, y, r = 0, delay = 0, live }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={live ? 0 : 0.55} fill="#E8A020">
      {live && <animate attributeName="opacity" values="0;0.7;0.7;0" keyTimes="0;0.15;0.7;1" dur="5.4s" begin={`${delay}s`} repeatCount="indefinite" />}
      <ellipse cx="0" cy="4" rx="8" ry="6.5" />
      <circle cx="-9" cy="-4" r="3.4" />
      <circle cx="-3.2" cy="-9" r="3.4" />
      <circle cx="3.2" cy="-9" r="3.4" />
      <circle cx="9" cy="-4" r="3.4" />
    </g>
  );
}

// Ένας σκύλος και μια γάτα κάθονται δίπλα-δίπλα κάτω από μια ασπίδα-καρδιά. Ο σκύλος κουνά την ουρά, η γάτα την κουνά αργά,
// τα μάτια τους ανοιγοκλείνουν και αποτυπώματα πατούσας εμφανίζονται διαδοχικά. Διακοσμητικό (aria-hidden), χωρίς εικόνα.
function PetScene({ className = "" }) {
  const live = !useReducedMotion();
  return (
    <svg viewBox="0 0 560 400" className={className} aria-hidden="true" role="presentation">
      <circle cx="280" cy="210" r="170" fill="#E8A020" opacity="0.13" />
      <circle cx="280" cy="210" r="124" fill="#14305f" opacity="0.05" />

      {/* ασπίδα με καρδιά */}
      <g transform="translate(280 78)">
        {live && <circle r="46" fill="none" stroke="#E8A020" strokeWidth="2">
          <animate attributeName="r" values="40;66;66" keyTimes="0;0.7;1" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.55;0;0" keyTimes="0;0.7;1" dur="2.8s" repeatCount="indefinite" />
        </circle>}
        <g>
          {live && <animateTransform attributeName="transform" type="scale" values="1;1.07;1" dur="1.6s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" keyTimes="0;0.5;1" />}
          <path d="M0 -40 L34 -28 V0 Q34 28 0 44 Q-34 28 -34 0 V-28 Z" fill="#14305f" />
          <path d="M0 -40 L34 -28 V0 Q34 28 0 44 Q-34 28 -34 0 V-28 Z" fill="none" stroke="#E8A020" strokeWidth="3" />
          <path d="M0 22 C-22 6 -18 -14 -7 -14 C-2 -14 0 -9 0 -6 C0 -9 2 -14 7 -14 C18 -14 22 6 0 22 Z" fill="#E8A020" />
        </g>
      </g>
      <path d="M262 124 Q222 150 200 174" fill="none" stroke="#14305f" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="4 7">
        {live && <animate attributeName="stroke-dashoffset" values="22;0" dur="1.6s" repeatCount="indefinite" />}
      </path>
      <path d="M298 124 Q338 150 360 186" fill="none" stroke="#14305f" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="4 7">
        {live && <animate attributeName="stroke-dashoffset" values="22;0" dur="1.6s" repeatCount="indefinite" />}
      </path>

      {/* χαλάκι */}
      <ellipse cx="280" cy="346" rx="230" ry="16" fill="#14305f" opacity="0.12" />
      <rect x="70" y="326" width="420" height="26" rx="13" fill="#2a5392" />
      <rect x="70" y="326" width="420" height="7" rx="3.5" fill="#E8A020" opacity="0.9" />

      {/* σκύλος */}
      <g>
        <g>
          {live && <animateTransform attributeName="transform" type="rotate" values="-16 232 322;18 232 322;-16 232 322" dur="0.75s" repeatCount="indefinite" calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" keyTimes="0;0.5;1" />}
          <path d="M232 322 Q276 316 280 270 Q282 252 268 256 Q268 296 232 306 Z" fill="#c98f63" />
        </g>
        <ellipse cx="190" cy="274" rx="56" ry="58" fill="#e0a864" />
        <ellipse cx="190" cy="290" rx="32" ry="36" fill="#f3d2a8" />
        <rect x="160" y="290" width="22" height="40" rx="10" fill="#e0a864" />
        <rect x="198" y="290" width="22" height="40" rx="10" fill="#e0a864" />
        <ellipse cx="171" cy="330" rx="16" ry="8" fill="#f3d2a8" />
        <ellipse cx="209" cy="330" rx="16" ry="8" fill="#f3d2a8" />
        <circle cx="190" cy="196" r="44" fill="#e0a864" />
        <g>
          {live && <animateTransform attributeName="transform" type="rotate" values="0 150 178;-5 150 178;0 150 178" dur="2.4s" repeatCount="indefinite" />}
          <ellipse cx="150" cy="198" rx="15" ry="30" fill="#c98f63" transform="rotate(10 150 198)" />
        </g>
        <g>
          {live && <animateTransform attributeName="transform" type="rotate" values="0 230 178;5 230 178;0 230 178" dur="2.4s" begin="0.3s" repeatCount="indefinite" />}
          <ellipse cx="230" cy="198" rx="15" ry="30" fill="#c98f63" transform="rotate(-10 230 198)" />
        </g>
        <ellipse cx="190" cy="212" rx="22" ry="16" fill="#f3d2a8" />
        <ellipse cx="190" cy="204" rx="8" ry="5.5" fill="#14305f" />
        <path d="M190 209 V216 M190 216 Q182 221 177 216 M190 216 Q198 221 203 216" fill="none" stroke="#14305f" strokeWidth="2" strokeLinecap="round" />
        <path d="M184 220 Q190 238 196 220 Z" fill="#e87a8c" />
        <g fill="#14305f">
          <ellipse cx="174" cy="190" rx="4.6" ry="5">{live && <animate attributeName="ry" values="5;5;0.6;5;5" keyTimes="0;0.9;0.94;0.98;1" dur="4.5s" repeatCount="indefinite" />}</ellipse>
          <ellipse cx="206" cy="190" rx="4.6" ry="5">{live && <animate attributeName="ry" values="5;5;0.6;5;5" keyTimes="0;0.9;0.94;0.98;1" dur="4.5s" repeatCount="indefinite" />}</ellipse>
        </g>
        <path d="M168 177 Q174 173 180 176 M200 176 Q206 173 212 177" fill="none" stroke="#c98f63" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M168 244 Q190 256 212 244 L210 252 Q190 264 170 252 Z" fill="#E8A020" />
        <circle cx="190" cy="258" r="5" fill="#14305f" />
      </g>

      {/* γάτα */}
      <g>
        <g>
          {live && <animateTransform attributeName="transform" type="rotate" values="-7 424 326;9 424 326;-7 424 326" dur="3.2s" repeatCount="indefinite" calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" keyTimes="0;0.5;1" />}
          <path d="M424 326 Q474 322 470 268 Q468 244 448 248" fill="none" stroke="#8f9bb0" strokeWidth="15" strokeLinecap="round" />
        </g>
        <ellipse cx="380" cy="286" rx="48" ry="52" fill="#8f9bb0" />
        <ellipse cx="380" cy="300" rx="26" ry="32" fill="#d8dee8" />
        <rect x="354" y="304" width="19" height="30" rx="9" fill="#8f9bb0" />
        <rect x="387" y="304" width="19" height="30" rx="9" fill="#8f9bb0" />
        <ellipse cx="363" cy="334" rx="14" ry="7" fill="#d8dee8" />
        <ellipse cx="397" cy="334" rx="14" ry="7" fill="#d8dee8" />
        <path d="M348 214 L342 168 L376 190 Z" fill="#8f9bb0" />
        <path d="M412 214 L418 168 L384 190 Z" fill="#8f9bb0" />
        <path d="M349 200 L347 178 L364 190 Z" fill="#f3b6c0" />
        <path d="M411 200 L413 178 L396 190 Z" fill="#f3b6c0" />
        <circle cx="380" cy="214" r="38" fill="#8f9bb0" />
        <path d="M372 182 V192 M380 180 V191 M388 182 V192" stroke="#6f7c93" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="380" cy="228" rx="15" ry="11" fill="#d8dee8" />
        <g>
          <ellipse cx="366" cy="210" rx="6.5" ry="7" fill="#E8A020">{live && <animate attributeName="ry" values="7;7;0.8;7;7" keyTimes="0;0.86;0.9;0.94;1" dur="5s" repeatCount="indefinite" />}</ellipse>
          <ellipse cx="394" cy="210" rx="6.5" ry="7" fill="#E8A020">{live && <animate attributeName="ry" values="7;7;0.8;7;7" keyTimes="0;0.86;0.9;0.94;1" dur="5s" repeatCount="indefinite" />}</ellipse>
          <ellipse cx="366" cy="210" rx="2" ry="5.5" fill="#14305f" />
          <ellipse cx="394" cy="210" rx="2" ry="5.5" fill="#14305f" />
        </g>
        <path d="M376 223 H384 L380 228 Z" fill="#e87a8c" />
        <path d="M380 228 Q374 234 368 231 M380 228 Q386 234 392 231" fill="none" stroke="#14305f" strokeWidth="1.8" strokeLinecap="round" />
        <g stroke="#14305f" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round">
          <path d="M366 227 L346 223 M366 231 L346 233 M394 227 L414 223 M394 231 L414 233" />
        </g>
      </g>

      {/* αποτυπώματα */}
      <Paw x={96} y={372} r={-70} delay={0} live={live} />
      <Paw x={140} y={380} r={-70} delay={0.7} live={live} />
      <Paw x={410} y={376} r={70} delay={1.4} live={live} />
      <Paw x={454} y={368} r={70} delay={2.1} live={live} />
      <Paw x={498} y={376} r={70} delay={2.8} live={live} />
    </svg>
  );
}

const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-dark";

export function PetHero({ hero }) {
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
            <Link to="/contact" className={cta}>Ζητήστε προσφορά για το κατοικίδιό σας <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#covers" className="inline-flex items-center justify-center rounded-full border-2 border-navy/20 px-7 py-3.5 font-semibold text-navy transition-colors hover:border-gold hover:bg-gold-light">{hero.cta2}</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <PetScene className="mx-auto w-full max-w-[560px]" />
        </motion.div>
      </div>
    </section>
  );
}
