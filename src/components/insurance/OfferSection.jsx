import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { INSURANCE_DISCLAIMER } from "@/lib/insurance";

// Κοινό τέλος για όλες τις σελίδες ασφάλισης: αριστερά ο τίτλος με τα βήματα σε συμπαγείς γραμμές, δεξιά η πρόσκληση για
// προσφορά. Κάθε σελίδα περνά τα δικά της βήματα (steps) και κείμενο πρόσκλησης (cta). Η προαιρετική σημείωση (note) μπαίνει από κάτω.
export function OfferPanel({ steps, cta }) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-navy text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/15 blur-[70px]" />
      <div className="relative grid lg:grid-cols-[1.25fr_0.75fr]">
        <div className="p-6 sm:p-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold">{(steps.label || "Πώς ζητάτε προσφορά").toUpperCase()}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">{steps.h2}</h2>
          {steps.sub && <p className="mt-3 text-white/75">{steps.sub}</p>}
          <ol className="mt-6 space-y-3">
            {steps.items.map((s, i) => (
              <motion.li key={s.title} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.12 }} className="flex items-start gap-4 rounded-2xl bg-white/10 px-4 py-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold font-heading text-base text-navy">{i + 1}</span>
                <span>
                  <span className="block font-heading text-base leading-snug">{s.title}</span>
                  <span className="mt-0.5 block text-sm text-white/70">{s.text}</span>
                </span>
              </motion.li>
            ))}
          </ol>
        </div>
        <div className="flex flex-col justify-center bg-gold p-6 text-navy sm:p-10">
          <h3 className="font-heading text-2xl leading-snug sm:text-3xl">{cta.h2}</h3>
          <p className="mt-3 text-navy/80">{cta.p}</p>
          <Link to="/contact" className="group mt-6 inline-flex items-center justify-center gap-2 self-start rounded-full bg-navy px-7 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-dark">{cta.button || "Ζητήστε δωρεάν προσφορά"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
        </div>
      </div>
    </div>
  );
}

// «Τι να έχετε έτοιμο»: ομάδες σημείων που τσεκάρετε με ένα πάτημα (δεν αποθηκεύεται τίποτα). Εμφανίζεται πάνω από το πάνελ,
// μόνο στις σελίδες που έχουν τέτοια λίστα (π.χ. Υγεία, Ακίνητη Περιουσία).
export function PrepareBox({ prepare }) {
  const [done, setDone] = useState([]);
  const toggle = (k) => setDone((d) => (d.includes(k) ? d.filter((x) => x !== k) : [...d, k]));
  return (
    <div className="mb-6 rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-heading text-xl text-navy">{prepare.title}</p>
        {prepare.hint && <p className="text-sm text-steel">{prepare.hint}</p>}
      </div>
      <div className={cn("mt-5 grid gap-5", prepare.groups.length > 1 && "md:grid-cols-3")}>
        {prepare.groups.map((g, gi) => (
          <div key={gi}>
            {g.title && <p className="mb-2.5 text-xs font-semibold tracking-[0.14em] text-gold-dark">{g.title.toUpperCase()}</p>}
            <ul className="flex flex-wrap gap-2">
              {g.items.map((it, ii) => {
                const k = gi + "-" + ii;
                const on = done.includes(k);
                return (
                  <li key={k}>
                    <button type="button" onClick={() => toggle(k)} aria-pressed={on} className={cn("flex items-center gap-2 rounded-full border px-3.5 py-2 text-left text-sm font-medium transition-colors", on ? "border-gold bg-gold-light text-navy" : "border-border bg-canvas text-navy hover:border-gold/60")}>
                      <span className={cn("flex h-4 w-4 shrink-0 items-center justify-center rounded-full border", on ? "border-gold bg-gold text-navy" : "border-navy/30 text-transparent")}><Check className="h-3 w-3" strokeWidth={3.5} /></span>
                      {it.t}
                      {it.opt && <span className="rounded-full bg-navy/10 px-2 py-0.5 text-[0.65rem] font-bold text-steel">{it.opt}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OfferSection({ steps, cta, note, prepare, bg = "bg-canvas" }) {
  return (
    <section className={`${bg} py-12 lg:py-16`}>
      <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
        {prepare && <PrepareBox prepare={prepare} />}
        <OfferPanel steps={steps} cta={cta} />
        {note && <p className="mx-auto mt-6 max-w-3xl border-l-2 border-gold pl-4 text-sm text-steel">{note}</p>}
        <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-steel/80">{INSURANCE_DISCLAIMER}</p>
      </div>
    </section>
  );
}
