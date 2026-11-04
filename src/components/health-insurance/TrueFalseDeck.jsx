import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CircleCheck, CircleX, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

// Κουίζ «Ισχύει ή δεν ισχύει;». Δεν αποθηκεύει ούτε στέλνει τίποτα.
export default function TrueFalseDeck({ deck }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const cards = deck.cards;
  const done = i >= cards.length;
  const card = cards[Math.min(i, cards.length - 1)];
  const correct = picked !== null && picked === card.answer;

  const choose = (v) => {
    if (picked !== null) return;
    setPicked(v);
    if (v === card.answer) setScore((s) => s + 1);
  };
  const next = () => { setPicked(null); setI((x) => x + 1); };
  const reset = () => { setI(0); setPicked(null); setScore(0); };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-5 flex items-center justify-between text-sm font-semibold text-navy" aria-live="polite">
        <span>{done ? "Ολοκληρώθηκε" : `Ισχυρισμός ${i + 1} από ${cards.length}`}</span>
        <span className="rounded-full bg-gold-light px-3 py-1">{score} σωστές</span>
      </div>

      <div className="relative">
        <div className="absolute inset-x-4 -bottom-3 h-6 rounded-3xl bg-navy/10" />
        <div className="absolute inset-x-8 -bottom-6 h-6 rounded-3xl bg-navy/5" />
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={i} initial={{ opacity: 0, x: 60, rotate: 3 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: -60, rotate: -3 }} transition={{ duration: 0.3 }} className="relative rounded-3xl border border-border bg-white p-6 shadow-soft-lg sm:p-9">
              <p className="font-heading text-2xl leading-snug text-navy sm:text-[1.7rem]">«{card.claim}»</p>

              {picked === null ? (
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <button type="button" onClick={() => choose(true)} className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-canvas px-5 py-4 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold-light"><CircleCheck className="h-5 w-5 text-gold-dark" /> Ισχύει</button>
                  <button type="button" onClick={() => choose(false)} className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-canvas px-5 py-4 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold-light"><CircleX className="h-5 w-5 text-gold-dark" /> Δεν ισχύει</button>
                </div>
              ) : (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
                  <p className={cn("inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold", correct ? "bg-gold text-navy" : "bg-navy text-white")}>
                    {correct ? <CircleCheck className="h-4 w-4" /> : <CircleX className="h-4 w-4" />} {correct ? "Σωστά" : "Όχι ακριβώς"} · {card.answer ? "Ισχύει" : "Δεν ισχύει"}
                  </p>
                  <p className="mt-4 text-steel">{card.why}</p>
                  <button type="button" onClick={next} className="group mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-semibold text-white transition-colors hover:bg-navy/90">{i === cards.length - 1 ? "Δείτε το αποτέλεσμα" : "Επόμενος ισχυρισμός"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></button>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="relative rounded-3xl bg-navy p-8 text-center text-white shadow-soft-lg sm:p-10">
              <p className="font-heading text-4xl text-gold">{score}/{cards.length}</p>
              <p className="mt-3 text-xl">{deck.done}</p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:bg-gold-dark">Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
                <button type="button" onClick={reset} className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white"><RotateCcw className="h-4 w-4" /> Ξανά από την αρχή</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
