import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import OfficeScene from "@/components/professional-liability/OfficeScene";

// Hero με δύο στοιχεία: (1) μια λέξη που εναλλάσσεται σαν «κουλοχέρης» (οι ειδικότητες) και (2) μια σκηνή όπου μικρά
// έγγραφα-απαιτήσεις πετούν προς μια χρυσή ασπίδα, χτυπούν πάνω της και διαλύονται σε κύμα, ενώ η ασπίδα απορροφά το
// χτύπημα. Διακοσμητικό (aria-hidden), χωρίς εικόνα.
function RotatingWord({ words }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
  const list = words.map(cap);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((k) => (k + 1) % list.length), 2400);
    return () => clearInterval(id);
  }, [reduce, list.length]);
  return (
    <p className="mt-6 flex flex-wrap items-baseline gap-x-3 text-white/80" aria-label={"Για " + list[i]}>
      <span className="text-xl">Για</span>
      <span className="relative inline-grid overflow-hidden" aria-hidden="true">
        {list.map((w) => <span key={w} className="invisible col-start-1 row-start-1 whitespace-nowrap pb-1.5 font-heading text-[1.7rem] sm:text-3xl">{w}</span>)}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={list[i]} initial={{ y: "105%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-105%", opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="relative col-start-1 row-start-1 justify-self-start whitespace-nowrap pb-1.5 font-heading text-[1.7rem] text-gold sm:text-3xl">
            {list[i]}
            <motion.span className="absolute inset-x-0 bottom-0 h-[3px] origin-left rounded-full bg-gold/70" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }} />
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}

const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark";

export function ProHero({ hero, words }) {
  return (
    <section className="relative overflow-hidden bg-navy pt-14 pb-14 text-white lg:pt-36 lg:pb-20">
      <div className="pointer-events-none absolute -right-32 -top-10 h-72 w-72 rounded-full border border-gold/15" />
      <div className="pointer-events-none absolute -right-44 top-10 h-96 w-96 rounded-full border border-gold/10" />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <SectionLabel>{hero.label}</SectionLabel>
          <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">{hero.h1}</h1>
          <RotatingWord words={words} />
          <p className="mt-5 max-w-xl text-lg text-white/75">{hero.sub}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className={cta}>Ζητήστε δωρεάν προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#covers" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">{hero.cta2}</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <OfficeScene className="mx-auto w-full max-w-[560px]" />
        </motion.div>
      </div>
    </section>
  );
}
