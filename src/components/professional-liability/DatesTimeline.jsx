import { Fragment, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

const ORDER = ["retro", "act", "claim", "notice", "end"];
const TAIL = "9.5rem";
const W = `((100% - ${TAIL}) / 5)`;
const LINE_TOP = "calc(5.5rem - 2px)";

// Χρονογραμμή. Στις μεγάλες οθόνες είναι οριζόντια: πέντε σημεία πάνω σε μια γραμμή (η αναδρομική ημερομηνία, η
// πράξη, η προβολή της απαίτησης, η γνωστοποίηση και η λήξη), με ετικέτες που εναλλάσσονται πάνω και κάτω και μια
// διακεκομμένη προέκταση για την πρόσθετη περίοδο γνωστοποίησης. Η χρυσή γραμμή προχωρά μόνη της από σημείο σε σημείο
// (ή με πάτημα) και από κάτω εξηγείται το κάθε σημείο. Στο κινητό γίνεται κάθετη λίστα με όλα τα σημεία ανοιχτά.
export default function DatesTimeline({ dates }) {
  const reduce = useReducedMotion();
  const pts = ORDER.map((id) => dates.points.find((p) => p.id === id));
  const n = pts.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const cur = pts[i];
  const Icon = iconFor(cur.icon);

  useEffect(() => {
    if (reduce || paused) return;
    const id = setTimeout(() => setI((k) => (k + 1) % n), 4500);
    return () => clearTimeout(id);
  }, [i, paused, reduce, n]);

  return (
    <>
      {/* οριζόντια, lg+ */}
      <div className="hidden lg:block" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="relative grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr)) ${TAIL}`, gridTemplateRows: "4rem 3rem 3.5rem" }}>
          <span aria-hidden="true" className="absolute h-1 rounded-full bg-navy/10" style={{ top: LINE_TOP, left: `calc(${W} / 2)`, width: `calc(${W} * 4)` }} />
          <motion.span aria-hidden="true" className="absolute h-1 rounded-full bg-gold" style={{ top: LINE_TOP, left: `calc(${W} / 2)` }} initial={false} animate={{ width: `calc(${W} * ${i})` }} transition={{ type: "spring", stiffness: 110, damping: 20 }} />
          <span aria-hidden="true" className="absolute border-t-2 border-dashed border-navy/30" style={{ top: "5.5rem", left: `calc(${W} * 4.5)`, width: `calc(${W} * 0.5 + 1.5rem)` }} />

          {pts.map((p, k) => {
            const I = iconFor(p.icon);
            const reached = k <= i;
            const above = k % 2 === 0;
            return (
              <Fragment key={p.id}>
                <div className="flex items-end justify-center pb-3 text-center" style={{ gridColumn: k + 1, gridRow: 1 }}>
                  {above && <span className={cn("text-sm font-semibold transition-colors", k === i ? "text-navy" : "text-steel")}>{p.label}</span>}
                </div>
                <div className="relative z-10 flex items-center justify-center" style={{ gridColumn: k + 1, gridRow: 2 }}>
                  <button type="button" onClick={() => { setI(k); setPaused(true); }} aria-pressed={k === i} aria-label={p.title} className="group relative">
                    <span className={cn("relative flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300", reached ? "border-gold bg-gold text-navy" : "border-navy/20 bg-white text-navy group-hover:border-gold")}>
                      <I className="h-5 w-5" strokeWidth={1.75} />
                      {k === i && <motion.span layoutId="tl-ring" transition={{ type: "spring", stiffness: 300, damping: 24 }} className="absolute -inset-1.5 rounded-full border-2 border-gold/60" />}
                    </span>
                  </button>
                </div>
                <div className="flex items-start justify-center pt-3 text-center" style={{ gridColumn: k + 1, gridRow: 3 }}>
                  {!above && <span className={cn("text-sm font-semibold transition-colors", k === i ? "text-navy" : "text-steel")}>{p.label}</span>}
                </div>
              </Fragment>
            );
          })}

          <div className="relative z-10 flex items-center pl-6" style={{ gridColumn: n + 1, gridRow: 2 }}>
            <span className="rounded-lg border border-dashed border-navy/30 bg-canvas px-3 py-2 text-xs font-semibold leading-snug text-steel">Πρόσθετη περίοδος γνωστοποίησης</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={cur.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="mt-3 flex min-h-[6.5rem] items-start gap-5 rounded-3xl border border-border bg-white p-6 shadow-soft">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-gold"><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
            <div className="max-w-3xl">
              <p className="font-heading text-xl text-navy">{i + 1}. {cur.title}</p>
              <p className="mt-1 text-steel">{cur.text}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* κάθετη, κινητό / tablet */}
      <ol className="relative lg:hidden">
        <span aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-0.5 -translate-x-1/2 bg-gold/70" />
        {pts.map((p, k) => {
          const I = iconFor(p.icon);
          return (
            <motion.li key={p.id} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.45, delay: 0.05 }} className="relative flex gap-4 pb-7 last:pb-4">
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-gold text-navy ring-8 ring-canvas"><I className="h-5 w-5" strokeWidth={1.75} /></span>
              <div className="pt-1">
                <p className="font-heading text-lg text-navy">{k + 1}. {p.title}</p>
                <p className="mt-1 text-sm text-steel">{p.text}</p>
              </div>
            </motion.li>
          );
        })}
        <li className="relative ml-16 inline-block rounded-xl border border-dashed border-navy/30 px-3 py-2 text-xs font-semibold text-steel">Πρόσθετη περίοδος γνωστοποίησης</li>
      </ol>
    </>
  );
}
