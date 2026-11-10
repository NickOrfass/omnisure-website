import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, FolderOpen } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";

// «Φάκελος αποζημίωσης»: τρεις γραμμές που ολοκληρώνονται διαδοχικά (με μπάρα προόδου) και ξαναρχίζουν. Διακοσμητικό, χωρίς
// πραγματικά δεδομένα και χωρίς χρόνους.
function Tracker({ hero }) {
  const reduce = useReducedMotion();
  const n = hero.trackerRows.length;
  const [step, setStep] = useState(reduce ? n : 0);
  useEffect(() => {
    if (reduce) return;
    const id = setTimeout(() => setStep((s) => (s >= n ? 0 : s + 1)), step >= n ? 2600 : 1500);
    return () => clearTimeout(id);
  }, [step, n, reduce]);
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[460px]">
      <div className="absolute -inset-6 rounded-[2rem] bg-gold/15 blur-3xl" />
      <div className="relative rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-sm sm:p-7">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-navy"><FolderOpen className="h-6 w-6" strokeWidth={1.8} /></span>
          <div className="flex-1">
            <p className="font-heading text-xl text-white">{hero.trackerTitle}</p>
            <div className="mt-1 flex gap-1">{[0, 1, 2, 3, 4, 5].map((k) => <span key={k} className="h-1 w-5 rounded-full bg-white/25" />)}</div>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-bold transition-colors duration-500 ${step >= n ? "bg-gold text-navy" : "bg-white/15 text-white/70"}`}>{Math.min(step, n)}/{n}</span>
        </div>
        <ul className="mt-6 space-y-3">
          {hero.trackerRows.map((r, i) => {
            const done = step > i;
            const active = step === i && !reduce;
            return (
              <li key={r} className="relative overflow-hidden rounded-2xl bg-navy-dark/60 px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-500 ${done ? "border-gold bg-gold text-navy" : "border-white/30 text-transparent"}`}>
                    {done ? <Check className="h-4 w-4" strokeWidth={3.5} /> : active ? <span className="h-2 w-2 animate-ping rounded-full bg-gold" /> : null}
                  </span>
                  <span className={`text-sm font-semibold transition-colors duration-500 ${done ? "text-white" : "text-white/60"}`}>{r}</span>
                </div>
                <motion.span className="absolute bottom-0 left-0 h-0.5 bg-gold" initial={false} animate={{ width: done ? "100%" : active ? "100%" : "0%" }} transition={{ duration: active ? 1.4 : 0.4, ease: "linear" }} />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark";

export function ClaimsHero({ hero }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-[#1c4278] pt-14 pb-14 text-white lg:pt-36 lg:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-gold/15" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-6 h-[30rem] w-[30rem] rounded-full border border-gold/10" />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <SectionLabel>{hero.label}</SectionLabel>
          <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">{hero.h1}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/75">{hero.sub}</p>
          <p className="mt-4 max-w-xl border-l-2 border-gold pl-4 text-white/70">{hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className={cta}>{hero.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#steps" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">{hero.cta2}</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <Tracker hero={hero} />
        </motion.div>
      </div>
    </section>
  );
}
