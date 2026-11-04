import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Διάγραμμα «κέντρου και ακτίνων»: οι παράγοντες κόστους γύρω από το ασφάλιστρο, με έναν που φωτίζεται κάθε φορά.
export default function CostHub({ factors, center }) {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const n = factors.length;

  useEffect(() => {
    if (hover) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), 1600);
    return () => clearInterval(id);
  }, [hover, n]);

  const spot = (i) => {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2;
    return { x: 80 + 64 * Math.cos(a), y: 55 + 40 * Math.sin(a) };
  };

  return (
    <>
      {/* Μεγάλες οθόνες: δαχτυλίδι */}
      <div className="relative mx-auto hidden aspect-[16/11] w-full max-w-[780px] md:block" onMouseLeave={() => setHover(false)}>
        <svg viewBox="0 0 160 110" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <ellipse cx="80" cy="55" rx="64" ry="40" fill="none" stroke="#14305f" strokeOpacity="0.12" strokeDasharray="1.5 2.5" />
          {factors.map((_, i) => {
            const p = spot(i);
            const on = i === active;
            return <motion.line key={i} x1="80" y1="55" x2={p.x} y2={p.y} stroke="#E8A020" strokeWidth={on ? 0.9 : 0.4} initial={{ strokeOpacity: 0.28 }} animate={{ strokeOpacity: on ? 1 : 0.28 }} transition={{ duration: 0.4 }} />;
          })}
        </svg>

        <div className="absolute left-1/2 top-1/2 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
          {[0, 1].map((i) => (
            <span key={i} aria-hidden="true" className="pulse-ring absolute inset-0 rounded-full border-2 border-gold/50" style={{ animationDelay: `-${i * 1.5}s` }} />
          ))}
          <span className="relative flex h-full w-full items-center justify-center rounded-full bg-navy p-4 text-center font-heading text-xl leading-tight text-white shadow-soft-lg">{center}</span>
        </div>

        {factors.map((f, i) => {
          const p = spot(i);
          const on = i === active;
          return (
            <button
              key={f}
              type="button"
              onMouseEnter={() => { setHover(true); setActive(i); }}
              onFocus={() => { setHover(true); setActive(i); }}
              style={{ left: `${(p.x / 160) * 100}%`, top: `${(p.y / 110) * 100}%` }}
              className={cn("absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold shadow-soft transition-all duration-300", on ? "scale-110 border-gold bg-gold text-navy shadow-soft-lg" : "border-border bg-white text-navy")}
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* Μικρές οθόνες: πλέγμα */}
      <ul className="grid grid-cols-2 gap-2.5 md:hidden">
        <li className="col-span-2 rounded-2xl bg-navy px-4 py-3 text-center font-heading text-lg text-white">{center}</li>
        {factors.map((f, i) => (
          <li key={f} className={cn("rounded-2xl border px-3 py-3 text-center text-sm font-semibold transition-colors duration-300", i === active ? "border-gold bg-gold text-navy" : "border-border bg-white text-navy", i === n - 1 && n % 2 === 1 && "col-span-2")}>{f}</li>
        ))}
      </ul>
    </>
  );
}
