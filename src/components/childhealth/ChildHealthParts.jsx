import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, CornerDownRight, Moon } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Τρεις περιπτώσεις που διαλέγετε: δείχνουν τη διαδρομή του παιδιού και την ερώτηση που αξίζει να κάνετε.
// Όλες οι περιπτώσεις στοιβάζονται στο ίδιο κελί, ώστε το πλαίσιο να έχει πάντα το ίδιο ύψος και η λίστα αριστερά να το ακολουθεί.
export function ScenarioPicker({ covers }) {
  const [sel, setSel] = useState(0);
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">{covers.pick}</p>
      <div className="grid items-stretch gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
        <div role="tablist" aria-label={covers.pick} className="flex flex-col gap-3">
          {covers.items.map((it, i) => {
            const Icon = iconFor(it.icon);
            const on = sel === i;
            return (
              <button key={it.title} type="button" role="tab" aria-selected={on} onClick={() => setSel(i)} className={cn("flex flex-1 items-center gap-4 rounded-2xl border px-4 py-4 text-left transition-colors duration-300 sm:px-5", on ? "border-navy bg-navy text-white shadow-soft-lg" : "border-border bg-white text-navy hover:border-gold/60")}>
                <span className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors", on ? "bg-gold text-navy" : "bg-gold-light text-navy")}><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
                <span className="flex-1 font-heading text-lg leading-snug sm:text-xl">{it.title}</span>
                <ArrowRight className={cn("h-5 w-5 shrink-0 transition-opacity", on ? "text-gold opacity-100" : "opacity-0")} />
              </button>
            );
          })}
        </div>

        <div role="tabpanel" className="grid rounded-3xl border border-border bg-white p-6 shadow-soft-lg sm:p-8">
          {covers.items.map((cur, idx) => {
            const on = sel === idx;
            return (
              <motion.div key={cur.title} aria-hidden={!on} animate={{ opacity: on ? 1 : 0, y: on ? 0 : 10 }} transition={{ duration: 0.3 }} className={cn("col-start-1 row-start-1 flex flex-col", !on && "pointer-events-none")}>
                <p className="text-steel">{cur.text}</p>

                {/* διαδρομή */}
                <ol className="mt-6 grid gap-3" style={{ gridTemplateColumns: "repeat(" + cur.flow.length + ", minmax(0, 1fr))" }}>
                  {cur.flow.map((step, i) => (
                    <li key={step} className="relative flex flex-col items-center rounded-2xl bg-canvas px-2 py-3.5 text-center">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-sm font-bold text-gold">{i + 1}</span>
                      <span className="mt-2 text-sm font-semibold leading-snug text-navy">{step}</span>
                      {i < cur.flow.length - 1 && <ArrowRight className="absolute -right-[0.55rem] top-[1.55rem] z-10 h-4 w-4 rounded-full bg-white text-gold-dark" />}
                    </li>
                  ))}
                </ol>
                {cur.branch && (
                  <p className="mt-4 flex items-start gap-2 rounded-xl bg-gold-light px-4 py-3 text-sm font-semibold text-navy"><CornerDownRight className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />{cur.branch}</p>
                )}

                <div className="mt-auto pt-6">
                  <div className="rounded-2xl border-l-4 border-gold bg-canvas px-5 py-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">{covers.askTitle}</p>
                    <p className="mt-1.5 font-heading text-lg leading-snug text-navy">{cur.ask}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Λίστα με ό,τι ρωτάτε για τη διανυκτέρευση γονέα: τσεκάρετε και γεμίζει μια μπάρα προόδου (δεν αποθηκεύεται τίποτα).
export function NightChecklist({ night }) {
  const [done, setDone] = useState([]);
  const toggle = (i) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
  const all = done.length === night.checks.length;
  return (
    <div className="rounded-3xl bg-white/10 p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-white/70">{night.hint}</p>
        <span className="whitespace-nowrap rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy">{done.length} {night.countOf} {night.checks.length}</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15">
        <motion.div className="h-full rounded-full bg-gold" animate={{ width: (done.length / night.checks.length) * 100 + "%" }} transition={{ type: "spring", stiffness: 200, damping: 26 }} />
      </div>
      <ul className="mt-5 space-y-2.5">
        {night.checks.map((c, i) => {
          const on = done.includes(i);
          return (
            <li key={c}>
              <button type="button" onClick={() => toggle(i)} aria-pressed={on} className={cn("flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-colors", on ? "border-gold bg-gold text-navy" : "border-white/15 bg-white/5 text-white hover:border-gold/60")}>
                <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2", on ? "border-navy bg-navy text-gold" : "border-white/40 text-transparent")}><Check className="h-3.5 w-3.5" strokeWidth={3.5} /></span>
                <span className="font-semibold leading-snug">{c}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <AnimatePresence>
        {all && (
          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-4 flex items-center gap-2 overflow-hidden text-sm font-semibold text-gold-light"><Moon className="h-4 w-4 shrink-0" />{night.doneText}</motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// Μια νοσηλεία σαν μπάρα: πρώτα η απαλλαγή (εσείς), μετά η παροχή της ασφαλιστικής, και στο τέλος το όριο κάλυψης.
export function BillBar({ cost }) {
  const tone = ["bg-navy text-white", "bg-gold text-navy", "bg-navy/10 text-navy"];
  return (
    <div className="rounded-3xl border border-border bg-white p-6 shadow-soft-lg sm:p-8">
      <p className="font-heading text-xl text-navy">{cost.billTitle}</p>
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} transition={{ staggerChildren: 0.25 }} className="mt-6 flex h-16 overflow-hidden rounded-2xl text-sm font-semibold sm:h-20">
        {cost.bill.map((b, i) => (
          <motion.div key={b.title} variants={{ hidden: { scaleX: 0, opacity: 0 }, show: { scaleX: 1, opacity: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }} style={{ width: b.w + "%", originX: 0 }} className={cn("flex flex-col items-center justify-center px-1 text-center leading-tight", tone[i], i === 2 && "bg-[repeating-linear-gradient(135deg,rgba(20,48,95,0.1)_0_8px,transparent_8px_16px)]")}>
            <span className="text-[0.7rem] font-bold uppercase tracking-wider opacity-80">{b.who}</span>
            <span className="hidden sm:block">{b.title}</span>
          </motion.div>
        ))}
      </motion.div>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {cost.bill.map((b, i) => (
          <div key={b.title} className="flex gap-3">
            <span className={cn("mt-1 h-3 w-3 shrink-0 rounded-full", i === 0 ? "bg-navy" : i === 1 ? "bg-gold" : "bg-navy/25")} />
            <p className="text-sm text-steel"><span className="font-semibold text-navy">{b.title}: </span>{b.text}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 text-xs text-steel/80">{cost.billNote}</p>
    </div>
  );
}
