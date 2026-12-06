import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Info, TriangleAlert } from "lucide-react";
import Reveal from "@/components/Reveal";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

const MAX = 25;

// «Πότε χρειάζεστε τα χρήματα» απέναντι στη λήξη του ασφαλιστηρίου: δύο ρυθμιστικά και μια γραμμή χρόνου.
// Είναι μόνο παράδειγμα κατανόησης, δεν υπολογίζει ποσά και δεν αποθηκεύεται τίποτα.
const SPRING = { type: "spring", stiffness: 220, damping: 26 };
// Η ετικέτα κεντράρεται στον δείκτη, αλλά κοντά στις άκρες ευθυγραμμίζεται με αυτόν ώστε να μένει μέσα στο πλαίσιο.
const tagSide = (p) => (p >= 70 ? "right-0" : p <= 30 ? "left-0" : "left-1/2 -translate-x-1/2");

export function ExampleTimeline({ example }) {
  const [need, setNeed] = useState(10);
  const [end, setEnd] = useState(15);
  const state = end > need ? "later" : end === need ? "same" : "earlier";
  const pct = (v) => (v / MAX) * 100;
  const Icon = state === "later" ? TriangleAlert : state === "same" ? Check : Info;
  const lo = Math.min(need, end);
  const hi = Math.max(need, end);
  return (
    <div className="flex h-full flex-col rounded-3xl border border-border bg-white p-6 shadow-soft-lg sm:p-8">
      <p className="font-heading text-2xl text-navy">{example.title}</p>
      <p className="mt-3 text-steel">{example.p}</p>

      <div className="mt-6 rounded-2xl bg-canvas p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">{example.hint}</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          {[
            { id: "need", label: example.needLabel, value: need, set: setNeed },
            { id: "end", label: example.endLabel, value: end, set: setEnd },
          ].map((s) => (
            <label key={s.id} htmlFor={"sv-" + s.id} className="block">
              <span className="flex items-baseline justify-between gap-2 text-sm font-semibold text-navy">
                {s.label}
                <span className="whitespace-nowrap font-heading text-lg text-gold-dark">{s.value} {example.unit}</span>
              </span>
              <input id={"sv-" + s.id} type="range" min="1" max={MAX} value={s.value} onChange={(e) => s.set(Number(e.target.value))} className="mt-2 w-full accent-[#E8A020]" />
            </label>
          ))}
        </div>
      </div>

      {/* γραμμή χρόνου: οι δείκτες μένουν μέσα στη γραμμή και κρατούν τις ετικέτες τους */}
      <div className="my-auto px-3 pb-12 pt-14">
        <div className="relative h-3 rounded-full bg-navy/10">
          {[0, 5, 10, 15, 20, 25].map((v) => (
            <span key={v} aria-hidden="true" className="absolute top-full mt-1.5 h-1.5 w-px -translate-x-1/2 bg-navy/25" style={{ left: pct(v) + "%" }} />
          ))}
          <motion.div className="absolute left-0 top-0 h-3 rounded-full bg-gold" animate={{ width: pct(lo) + "%" }} transition={SPRING} />
          {hi > lo && <motion.div className={cn("absolute top-0 h-3", end > need ? "bg-navy/35" : "bg-gold/35")} animate={{ left: pct(lo) + "%", width: pct(hi) - pct(lo) + "%" }} transition={SPRING} />}
          <span className="absolute -top-8 -translate-x-3 text-xs font-semibold text-steel" style={{ left: 0 }}>{example.today}</span>

          <motion.div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" animate={{ left: pct(need) + "%" }} transition={SPRING}>
            <span className="block h-6 w-6 rounded-full border-4 border-white bg-gold shadow-soft" />
            <span className={cn("absolute bottom-full mb-3 whitespace-nowrap rounded-full bg-gold px-3 py-1 text-xs font-semibold text-navy shadow-soft", tagSide(pct(need)))}>{example.need}</span>
          </motion.div>
          <motion.div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" animate={{ left: pct(end) + "%" }} transition={SPRING}>
            <span className="block h-6 w-6 rounded-full border-4 border-white bg-navy shadow-soft" />
            <span className={cn("absolute top-full mt-4 whitespace-nowrap rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white shadow-soft", tagSide(pct(end)))}>{example.end}</span>
          </motion.div>
        </div>
      </div>

      <p role="status" className={cn("flex items-start gap-3 rounded-2xl border p-4 text-sm font-semibold text-navy sm:text-base", state === "later" ? "border-gold/60 bg-gold-light" : "border-border bg-canvas")}>
        <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", state === "later" ? "text-gold-dark" : "text-navy")} strokeWidth={2} />
        {example[state]}
      </p>
    </div>
  );
}

// Δύο προγράμματα δίπλα-δίπλα: με εγγύηση και συνδεδεμένο με επενδύσεις.
// Οι κάρτες μοιράζονται τις ίδιες γραμμές (subgrid), ώστε εικονίδιο, τίτλος, κείμενο, ερωτήσεις και σημείωση να στέκονται στο ίδιο ύψος.
export function CompareCards({ compare }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 md:grid-rows-[auto_auto_1fr_auto_auto] md:gap-y-0">
      {[compare.left, compare.right].map((c, i) => {
        const Icon = iconFor(c.icon);
        return (
          <Reveal key={c.title} delay={i * 0.1} className="md:row-span-5 md:grid md:grid-rows-subgrid">
            <div className={cn("flex flex-col rounded-3xl border p-6 sm:p-8 md:row-span-5 md:grid md:grid-rows-subgrid", i === 0 ? "border-gold/50 bg-gold-light" : "border-border bg-white shadow-soft")}>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold"><Icon className="h-7 w-7" strokeWidth={1.7} /></span>
              <h3 className="mt-5 text-xl leading-snug text-navy sm:text-2xl">{c.title}</h3>
              <p className={cn("mt-3", i === 0 ? "text-navy/85" : "text-steel")}>{c.text}</p>
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">{compare.askTitle}</p>
                <ul className="mt-2 space-y-2">
                  {c.ask.map((a) => (
                    <li key={a} className="flex items-start gap-2.5 text-navy"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy text-gold"><Check className="h-3 w-3" strokeWidth={3} /></span>{a}</li>
                  ))}
                </ul>
              </div>
              <div className="pt-5">
                <p className="border-l-2 border-gold pl-4 text-sm text-navy/85">{c.tip}</p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
