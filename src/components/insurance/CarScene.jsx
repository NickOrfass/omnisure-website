import { motion, useReducedMotion } from "framer-motion";

const WHEEL = { transformBox: "fill-box", transformOrigin: "center" };

function Wheel({ cx, cy, spin }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="31" fill="#0b1a33" />
      <motion.g style={WHEEL} animate={spin ? { rotate: 360 } : undefined} transition={{ repeat: Infinity, ease: "linear", duration: 0.5 }}>
        <circle cx={cx} cy={cy} r="19" fill="#E8A020" />
        {[0, 45, 90, 135].map((a) => (
          <line key={a} x1={cx} y1={cy - 17} x2={cx} y2={cy + 17} stroke="#0b1a33" strokeWidth="3" strokeLinecap="round" transform={`rotate(${a} ${cx} ${cy})`} />
        ))}
        <circle cx={cx} cy={cy} r="4" fill="#0b1a33" />
      </motion.g>
    </g>
  );
}

// Animated side-view car on a moving road. Decorative only (aria-hidden); needs no image file.
export default function CarScene({ className = "" }) {
  const reduce = useReducedMotion();
  // Wheels, road and a small bounce always run, so the car visibly drives even when the OS asks for
  // reduced motion; the larger effects (sway, dust, scenery) switch off for those visitors.
  const live = !reduce;
  const drive = true;

  return (
    <svg viewBox="0 0 640 320" className={className} aria-hidden="true" role="presentation" style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}>
      <defs>
        <radialGradient id="carGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#E8A020" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E8A020" stopOpacity="0" />
        </radialGradient>
      </defs>

      <motion.circle cx="330" cy="150" r="150" fill="url(#carGlow)" style={WHEEL} animate={live ? { scale: [1, 1.06, 1] } : undefined} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} />

      {/* slow hills (parallax) */}
      <motion.g animate={live ? { x: [0, -120] } : undefined} transition={{ repeat: Infinity, duration: 22, ease: "linear" }}>
        <path d="M-120 250 Q-40 190 40 235 T200 230 T360 225 T520 230 T680 225 T840 230 V260 H-120 Z" fill="white" fillOpacity="0.06" />
      </motion.g>

      {/* roadside lamp posts and trees rushing past */}
      <motion.g animate={live ? { x: [0, -160] } : undefined} transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i} transform={`translate(${i * 160 + 40} 0)`} fillOpacity="0.16" fill="white">
            <rect x="0" y="176" width="4" height="72" rx="2" />
            <rect x="0" y="176" width="20" height="4" rx="2" />
            <circle cx="80" cy="214" r="16" />
            <rect x="78" y="226" width="4" height="22" rx="2" />
          </g>
        ))}
      </motion.g>

      {/* road */}
      <rect x="0" y="248" width="640" height="72" fill="white" fillOpacity="0.07" />
      <line x1="0" y1="249" x2="640" y2="249" stroke="white" strokeOpacity="0.2" />
      <motion.g animate={drive ? { x: [0, -90] } : undefined} transition={{ repeat: Infinity, duration: 0.45, ease: "linear" }}>
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x={i * 90} y="286" width="48" height="5" rx="2.5" fill="white" fillOpacity="0.45" />
        ))}
      </motion.g>

      {/* speed lines */}
      {[170, 195, 222].map((y, i) => (
        <motion.line key={y} x1="40" x2={110 - i * 18} y1={y} y2={y} stroke="white" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round"
          animate={live ? { x: [0, -30, 0], opacity: [0.2, 0.7, 0.2] } : undefined} transition={{ repeat: Infinity, duration: 1.4, delay: i * 0.25, ease: "easeInOut" }} />
      ))}

      {/* car + badge drive forward non-stop: off to the right, then straight back in from the left */}
      <motion.g
        initial={{ x: 0 }}
        animate={{ x: [0, 640, -500, 0] }}
        transition={{ repeat: Infinity, duration: 7, times: [0, 0.5614, 0.5615, 1], ease: "linear" }}>
      {/* dust puffs behind the car */}
      {[0, 1, 2].map((i) => (
        <motion.circle key={i} cx="108" cy="236" r="7" fill="white" fillOpacity="0.5" initial={{ opacity: 0 }}
          animate={live ? { x: [0, -70], y: [0, -14], scale: [0.6, 1.8], opacity: [0.5, 0] } : { opacity: 0 }}
          transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.4, ease: "easeOut" }} style={WHEEL} />
      ))}

      <motion.g style={{ transformBox: "view-box", transformOrigin: "320px 222px" }}
        animate={live ? { x: [0, 14, 0, -10, 0], y: [0, -3, 0, -2, 0], rotate: [0, -0.8, 0, 0.5, 0] } : { y: [0, -3, 0] }}
        transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}>
        <ellipse cx="320" cy="256" rx="190" ry="9" fill="#000" fillOpacity="0.25" />
        <path d="M120 222 V196 Q120 182 136 179 L196 170 L240 134 Q248 128 260 128 H388 Q400 128 409 136 L458 176 L506 184 Q526 188 526 206 V222 Z" fill="#ffffff" />
        <path d="M122 205 H524" stroke="#E8A020" strokeWidth="5" />
        <path d="M252 140 H338 V176 H212 Z" fill="#14305f" opacity="0.92" />
        <path d="M350 140 H392 Q398 140 403 144 L436 176 H350 Z" fill="#14305f" opacity="0.92" />
        <rect x="338" y="140" width="12" height="36" fill="#ffffff" />
        <rect x="506" y="190" width="20" height="10" rx="4" fill="#E8A020" />
        <rect x="120" y="190" width="14" height="10" rx="4" fill="#E04848" />
        <Wheel cx={200} cy={222} spin={drive} />
        <Wheel cx={448} cy={222} spin={drive} />
      </motion.g>

      {/* floating protection badge */}
      <motion.g animate={live ? { y: [0, -8, 0] } : undefined} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}>
        <path d="M330 22 L372 36 V68 Q372 94 330 112 Q288 94 288 68 V36 Z" fill="#E8A020" />
        <motion.path d="M311 66 L325 80 L351 52" fill="none" stroke="#0b1a33" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.6 }} />
      </motion.g>
      </motion.g>
    </svg>
  );
}
