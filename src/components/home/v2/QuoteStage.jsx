import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import { TESTIMONIALS } from "@/components/home/Testimonials";
import { cn } from "@/lib/utils";

const INTERVAL = 7000;

export default function QuoteStage() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = TESTIMONIALS.length;
  const t = TESTIMONIALS[i];

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setI((x) => (x + 1) % n), INTERVAL);
    return () => clearTimeout(id);
  }, [paused, i, n]);

  return (
    <section className="relative overflow-hidden bg-navy py-12 text-white lg:py-16" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
      <div className="pointer-events-none absolute -left-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-gold/15 blur-[110px]" />
      <Quote aria-hidden="true" className="pointer-events-none absolute right-[6%] top-10 h-56 w-56 rotate-180 text-gold/10 lg:h-80 lg:w-80" strokeWidth={1} />

      <div className="relative mx-auto max-w-4xl px-5 lg:px-8">
        <div className="text-center">
          <div className="flex justify-center"><SectionLabel>Μαρτυρίες</SectionLabel></div>
          <h2 className="mt-5 text-3xl sm:text-4xl">Οι πελάτες μας εμπιστεύονται</h2>
        </div>

        <div className="mt-8 min-h-[400px] sm:min-h-[330px]">
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45 }} className="text-center">
              <div className="flex justify-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="h-5 w-5 fill-gold" />)}
              </div>
              <blockquote className={cn("mt-5 text-balance font-heading", t.quote.length > 220 ? "text-base leading-relaxed sm:text-lg lg:text-xl lg:leading-[1.55]" : "text-2xl leading-snug sm:text-3xl lg:text-[2.35rem] lg:leading-[1.25]")}>“{t.quote}”</blockquote>
              <figcaption className="mt-6 inline-flex items-center gap-4 text-left">
                {t.photo
                  ? <img src={t.photo} alt={`Φωτογραφία: ${t.name}`} className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-gold" />
                  : <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold font-heading text-2xl text-navy">{t.name.charAt(0)}</span>}
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-sm text-white/65">{t.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button type="button" onClick={() => setI((i - 1 + n) % n)} aria-label="Προηγούμενη μαρτυρία" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 transition-colors hover:border-gold hover:bg-gold hover:text-navy"><ChevronLeft className="h-5 w-5" /></button>
          <div className="flex w-full max-w-xs gap-2">
            {TESTIMONIALS.map((_, j) => (
              <button key={j} type="button" onClick={() => setI(j)} aria-label={`Μετάβαση στη μαρτυρία ${j + 1}`} className="group flex-1 py-3">
                <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/20">
                  {j < i && <span className="absolute inset-0 bg-gold" />}
                  {j === i && <span key={`${i}-${paused}`} className={cn("absolute inset-0 bg-gold", !paused && "animate-draw-line")} style={paused ? undefined : { animationDuration: `${INTERVAL}ms`, animationTimingFunction: "linear" }} />}
                </span>
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setI((i + 1) % n)} aria-label="Επόμενη μαρτυρία" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 transition-colors hover:border-gold hover:bg-gold hover:text-navy"><ChevronRight className="h-5 w-5" /></button>
        </div>

      </div>
    </section>
  );
}
