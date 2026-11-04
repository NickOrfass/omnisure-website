import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

function recommend(finder, covers, answers) {
  const ids = new Set(finder.base);
  for (const rule of finder.rules) if (answers[rule.q] === rule.value) rule.ids.forEach((id) => ids.add(id));
  return covers.filter((c) => ids.has(c.id));
}

export default function CoverFinder({ finder, covers }) {
  const [answers, setAnswers] = useState([]);
  const questions = finder.questions;
  const step = answers.length;
  const done = step === questions.length;
  const result = done ? recommend(finder, covers, answers) : [];

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-10">
      <div className="flex gap-2" aria-hidden="true">
        {questions.map((_, i) => (
          <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-navy/10">
            <motion.span className="block h-full bg-gold" initial={false} animate={{ width: i < step ? "100%" : "0%" }} transition={{ duration: 0.4 }} />
          </span>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }} className="mt-8">
            <p className="text-sm font-semibold tracking-wide text-gold-dark">Ερώτηση {step + 1} από {questions.length}</p>
            <h3 className="mt-2 text-2xl text-navy sm:text-3xl">{questions[step].q}</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {questions[step].options.map((o) => (
                <button key={o.value} onClick={() => setAnswers([...answers, o.value])} className="group flex items-center justify-between rounded-2xl border border-border bg-canvas px-5 py-4 text-left text-lg font-medium text-navy transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold-light">
                  {o.label}
                  <ArrowRight className="h-5 w-5 text-navy/30 transition-all group-hover:translate-x-1 group-hover:text-navy" />
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div key="result" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-8">
            <h3 className="text-2xl text-navy sm:text-3xl">Αξίζει να συζητήσετε αυτές τις καλύψεις</h3>
            <ul className="mt-6 flex flex-wrap gap-3">
              {result.map((c, i) => (
                <motion.li key={c.id} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1, type: "spring", stiffness: 300, damping: 18 }} className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold", i === 0 ? "bg-navy text-white" : "bg-gold-light text-navy")}>
                  <Check className="h-4 w-4 text-gold" /> {c.title}
                </motion.li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-steel">Ενδεικτική καθοδήγηση, όχι πρόταση ασφάλισης. Την τελική επιλογή την κάνετε μαζί με τον σύμβουλό σας, με βάση τους όρους κάθε ασφαλιστηρίου.</p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark">Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
              <button onClick={() => setAnswers([])} className="inline-flex items-center gap-2 text-sm font-semibold text-navy/70 hover:text-navy"><RotateCcw className="h-4 w-4" /> Ξεκινήστε από την αρχή</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
