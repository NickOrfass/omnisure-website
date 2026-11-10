import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Lock } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";

// Ένα «τερματικό» όπου η εντολή και τα πέντε βήματα αντιμετώπισης πληκτρολογούνται ζωντανά, χαρακτήρα προς χαρακτήρα, και
// τσεκάρονται ένα-ένα. Η ενδεικτική λίστα προέρχεται από τα έξοδα που μπορεί να καλύπτει ένα πρόγραμμα. Διακοσμητικό (aria-hidden).
const CMD = "περιστατικό ασφάλειας";

function Cursor() {
  return <span className="ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] animate-pulse bg-gold" />;
}

function Terminal({ hero }) {
  const reduce = useReducedMotion();
  const lines = hero.termLines;
  const lens = lines.map((l) => l.length);
  const total = CMD.length + lens.reduce((a, b) => a + b, 0);
  const [t, setT] = useState(reduce ? total : 0);

  useEffect(() => {
    if (reduce) return;
    // τέλος γραμμής: μικρή παύση· τέλος όλων: μεγάλη παύση και επανεκκίνηση
    let boundary = t === CMD.length;
    let acc = CMD.length;
    for (const l of lens) { acc += l; if (t === acc) boundary = true; }
    const delay = t >= total ? 3000 : t === 0 ? 700 : boundary ? 520 : 38 + Math.random() * 42;
    const id = setTimeout(() => setT((x) => (x >= total ? 0 : x + 1)), delay);
    return () => clearTimeout(id);
  }, [t, total, reduce]);

  const cmdShown = CMD.slice(0, Math.min(t, CMD.length));
  const cmdDone = t >= CMD.length;
  let offset = CMD.length;
  const rows = lines.map((l, i) => {
    const count = Math.max(0, Math.min(t - offset, l.length));
    const prevDone = i === 0 ? cmdDone : t - (offset - lens[i - 1]) >= lens[i - 1];
    offset += l.length;
    return { text: l.slice(0, count), done: count === l.length, active: prevDone && count < l.length, visible: count > 0 || (prevDone && count < l.length) };
  });
  const doneCount = rows.filter((r) => r.done).length;

  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[520px]">
      <div className="absolute -inset-6 rounded-[2rem] bg-gold/15 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-navy-dark shadow-2xl">
        <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 flex items-center gap-1.5 text-xs font-semibold text-white/60"><Lock className="h-3.5 w-3.5 text-gold" />{hero.termTitle}</span>
        </div>
        <div className="h-[19rem] space-y-3 px-5 py-6 font-mono text-[0.82rem] leading-relaxed sm:text-sm">
          <p className="min-h-[1.4em] text-gold"><span className="text-white/40">$ </span>{"> "}{cmdShown}{!cmdDone && <Cursor />}</p>
          {rows.map((r, i) => r.visible && (
            <div key={i} className="flex min-h-[1.4em] items-start gap-3 text-white/85">
              <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${r.done ? "border-gold bg-gold text-navy" : "border-white/25 text-transparent"}`}>
                {r.done ? <Check className="h-3 w-3" strokeWidth={3.5} /> : <span className="h-2 w-2 animate-ping rounded-full bg-gold" />}
              </span>
              <span className={r.done ? "text-white" : "text-white/70"}>{r.text}{r.active && <Cursor />}</span>
            </div>
          ))}
          {t >= total && !reduce && <p className="text-white/40">$ <Cursor /></p>}
        </div>
        <div className="mx-5 mb-5 h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full rounded-full bg-gold" initial={false} animate={{ width: `${(doneCount / lines.length) * 100}%` }} transition={{ duration: 0.4 }} />
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-white/55">{hero.termCaption}</p>
    </div>
  );
}

const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark";

export function CyberHero({ hero }) {
  return (
    <section className="relative overflow-hidden bg-navy-dark pt-14 pb-14 text-white lg:pt-36 lg:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "44px 44px", maskImage: "radial-gradient(ellipse at 70% 40%, black, transparent 70%)", WebkitMaskImage: "radial-gradient(ellipse at 70% 40%, black, transparent 70%)" }} />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <SectionLabel>{hero.label}</SectionLabel>
          <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">{hero.h1}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/75">{hero.sub}</p>
          <p className="mt-4 max-w-xl border-l-2 border-gold pl-4 text-white/70">{hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className={cta}>Ζητήστε δωρεάν προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#covers" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">{hero.cta2}</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <Terminal hero={hero} />
        </motion.div>
      </div>
    </section>
  );
}
