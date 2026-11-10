import { motion, useReducedMotion } from "framer-motion";

const BOX = { transformBox: "fill-box", transformOrigin: "center" };
const SKIN = "#f3d2a8";
const SEAL = (() => {
  const pts = [];
  for (let i = 0; i < 24; i += 1) {
    const r = i % 2 === 0 ? 12 : 10;
    const a = (Math.PI * 2 * i) / 24 - Math.PI / 2;
    pts.push((498 + r * Math.cos(a)).toFixed(2) + " " + (78 + r * Math.sin(a)).toFixed(2));
  }
  return "M" + pts.join(" L") + " Z";
})();

// Σκηνή γραφείου (διακοσμητική, aria-hidden): ένας επαγγελματίας κάθεται στο γραφείο του και δουλεύει στην οθόνη του.
// Υπάρχει φωτιστικό γραφείου, φλιτζάνι με ατμό, στοίβα εγγράφων, πιστοποιητικό στον τοίχο και βιβλιοθήκη με φυτό.
export default function OfficeScene({ className = "" }) {
  const reduce = useReducedMotion();
  const live = !reduce;
  const loop = (extra = {}) => ({ repeat: Infinity, ease: "easeInOut", ...extra });

  return (
    <svg viewBox="0 0 560 340" className={className} aria-hidden="true" role="presentation">
      <defs>
        <radialGradient id="offGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#E8A020" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#E8A020" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lampCone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8A020" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#E8A020" stopOpacity="0" />
        </linearGradient>
      </defs>

      <motion.circle cx="300" cy="170" r="165" fill="url(#offGlow)" style={BOX} animate={live ? { scale: [1, 1.05, 1] } : undefined} transition={loop({ duration: 4 })} />

      {/* βιβλιοθήκη + φυτό */}
      <g>
        <rect x="28" y="92" width="124" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.45" />
        {[[36, 60, 12, "#ffffff", 0.5], [50, 52, 10, "#E8A020", 0.9], [62, 64, 14, "#ffffff", 0.35], [78, 56, 11, "#8fa6c8", 0.8]].map(([x, y, w, c, o], i) => <rect key={i} x={x} y={y} width={w} height={92 - y} rx="2" fill={c} fillOpacity={o} />)}
        <rect x="112" y="76" width="22" height="16" rx="3" fill="#ffffff" fillOpacity="0.6" />
        <motion.g style={{ transformOrigin: "123px 76px", transformBox: "view-box" }} animate={live ? { rotate: [-2, 2, -2] } : undefined} transition={loop({ duration: 5 })}>
          <ellipse cx="116" cy="62" rx="5" ry="13" fill="#6fb59a" transform="rotate(-24 116 62)" />
          <ellipse cx="130" cy="62" rx="5" ry="13" fill="#6fb59a" transform="rotate(24 130 62)" />
          <ellipse cx="123" cy="58" rx="5" ry="15" fill="#8cc9ae" />
        </motion.g>
      </g>

      {/* πιστοποιητικό στον τοίχο */}
      <g>
        <rect x="452" y="30" width="92" height="66" rx="4" fill="#ffffff" fillOpacity="0.1" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="3" />
        <rect x="464" y="42" width="68" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.5" />
        <rect x="472" y="53" width="52" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.3" />
        <rect x="472" y="60" width="52" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.3" />
        <path d="M489 80 L482 108 L491 102 L497 110 L501 82 Z" fill="#c9821a" />
        <path d="M507 80 L514 108 L505 102 L499 110 L495 82 Z" fill="#a96a12" />
        <path d={SEAL} fill="#E8A020" />
        <circle cx="498" cy="78" r="7" fill="none" stroke="#14305f" strokeOpacity="0.5" strokeWidth="1.6" />
        <circle cx="498" cy="78" r="3" fill="#14305f" fillOpacity="0.35" />
      </g>

      {/* φωτιστικό γραφείου */}
      <g>
        <motion.path d="M62 164 L118 164 L158 270 L22 270 Z" fill="url(#lampCone)" animate={live ? { opacity: [0.75, 1, 0.75] } : undefined} transition={loop({ duration: 3.8 })} />
        <ellipse cx="58" cy="270" rx="26" ry="5" fill="#ffffff" fillOpacity="0.75" />
        <path d="M58 267 L122 204" fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M122 204 L92 142" fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="122" cy="204" r="5" fill="#E8A020" />
        <circle cx="92" cy="142" r="4" fill="#E8A020" />
        <path d="M82 142 L102 142 L120 166 L64 166 Z" fill="#E8A020" />
        <path d="M64 166 H120" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* γραφείο */}
      <rect x="0" y="272" width="560" height="68" fill="#ffffff" fillOpacity="0.1" />
      <line x1="0" y1="272.5" x2="560" y2="272.5" stroke="#ffffff" strokeOpacity="0.3" />

      {/* καρέκλα + επαγγελματίας */}
      <rect x="246" y="136" width="88" height="140" rx="22" fill="#0b1a33" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="2" />
      <motion.g animate={live ? { y: [0, -1.5, 0] } : undefined} transition={loop({ duration: 2.4 })}>
        <path d="M246 272 V178 Q246 154 270 150 H310 Q334 154 334 178 V272 Z" fill="#3d6aa8" />
        <path d="M280 150 L290 178 L300 150 Z" fill="#ffffff" />
        <path d="M290 168 L285 176 L290 204 L295 176 Z" fill="#E8A020" />
        <rect x="282" y="132" width="16" height="22" rx="6" fill="#e9c39a" />
        <motion.g animate={live ? { rotate: [-1.5, 1.5, -1.5] } : undefined} transition={loop({ duration: 3.2 })} style={{ transformOrigin: "290px 140px", transformBox: "view-box" }}>
          <circle cx="263" cy="116" r="5" fill="#e9c39a" />
          <circle cx="317" cy="116" r="5" fill="#e9c39a" />
          <circle cx="290" cy="114" r="26" fill={SKIN} />
          <path d="M263 112 Q263 86 290 86 Q317 86 317 112 Q307 99 290 99 Q273 99 263 112 Z" fill="#3a2b2b" />
          <circle cx="281" cy="117" r="2.2" fill="#0b1a33" />
          <circle cx="299" cy="117" r="2.2" fill="#0b1a33" />
          <path d="M283 127 Q290 132 297 127" fill="none" stroke="#0b1a33" strokeWidth="2" strokeLinecap="round" />
        </motion.g>
        <motion.path d="M252 168 L236 214 L270 250" fill="none" stroke="#3d6aa8" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" animate={live ? { y: [0, 2.5, 0] } : undefined} transition={loop({ duration: 0.5 })} />
        <motion.path d="M328 168 L344 214 L310 250" fill="none" stroke="#3d6aa8" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" animate={live ? { y: [2.5, 0, 2.5] } : undefined} transition={loop({ duration: 0.5 })} />
      </motion.g>

      {/* υπολογιστής: οθόνη γραφείου (πίσω όψη) */}
      <path d="M278 256 H302 L308 272 H272 Z" fill="#c8d3e6" />
      <rect x="262" y="270" width="56" height="4" rx="2" fill="#e4eaf4" />
      <rect x="236" y="186" width="108" height="72" rx="8" fill="#e4eaf4" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />
      <rect x="236" y="186" width="108" height="10" rx="8" fill="#c8d3e6" />
      <g transform="translate(290 226) scale(0.3)">
        <path d="M0 -50 L44 -35 V0 Q44 30 0 50 Q-44 30 -44 0 V-35 Z" fill="#E8A020" />
      </g>
      <motion.circle cx="333" cy="191" r="2.2" fill="#E8A020" animate={live ? { opacity: [1, 0.25, 1] } : undefined} transition={loop({ duration: 1.8 })} />

      {/* φλιτζάνι με ατμό */}
      <g>
        <rect x="362" y="240" width="28" height="32" rx="6" fill="#ffffff" />
        <path d="M390 247 q11 0 11 9 q0 9 -11 9" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
        {[369, 376, 383].map((x, i) => (
          <motion.path key={x} d={`M${x} 234 q-5 -7 0 -14 q5 -7 0 -14`} fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2.5" strokeLinecap="round" animate={live ? { y: [0, -9], opacity: [0, 0.7, 0] } : { opacity: 0 }} transition={{ repeat: Infinity, duration: 2.6, delay: i * 0.6, ease: "easeOut" }} />
        ))}
      </g>

      {/* στοίβα εγγράφων + στυλό που ακουμπά πάνω */}
      <g>
        <rect x="428" y="252" width="104" height="20" rx="3" fill="#ffffff" fillOpacity="0.5" />
        <rect x="430" y="241" width="100" height="14" rx="3" fill="#ffffff" fillOpacity="0.72" />
        <rect x="433" y="230" width="94" height="14" rx="3" fill="#ffffff" />
        <rect x="442" y="234" width="38" height="3" rx="1.5" fill="#14305f" fillOpacity="0.35" />
        <rect x="442" y="239" width="26" height="3" rx="1.5" fill="#14305f" fillOpacity="0.25" />
        <path d="M456 226 L508 224" stroke="#14305f" strokeWidth="5" strokeLinecap="round" />
        <path d="M456 226 L451 226.2" stroke="#E8A020" strokeWidth="5" strokeLinecap="round" />
        <path d="M512 223 V236 q0 4 -4 4 q-4 0 -4 -4 V226" fill="none" stroke="#E8A020" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}
