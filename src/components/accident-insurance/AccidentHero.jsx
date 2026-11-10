import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import SectionLabel from "@/components/SectionLabel";
import { cn } from "@/lib/utils";

const SHORT = { office: "Γραφείο", tools: "Εργαλεία", travel: "Μετακινήσεις", height: "Ύψος", sport: "Άθλημα", moto: "Μοτοσικλέτα" };

// Κεντραρισμένο hero (οι άλλες σελίδες έχουν κείμενο αριστερά και εικόνα δεξιά). Κάτω από τον τίτλο, μια σειρά
// δραστηριότητας της καθημερινότητας. Ένα χρυσό «φως» περνά από τη μία στην άλλη. Διακοσμητικό.
export default function AccidentHero({ hero, activities }) {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setOn((i) => (i + 1) % activities.length), 1800);
    return () => clearInterval(id);
  }, [reduce, activities.length]);

  return (
    <section className="relative overflow-hidden bg-navy pt-14 pb-14 text-white lg:pt-36 lg:pb-20">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_50%_40%,#000,transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-gold/15 blur-[110px]" />

      <div className="relative mx-auto max-w-4xl px-5 text-center lg:px-8">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="flex justify-center"><SectionLabel>{hero.label}</SectionLabel></div>
          <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">{hero.h1}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">{hero.sub}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark">Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#day" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold transition-colors hover:bg-white/10">{hero.cta2}</a>
          </div>
        </motion.div>

        <motion.ul aria-hidden="true" className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-3 sm:grid-cols-6" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }}>
          {activities.map((a, i) => {
            const Icon = iconFor(a.icon);
            const active = i === on;
            return (
              <li key={a.id} className="relative">
                <button type="button" tabIndex={-1} onMouseEnter={() => setOn(i)} onClick={() => setOn(i)} className={cn("relative flex w-full flex-col items-center gap-2 rounded-2xl border px-2 py-4 transition-colors duration-500", active ? "border-gold bg-gold text-navy" : "border-white/15 bg-white/5 text-white/80")}>
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                  <span className="text-[0.7rem] font-semibold leading-tight">{SHORT[a.id] ?? a.label}</span>
                </button>
                {active && <motion.span layoutId="hero-dot" transition={{ type: "spring", stiffness: 320, damping: 26 }} className="absolute -bottom-3 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gold" />}
              </li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
