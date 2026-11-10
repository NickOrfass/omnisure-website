import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Σενάριο σε τέσσερα καρέ, σαν κόμικ. Όταν η ενότητα φαίνεται, τα καρέ «ανάβουν» ένα-ένα με τη σειρά (και ξανά από την
// αρχή) και σε κάθε καρέ κινείται η δική του εικόνα. Σε μικρές οθόνες τα καρέ στοιβάζονται 2×2.
const BLUE = "#8fc2ff";

function Art({ id, on }) {
  const common = { viewBox: "0 0 160 110", className: "h-full w-full", "aria-hidden": true };
  if (id === "wet") {
    return (
      <svg {...common}>
        <rect x="0" y="80" width="160" height="30" fill="#ffffff" fillOpacity="0.1" />
        <motion.ellipse cx="80" cy="94" rx="40" ry="7" fill={BLUE} fillOpacity="0.4" animate={on ? { rx: [34, 44, 34] } : { rx: 40 }} transition={{ repeat: Infinity, duration: 1.8 }} />
        <path d="M60 80 L80 28 L100 80 Z" fill="#E8A020" />
        <path d="M80 44 V62" stroke="#0b1a33" strokeWidth="5" strokeLinecap="round" />
        <circle cx="80" cy="72" r="3.2" fill="#0b1a33" />
        {[0, 1, 2].map((i) => <motion.circle key={i} cx={30 + i * 50} cy="12" r="3" fill={BLUE} animate={on ? { y: [0, 66], opacity: [0, 1, 0] } : { opacity: 0.6 }} transition={{ repeat: Infinity, duration: 1.4, delay: i * 0.4, ease: "easeIn" }} />)}
      </svg>
    );
  }
  if (id === "slip") {
    return (
      <svg {...common}>
        <rect x="0" y="80" width="160" height="30" fill="#ffffff" fillOpacity="0.1" />
        <ellipse cx="80" cy="94" rx="46" ry="7" fill={BLUE} fillOpacity="0.4" />
        <motion.g style={{ transformOrigin: "80px 88px", transformBox: "view-box" }} animate={on ? { rotate: [0, -38, -38, 0], x: [0, 6, 6, 0] } : { rotate: -38 }} transition={{ repeat: Infinity, duration: 2.4, times: [0, 0.3, 0.8, 1] }}>
          <circle cx="80" cy="28" r="10" fill="#f3d2a8" />
          <rect x="70" y="38" width="20" height="30" rx="8" fill="#3d6aa8" />
          <path d="M74 66 L70 88 M86 66 L92 88" stroke="#0b1a33" strokeWidth="7" strokeLinecap="round" />
        </motion.g>
        {on && [0, 1].map((i) => <motion.path key={i} d="M30 40 h14" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" animate={{ x: [0, 18], opacity: [0, 0.8, 0] }} transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }} style={{ translateY: i * 12 }} />)}
      </svg>
    );
  }
  if (id === "claim") {
    return (
      <svg {...common}>
        <motion.g animate={on ? { y: [0, -4, 0], rotate: [-2, 2, -2] } : undefined} transition={{ repeat: Infinity, duration: 2.2 }} style={{ transformOrigin: "80px 55px", transformBox: "view-box" }}>
          <path d="M56 14 H92 L108 30 V92 H56 Z" fill="#ffffff" />
          <path d="M92 14 V30 H108" fill="#d9e1ee" />
          {[40, 52, 64, 76].map((y, i) => <rect key={y} x="64" y={y} width={i === 3 ? 22 : 34} height="4" rx="2" fill="#14305f" fillOpacity="0.3" />)}
          <rect x="64" y="22" width="16" height="5" rx="2" fill="#E8A020" />
        </motion.g>
        <motion.g animate={on ? { scale: [0.8, 1.1, 0.8] } : { scale: 1 }} transition={{ repeat: Infinity, duration: 1.6 }} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
          <circle cx="116" cy="32" r="13" fill="#E8A020" />
          <path d="M116 25 V34" stroke="#0b1a33" strokeWidth="4" strokeLinecap="round" />
          <circle cx="116" cy="40" r="2.2" fill="#0b1a33" />
        </motion.g>
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="40" y="22" width="68" height="76" rx="6" fill="#ffffff" fillOpacity="0.9" />
      {[40, 52, 64, 76].map((y, i) => <rect key={y} x="50" y={y} width={i === 3 ? 28 : 46} height="4" rx="2" fill="#14305f" fillOpacity="0.3" />)}
      <motion.g animate={on ? { x: [0, 26, 0], y: [0, 12, 0] } : { x: 0 }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}>
        <circle cx="64" cy="50" r="18" fill="#E8A020" fillOpacity="0.2" stroke="#E8A020" strokeWidth="5" />
        <path d="M77 63 L96 82" stroke="#E8A020" strokeWidth="7" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
}

export default function Storyboard({ story }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const n = story.frames.length;
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = setTimeout(() => setI((k) => (k + 1) % n), 2600);
    return () => clearTimeout(id);
  }, [i, inView, reduce, n]);

  return (
    <ol ref={ref} className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-12">
      {story.frames.map((f, k) => {
        const on = k === i;
        return (
          <motion.li key={f.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: k * 0.12 }} className="relative">
            <button type="button" onClick={() => setI(k)} aria-current={on ? "step" : undefined} className={cn("flex h-full w-full flex-col overflow-hidden rounded-2xl border-2 bg-white text-left transition-all duration-300", on ? "border-gold shadow-soft-lg" : "border-border")}>
              <span className="relative block h-28 bg-navy sm:h-32">
                <span className="absolute left-3 top-2 z-10 font-heading text-2xl text-gold">{k + 1}</span>
                <Art id={f.id} on={on} />
              </span>
              <span className="flex flex-1 flex-col p-4">
                <span className="font-heading text-base text-navy sm:text-lg">{f.title}</span>
                <span className="mt-1 text-xs text-steel sm:text-sm">{f.text}</span>
              </span>
            </button>
            {k < n - 1 && <span aria-hidden="true" className="absolute -right-10 top-[4.75rem] z-10 hidden h-8 w-8 items-center justify-center rounded-full border-2 border-gold bg-white text-gold-dark shadow-soft lg:flex"><ChevronRight className="h-4 w-4" strokeWidth={2.5} /></span>}
          </motion.li>
        );
      })}
    </ol>
  );
}
