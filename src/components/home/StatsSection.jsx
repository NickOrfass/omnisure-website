import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import Reveal from "@/components/Reveal";
import { upperNoTones } from "@/lib/utils";

const STATS = [
  { value: 20, suffix: "+", label: "Ασφαλιστικές Λύσεις" },
  { value: 2, suffix: "+", label: "Συνεργαζόμενοι Ασφαλιστές" },
  { value: 4000, suffix: "+", label: "Πελάτες Προστατευμένοι" },
  { value: 30, suffix: " Έτη", label: "Συνολική Εμπειρία" },
];

export function Counter({ value, suffix }) {
  // Στο build (χωρίς window) γράφεται ο τελικός αριθμός, όχι το 0 από όπου ξεκινά το animation.
  const [n, setN] = useState(() => (typeof window === "undefined" ? value : 0));
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      setN(Math.floor(p * value));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setN(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return <span ref={ref}>{n.toLocaleString("el-GR")}{suffix}</span>;
}

export default function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
      <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-gold"><span className="h-px w-8 bg-gold" /> {upperNoTones("Με τους αριθμούς")} <span className="h-px w-8 bg-gold" /></span>
          <h2 className="mt-5 text-3xl sm:text-4xl">Ένα θεμέλιο χτισμένο πάνω στην εμπιστοσύνη</h2>
          <p className="mt-4 text-white/70">Αντικαταστήστε τα στατιστικά με επαληθευμένα στοιχεία της εταιρείας πριν τη δημοσίευση.</p>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="text-center">
              <p className="text-4xl font-semibold text-gold sm:text-5xl"><Counter value={s.value} suffix={s.suffix} /></p>
              <p className="mt-3 text-sm tracking-[0.15em] text-white/70">{upperNoTones(s.label)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}