import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronDown, Stamp, TriangleAlert } from "lucide-react";
import Reveal from "@/components/Reveal";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// «Πριν συγκρίνουμε προτάσεις, συζητάμε» ως σελίδα διαβατηρίου: κάθε σημείο που πατάτε παίρνει σφραγίδα με animation.
// Όταν σφραγιστούν και τα πέντε, η κάρτα προσκαλεί σε προσφορά. Δεν αποθηκεύεται τίποτα.
const TILT = [-12, 9, -7, 13, -10];

export function DiscussChecklist({ program }) {
  const reduce = useReducedMotion();
  const [done, setDone] = useState([]);
  const toggle = (k) => setDone((d) => (d.includes(k) ? d.filter((x) => x !== k) : [...d, k]));
  const total = program.discuss.length;
  const all = done.length === total;
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-soft-lg">
      <div className="flex items-center justify-between gap-3 bg-navy px-5 py-3 text-white sm:px-7">
        <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-gold"><Stamp className="h-4 w-4" strokeWidth={2} />{program.discussTitle.toUpperCase()}</span>
        <span className="flex items-center gap-1.5" aria-label={done.length + " από " + total}>
          {program.discuss.map((d, i) => <span key={d.t} className={cn("h-2 w-2 rounded-full transition-colors duration-300", done.includes(i) ? "bg-gold" : "bg-white/25")} />)}
        </span>
      </div>
      <p className="px-5 pt-4 text-sm text-steel sm:px-7">{program.hint}</p>
      <ul className="flex flex-1 flex-col justify-evenly gap-2 px-5 pb-5 pt-3 sm:px-7">
        {program.discuss.map((d, i) => {
          const Icon = iconFor(d.icon);
          const on = done.includes(i);
          return (
            <li key={d.t}>
              <button type="button" onClick={() => toggle(i)} aria-pressed={on} className={cn("flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors", on ? "border-gold/70 bg-gold-light" : "border-dashed border-navy/25 bg-canvas hover:border-gold hover:bg-white")}>
                <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors", on ? "bg-navy text-gold" : "bg-white text-navy")}><Icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.8} /></span>
                <span className={cn("flex-1 text-sm leading-snug text-navy sm:text-base", on && "font-semibold")}>{d.t}</span>
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                  <span aria-hidden="true" className={cn("absolute inset-1 rounded-full border-2 border-dashed border-navy/25 transition-opacity", on && "opacity-0")} />
                  <span aria-hidden="true" className={cn("absolute text-xs font-bold text-navy/40 transition-opacity", on && "opacity-0")}>{i + 1}</span>
                  <AnimatePresence>
                    {on && (
                      <motion.span aria-hidden="true" initial={reduce ? false : { scale: 2.6, opacity: 0, rotate: TILT[i] - 30 }} animate={{ scale: 1, opacity: 1, rotate: TILT[i] }} exit={{ scale: 0.6, opacity: 0 }} transition={{ type: "spring", stiffness: 420, damping: 18 }} className="absolute inset-0 flex items-center justify-center rounded-full border-[3px] border-gold bg-white text-gold-dark shadow-soft">
                        <span className="absolute inset-[3px] rounded-full border border-gold/60" />
                        <Check className="h-5 w-5" strokeWidth={3.5} />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <AnimatePresence mode="wait" initial={false}>
        {all ? (
          <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="flex flex-wrap items-center justify-between gap-3 bg-gold px-5 py-4 text-navy sm:px-7">
            <p className="font-heading text-lg">Όλα σφραγισμένα. Ας ξεκινήσουμε.</p>
            <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-dark">Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
          </motion.div>
        ) : (
          <motion.div key="note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border px-5 py-4 sm:px-7">
            <p className="max-w-md text-sm text-steel">{program.note}</p>
            <Link to="/contact" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy underline decoration-gold underline-offset-4">{program.contact}<ArrowRight className="h-4 w-4" /></Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Τρεις κάρτες καλύψεων και από κάτω σύγκριση «ασφαλισμένο ποσό» και «αποζημίωση εξόδων».
export function CoverCards({ covers }) {
  const L = iconFor(covers.compare.left.icon);
  const R = iconFor(covers.compare.right.icon);
  return (
    <div>
      <div className="grid gap-5 md:grid-cols-3">
        {covers.items.map((it, i) => {
          const Icon = iconFor(it.icon);
          return (
            <motion.div key={it.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="group flex flex-col rounded-3xl border border-border bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-gold/60 hover:shadow-soft-lg sm:p-7">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold transition-transform group-hover:scale-105"><Icon className="h-7 w-7" strokeWidth={1.7} /></span>
              <h3 className="mt-5 text-xl leading-snug text-navy">{it.title}</h3>
              <p className="mt-3 text-steel">{it.text}</p>
            </motion.div>
          );
        })}
      </div>

      <Reveal className="mt-10">
        <div className="mx-auto grid max-w-4xl items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
          <div className="rounded-2xl border border-gold/50 bg-gold-light p-5 sm:p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold"><L className="h-5 w-5" strokeWidth={1.8} /></span>
            <p className="mt-3 font-heading text-lg text-navy">{covers.compare.left.title}</p>
            <p className="mt-1.5 text-navy/85">{covers.compare.left.text}</p>
          </div>
          <span aria-hidden="true" className="mx-auto flex h-11 w-11 items-center justify-center self-center rounded-full bg-navy font-heading text-sm text-gold">ή</span>
          <div className="rounded-2xl border border-border bg-white p-5 shadow-soft sm:p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold"><R className="h-5 w-5" strokeWidth={1.8} /></span>
            <p className="mt-3 font-heading text-lg text-navy">{covers.compare.right.title}</p>
            <p className="mt-1.5 text-steel">{covers.compare.right.text}</p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

// Λίστα όρων που ανοίγουν με πάτημα. Ο τελευταίος (άδεια διαμονής) τονίζεται με χρυσό φόντο.
export function ClauseList({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="space-y-3">
      {items.map((it, i) => {
        const Icon = iconFor(it.icon);
        const on = open === i;
        return (
          <li key={it.title} className={cn("overflow-hidden rounded-2xl border transition-colors", it.highlight ? "border-gold/60 bg-gold-light" : "border-border bg-white shadow-soft", on && !it.highlight && "border-gold/60")}>
            <button type="button" onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="flex w-full items-center gap-4 px-4 py-4 text-left sm:px-6">
              <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", it.highlight ? "bg-navy text-gold" : "bg-canvas text-navy")}><Icon className="h-5 w-5" strokeWidth={1.8} /></span>
              <span className="flex-1 font-heading text-lg leading-snug text-navy sm:text-xl">{it.title}</span>
              {it.highlight && <TriangleAlert className="hidden h-5 w-5 shrink-0 text-gold-dark sm:block" strokeWidth={2} />}
              <ChevronDown className={cn("h-5 w-5 shrink-0 text-navy transition-transform", on && "rotate-180")} />
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }} className="overflow-hidden">
                  <div className="space-y-3 px-4 pb-5 pl-4 text-steel sm:px-6 sm:pl-[5.75rem]">
                    {it.paras.map((p) => <p key={p} className={it.highlight ? "text-navy/90" : undefined}>{p}</p>)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

// Τα στοιχεία που μπορεί να ζητηθούν, ως στοίβα «εγγράφων».
export function DocStack({ cost }) {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-8">
      <p className="font-heading text-xl text-navy">{cost.docsTitle}</p>
      <ul className="mt-5 flex flex-1 flex-col justify-between gap-2.5">
        {cost.docs.map((d, i) => {
          const Icon = iconFor(d.icon);
          return (
            <motion.li key={d.t} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} className="flex items-center gap-3.5 rounded-xl border border-border bg-canvas px-3.5 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy text-gold"><Icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.8} /></span>
              <span className="leading-snug text-navy">{d.t}</span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
