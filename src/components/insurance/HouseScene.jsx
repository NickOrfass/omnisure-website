import { motion, useReducedMotion } from "framer-motion";

const BOX = { transformBox: "fill-box", transformOrigin: "center" };
const BASE = { transformBox: "fill-box", transformOrigin: "50% 100%" };

function Tree({ x, scale = 1, delay = 0 }) {
  return (
    <g transform={`translate(${x} 250) scale(${scale})`}>
      <rect x="-4" y="-34" width="8" height="34" rx="3" fill="#0b1a33" fillOpacity="0.7" />
      <motion.g style={BASE} animate={{ rotate: [-2.5, 2.5, -2.5] }} transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut", delay }}>
        <circle cx="0" cy="-52" r="28" fill="#2f7d5b" />
        <circle cx="-16" cy="-38" r="18" fill="#2f7d5b" />
        <circle cx="16" cy="-38" r="18" fill="#2a6f50" />
      </motion.g>
    </g>
  );
}

function Window({ x, delay }) {
  return (
    <g>
      <motion.rect x={x} y="190" width="38" height="32" rx="3" fill="#E8A020" animate={{ opacity: [0.75, 1, 0.75] }} transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut", delay }} />
      <path d={`M${x + 19} 190 V222 M${x} 206 H${x + 38}`} stroke="#0b1a33" strokeWidth="3" />
    </g>
  );
}

// Κινούμενο σπίτι: ζεστά παράθυρα, καπνός, δέντρα που λικνίζονται και ασπίδα προστασίας. Διακοσμητικό.
export default function HouseScene({ className = "" }) {
  const reduce = useReducedMotion();
  const live = !reduce;

  return (
    <svg viewBox="0 0 640 320" className={className} aria-hidden="true" role="presentation" style={{ maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}>
      <defs>
        <radialGradient id="houseGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#E8A020" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#E8A020" stopOpacity="0" />
        </radialGradient>
      </defs>

      <motion.circle cx="320" cy="170" r="160" fill="url(#houseGlow)" style={BOX} animate={live ? { scale: [1, 1.07, 1] } : undefined} transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }} />

      {/* twinkling stars */}
      {[[70, 40], [150, 78], [520, 52], [585, 110], [455, 30]].map(([cx, cy], i) => (
        <motion.circle key={i} cx={cx} cy={cy} r="2" fill="white" animate={{ opacity: [0.15, 0.9, 0.15] }} transition={{ repeat: Infinity, duration: 2.2 + i * 0.4, delay: i * 0.3, ease: "easeInOut" }} />
      ))}

      {/* drifting clouds */}
      <motion.g animate={live ? { x: [-160, 760] } : undefined} transition={{ repeat: Infinity, duration: 30, ease: "linear" }}>
        <g fill="white" fillOpacity="0.1"><ellipse cx="0" cy="70" rx="44" ry="13" /><ellipse cx="26" cy="62" rx="26" ry="12" /><ellipse cx="-24" cy="63" rx="22" ry="10" /></g>
      </motion.g>
      <motion.g animate={live ? { x: [-380, 640] } : undefined} transition={{ repeat: Infinity, duration: 42, ease: "linear", delay: 6 }}>
        <g fill="white" fillOpacity="0.08"><ellipse cx="0" cy="118" rx="38" ry="11" /><ellipse cx="22" cy="111" rx="22" ry="10" /></g>
      </motion.g>

      {/* birds */}
      <motion.g animate={live ? { x: [-60, 700], y: [0, -12, 0] } : undefined} transition={{ repeat: Infinity, duration: 16, ease: "linear" }}>
        <path d="M0 96 q6 -8 12 0 q6 -8 12 0" fill="none" stroke="white" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
      </motion.g>

      {/* hills + ground */}
      <path d="M0 248 Q90 196 190 236 T380 228 T560 232 T700 226 V262 H0 Z" fill="white" fillOpacity="0.06" />
      <rect x="0" y="250" width="640" height="70" fill="white" fillOpacity="0.07" />
      <line x1="0" y1="251" x2="640" y2="251" stroke="white" strokeOpacity="0.2" />
      <path d="M296 252 H344 L360 320 H280 Z" fill="white" fillOpacity="0.08" />

      <Tree x={112} scale={1.15} />
      <Tree x={178} scale={0.8} delay={0.8} />
      <Tree x={522} scale={1.1} delay={0.4} />

      {/* pulsing protection ring */}
      {[0, 1].map((i) => (
        <motion.circle key={i} cx="320" cy="190" r="70" fill="none" stroke="#E8A020" strokeWidth="2" style={BOX} initial={{ opacity: 0 }} animate={live ? { scale: [0.9, 2.1], opacity: [0.6, 0] } : { opacity: 0 }} transition={{ repeat: Infinity, duration: 3.2, delay: i * 1.6, ease: "easeOut" }} />
      ))}

      {/* house */}
      <ellipse cx="320" cy="254" rx="130" ry="8" fill="#000" fillOpacity="0.25" />
      <rect x="374" y="104" width="22" height="48" fill="#ffffff" />
      <rect x="370" y="100" width="30" height="8" rx="2" fill="#E8A020" />
      <rect x="232" y="168" width="176" height="84" fill="#ffffff" />
      <path d="M210 172 L320 94 L430 172 Z" fill="#E8A020" />
      <path d="M210 172 L320 94 L430 172" fill="none" stroke="#0b1a33" strokeOpacity="0.25" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="320" cy="140" r="11" fill="#14305f" />
      <circle cx="320" cy="140" r="5" fill="#E8A020" />
      <Window x={250} delay={0} />
      <Window x={352} delay={1.2} />
      <rect x="298" y="202" width="42" height="50" rx="4" fill="#14305f" />
      <circle cx="332" cy="228" r="2.8" fill="#E8A020" />
      <rect x="226" y="248" width="188" height="6" rx="2" fill="#0b1a33" fillOpacity="0.35" />

      {/* chimney smoke */}
      {[0, 1, 2].map((i) => (
        <motion.circle key={i} cx="385" cy="96" r="6" fill="white" fillOpacity="0.45" style={BOX} initial={{ opacity: 0 }}
          animate={{ y: [0, -46], x: [0, 16], scale: [0.6, 2], opacity: [0.5, 0] }} transition={{ repeat: Infinity, duration: 3, delay: i, ease: "easeOut" }} />
      ))}

      {/* flowers */}
      {[262, 282, 358, 378].map((x, i) => (
        <motion.g key={x} style={BASE} animate={{ rotate: [-6, 6, -6] }} transition={{ repeat: Infinity, duration: 2.4 + i * 0.3, ease: "easeInOut" }}>
          <line x1={x} y1="250" x2={x} y2="238" stroke="#2f7d5b" strokeWidth="2" />
          <circle cx={x} cy="236" r="4" fill={i % 2 ? "#ffffff" : "#E8A020"} />
        </motion.g>
      ))}

      {/* floating protection badge */}
      <motion.g animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}>
        <path d="M320 10 L358 23 V52 Q358 76 320 92 Q282 76 282 52 V23 Z" fill="#E8A020" />
        <motion.path d="M303 50 L316 63 L338 38" fill="none" stroke="#0b1a33" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.6 }} />
      </motion.g>
    </svg>
  );
}
