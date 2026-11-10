import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Μίνι κουίζ αντί για διάγραμμα: βλέπετε μια καθημερινή κατάσταση και διαλέγετε σε ποια κάλυψη ανήκει. Μετά την επιλογή
// εμφανίζεται η σωστή κάλυψη και μια σύντομη εξήγηση. Τέσσερα σενάρια, με δυνατότητα επανάληψης. Δεν αποθηκεύει τίποτα.
export default function CoverQuiz({ quiz }) {
  const n = quiz.scenarios.length;
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const sc = quiz.scenarios[i];
  const Icon = iconFor(sc.icon);
  const label = (id) => quiz.covers.find((c) => c.id === id).label;
  const done = picked !== null;
  const ok = picked === sc.answer;
  const last = i === n - 1;

  return (
    <div className="rounded-3xl border border-border bg-white p-5 shadow-soft sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-steel">{quiz.hint}</p>
        <div className="flex gap-1.5" aria-hidden="true">
          {quiz.scenarios.map((_, k) => <span key={k} className={cn("h-1.5 rounded-full transition-all", k === i ? "w-6 bg-gold" : k < i ? "w-1.5 bg-navy" : "w-1.5 bg-navy/20")} />)}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.28 }} className="mt-4 flex min-h-[7.5rem] items-center gap-4 rounded-2xl bg-navy p-5 text-white sm:gap-5 sm:p-6">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold text-navy"><Icon className="h-7 w-7" strokeWidth={1.7} /></span>
          <p className="font-heading text-lg leading-snug sm:text-xl">{sc.text}</p>
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {quiz.covers.map((c) => {
          const isAnswer = c.id === sc.answer;
          const isPicked = c.id === picked;
          return (
            <button
              key={c.id}
              type="button"
              disabled={done}
              onClick={() => setPicked(c.id)}
              className={cn(
                "rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all",
                !done && "border-border bg-canvas text-navy hover:border-gold hover:bg-gold-light",
                done && isAnswer && "border-gold bg-gold text-navy",
                done && isPicked && !isAnswer && "border-navy/40 bg-navy/10 text-navy/60 line-through",
                done && !isAnswer && !isPicked && "border-border bg-canvas text-navy/40"
              )}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 min-h-[5.5rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          {done && (
            <motion.div key={`${i}-${picked}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="rounded-2xl border border-gold/50 bg-gold-light p-4">
              <p className="font-heading text-base text-navy">{ok ? `${quiz.right}.` : `${quiz.wrong}: ${label(sc.answer)}.`}</p>
              <p className="mt-1 text-sm text-steel">{sc.note}</p>
              <button type="button" onClick={() => { setPicked(null); setI(last ? 0 : i + 1); }} className="group mt-3 inline-flex items-center gap-2 text-sm font-semibold text-navy underline decoration-gold underline-offset-4">
                {last ? <><RotateCcw className="h-4 w-4" />{quiz.again}</> : <>{quiz.next}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></>}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="mt-2 border-t border-border pt-4 text-sm text-steel">{quiz.note}</p>
    </div>
  );
}
