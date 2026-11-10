import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// «Σκάλα καλύψεων»: τρία σκαλοπάτια που ανεβαίνουν (αστική ευθύνη → φυσικές καταστροφές → πρόσθετες επιλογές). Ένα βαν «ανεβαίνει»
// στο σκαλοπάτι που επιλέγετε και δεξιά ανοίγει η αντίστοιχη εξήγηση. Στο τρίτο σκαλί εμφανίζονται οι επτά πρόσθετες επιλογές.
export function CoverLadder({ covers }) {
  const reduce = useReducedMotion();
  const steps = [
    { short: "Αστική ευθύνη", icon: "ShieldCheck", title: covers.liabilityTitle, text: covers.liability, h: "h-40" },
    { short: "Φυσικές καταστροφές", icon: "Flame", title: covers.mandatoryTitle, text: covers.mandatory, note: covers.mandatoryNote, h: "h-52" },
    { short: "Πρόσθετες επιλογές", icon: "Plus", title: covers.optionsTitle, lead: covers.optionsLead, items: covers.spots, h: "h-64" },
  ];
  const [i, setI] = useState(0);
  const cur = steps[i];
  const Van = iconFor("Truck");
  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
      <div className="relative flex flex-col justify-end">
        <div className="flex items-end gap-2.5 sm:gap-3">
          {steps.map((st, k) => {
            const Icon = iconFor(st.icon);
            const on = k === i;
            const passed = k < i;
            return (
              <div key={st.short} className="relative flex flex-1 flex-col items-center">
                <div className="mb-2 h-14">
                  {on && (
                    <motion.div layoutId="cv-van" transition={{ type: "spring", stiffness: 260, damping: 24 }} className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-navy shadow-xl">
                      <motion.span animate={reduce ? undefined : { y: [0, -2.5, 0] }} transition={{ repeat: Infinity, duration: 0.5 }}><Van className="h-8 w-8" strokeWidth={1.8} /></motion.span>
                    </motion.div>
                  )}
                </div>
                <button type="button" onClick={() => setI(k)} aria-pressed={on} className={cn("relative flex w-full flex-col justify-between overflow-hidden rounded-t-2xl border-x border-t p-3 text-left transition-all duration-500 sm:p-4", st.h, on ? "border-gold bg-gradient-to-b from-navy to-navy-dark text-white shadow-soft-lg" : passed ? "border-navy/20 bg-navy/10 text-navy" : "border-border bg-white text-navy hover:border-gold/60")}>
                  <span aria-hidden="true" className="font-heading text-4xl leading-none sm:text-5xl" style={{ WebkitTextStroke: on ? "1.5px rgba(232,160,32,0.7)" : "1.5px rgba(20,48,95,0.25)", color: "transparent" }}>{k + 1}</span>
                  <span>
                    <Icon className={cn("h-6 w-6", on ? "text-gold" : "text-gold-dark")} strokeWidth={1.75} />
                    <span className="mt-2 block text-xs font-semibold leading-snug sm:text-sm">{st.short}</span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
        <div aria-hidden="true" className="h-3 rounded-b-xl bg-navy" />
        <div aria-hidden="true" className="mt-1 h-1 rounded-full border-t-2 border-dashed border-navy/25" />
      </div>

      <div className="min-h-[21rem]">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.35 }} className="flex h-full flex-col rounded-3xl border border-border bg-white p-6 shadow-soft-lg sm:p-8">
            <p className="font-heading text-2xl leading-snug text-navy">{cur.title}</p>
            {cur.text && <p className="mt-3 text-steel">{cur.text}</p>}
            {cur.note && <p className="mt-4 rounded-2xl border border-gold/50 bg-gold-light p-4 text-sm font-medium text-navy">{cur.note}</p>}
            {cur.lead && <p className="mt-3 text-sm text-steel">{cur.lead}</p>}
            {cur.items && (
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {cur.items.map((it, n) => {
                  const Icon = iconFor(it.icon);
                  return (
                    <motion.li key={it.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + n * 0.06 }} whileHover={{ y: -3 }} className={cn("flex items-center gap-3 rounded-2xl border border-border bg-canvas p-3", n === cur.items.length - 1 && "sm:col-span-2")}>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
                      <span className="text-sm font-semibold leading-snug text-navy">{it.text}</span>
                    </motion.li>
                  );
                })}
              </ul>
            )}
            <div className="mt-auto flex items-center justify-between pt-5">
              <button type="button" onClick={() => setI((k) => Math.max(0, k - 1))} disabled={i === 0} className="text-sm font-semibold text-navy underline decoration-gold underline-offset-4 disabled:opacity-30">‹ Προηγούμενο</button>
              <span className="text-xs font-bold text-steel">{i + 1} / {steps.length}</span>
              <button type="button" onClick={() => setI((k) => Math.min(steps.length - 1, k + 1))} disabled={i === steps.length - 1} className="text-sm font-semibold text-navy underline decoration-gold underline-offset-4 disabled:opacity-30">Επόμενο ›</button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// Μεγάλη πινακίδα κυκλοφορίας που αλλάζει μόνη της (flip) ανάμεσα στους τρεις τύπους οχημάτων. Πατήστε έναν τύπο για να τον δείτε.
function PlateBoard({ who }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (reduce || hold) return;
    const id = setTimeout(() => setI((k) => (k + 1) % who.plates.length), 2600);
    return () => clearTimeout(id);
  }, [i, hold, reduce, who.plates.length]);
  return (
    <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} className="relative flex h-full flex-col justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-navy-dark p-6 text-white shadow-soft-lg sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-gold/15 blur-[50px]" />
      <p className="relative font-heading text-xl leading-snug sm:text-2xl">{who.licenseTitle}</p>
      <p className="relative mt-2 text-sm text-white/75">{who.licenseP}</p>
      <div className="relative mt-5 h-24 sm:h-28">
        {who.plates.map((t, k) => (
          <div key={t} aria-hidden={k !== i} className={cn("absolute inset-0 flex overflow-hidden rounded-2xl border-4 border-white bg-white shadow-2xl transition-all duration-500 ease-out", k === i ? "translate-y-0 scale-100 opacity-100" : k < i ? "-translate-y-4 scale-95 opacity-0" : "translate-y-4 scale-95 opacity-0")}>
            <span className="flex w-12 shrink-0 flex-col items-center justify-center gap-1 bg-[#1e4fa3] text-[0.65rem] font-bold text-white"><span className="text-base text-gold">★</span>GR</span>
            <span className="flex flex-1 items-center justify-center px-4 text-center font-heading text-xl leading-tight text-navy sm:text-2xl">{t}</span>
          </div>
        ))}
      </div>
      <ul className="relative mt-4 flex flex-wrap gap-2">
        {who.plates.map((t, k) => (
          <li key={t}>
            <button type="button" onClick={() => setI(k)} aria-pressed={k === i} className={cn("rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors", k === i ? "border-gold bg-gold text-navy" : "border-white/25 text-white/75 hover:border-gold/60")}>{t}</button>
          </li>
        ))}
      </ul>
      <ul className="relative mt-5 grid grid-cols-3 gap-2 border-t border-white/15 pt-4">
        {who.licenseChips.map((c) => (
          <li key={c} className="flex items-center justify-center gap-1.5 rounded-xl bg-white/10 px-2 py-2 text-center text-[0.7rem] font-semibold leading-tight sm:text-xs">
            <Check className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={3} />{c}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Δύο στήλες: αριστερά οι τύποι οχημάτων ως καθαρές κάρτες με εικονίδιο, δεξιά η πινακίδα που αλλάζει.
export function WhoBlock({ who }) {
  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-[1fr_1fr] lg:gap-10">
      <div>
        <Reveal>
          <SectionLabel>{who.label}</SectionLabel>
          <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{who.h2}</h2>
          <p className="mt-4 text-steel">{who.p}</p>
        </Reveal>
        <ul className="mt-6 grid grid-cols-2 gap-3">
        {who.types.map((t, i) => {
          const Icon = iconFor(t.icon);
          return (
            <motion.li key={t.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: i * 0.08 }} whileHover={{ y: -4 }} className={cn("group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-border bg-white p-3 shadow-soft transition-colors hover:border-gold/60 sm:p-3.5", i === who.types.length - 1 && "col-span-2")}>
              <span aria-hidden="true" className="absolute right-4 top-1/2 -translate-y-1/2 font-heading text-4xl leading-none text-navy/10 transition-colors group-hover:text-gold/40">{String(i + 1).padStart(2, "0")}</span>
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-navy"><Icon className="h-5 w-5" strokeWidth={1.7} /></span>
              <span className="relative text-sm font-semibold leading-snug text-navy">{t.label}</span>
            </motion.li>
          );
        })}
        </ul>
      </div>
      <Reveal delay={0.1} className="h-full"><PlateBoard who={who} /></Reveal>
    </div>
  );
}

// «Δήλωση χρήσης»: αριστερά μία κάρτα με τρεις ομάδες επιλογών (τι μεταφέρετε / πού κινείστε / εξοπλισμός), δεξιά ένα πάνελ «τι θα
// ελέγξουμε» που γεμίζει ζωντανά: κάθε επιλογή προσθέτει την αντίστοιχη εξήγηση. Από κάτω, το όχημα-εργαλείο και οι οδηγοί.
export function UseToggles({ use }) {
  const [on, setOn] = useState([]);
  const flip = (i) => setOn((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));
  const sorted = [...on].sort((x, y) => x - y);
  const Tip = iconFor("Lightbulb");
  const Drv = iconFor("UserRound");
  const Scan = iconFor("Search");
  return (
    <div>
      <Reveal className="max-w-2xl">
        <SectionLabel>{use.label}</SectionLabel>
        <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{use.h2}</h2>
        <p className="mt-4 text-steel">{use.p}</p>
      </Reveal>

      <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-[1fr_1fr] lg:gap-8">
        <Reveal className="h-full">
          <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-soft">
            {use.groups.map((g, gi) => {
              const GIcon = iconFor(g.icon);
              const count = g.items.filter((i) => on.includes(i)).length;
              return (
                <div key={g.title} className={gi > 0 ? "border-t-2 border-border" : ""}>
                  <div className="flex items-center gap-2.5 bg-canvas px-5 py-2.5">
                    <GIcon className="h-4 w-4 text-gold-dark" strokeWidth={2} />
                    <p className="flex-1 text-xs font-bold tracking-[0.12em] text-navy">{g.title.toUpperCase()}</p>
                    <span className={cn("rounded-full px-2 py-0.5 text-[0.65rem] font-bold transition-colors duration-300", count ? "bg-gold text-navy" : "bg-navy/10 text-steel")}>{count}/{g.items.length}</span>
                  </div>
                  <ul className="divide-y divide-border">
                    {g.items.map((i) => {
                      const t = use.toggles[i];
                      const Icon = iconFor(t.icon);
                      const active = on.includes(i);
                      return (
                        <li key={t.text}>
                          <button type="button" role="switch" aria-checked={active} onClick={() => flip(i)} className={cn("flex min-h-[3.2rem] w-full items-center gap-3.5 px-5 py-2.5 text-left transition-colors duration-300", active ? "bg-gold-light" : "hover:bg-canvas")}>
                            <Icon className={cn("h-5 w-5 shrink-0 transition-colors", active ? "text-gold-dark" : "text-steel")} strokeWidth={1.75} />
                            <span className="flex-1 text-sm font-semibold leading-snug text-navy">{t.text}</span>
                            <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-all duration-300", active ? "scale-110 border-gold bg-gold text-navy" : "border-navy/25 text-transparent")}><Check className="h-4 w-4" strokeWidth={3.5} /></span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative flex min-h-[22rem] lg:block lg:min-h-0">
          <div className="flex max-h-[32rem] w-full flex-col rounded-3xl bg-gradient-to-br from-navy to-navy-dark p-6 text-white shadow-soft-lg sm:p-7 lg:absolute lg:inset-0 lg:max-h-none">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-navy"><Scan className="h-5 w-5" strokeWidth={1.9} /></span>
              <p className="flex-1 font-heading text-xl">{use.checksTitle}</p>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-gold">{sorted.length}</span>
            </div>
            <ul className="mt-4 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-1.5 [scrollbar-color:rgba(232,160,32,0.6)_transparent] [scrollbar-width:thin]">
              {sorted.length === 0 && (
                <li className="flex flex-1 items-center justify-center rounded-2xl border border-dashed border-white/25 px-5 py-8 text-center text-sm text-white/65">{use.checksEmpty}</li>
              )}
              {sorted.map((i) => {
                const Icon = iconFor(use.toggles[i].icon);
                return (
                  <li key={i} className="animate-fade-up rounded-2xl bg-white/10 px-3.5 py-2.5">
                    <p className="flex items-center gap-2 text-sm font-bold text-gold"><Icon className="h-4 w-4 shrink-0" strokeWidth={2} />{use.toggles[i].text}</p>
                    <p className="mt-0.5 text-xs leading-snug text-white/85">{use.checks[i]}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <Reveal className="h-full">
          <div className="flex h-full gap-4 rounded-3xl border border-gold/50 bg-gold-light p-6">
            <Tip className="mt-0.5 h-6 w-6 shrink-0 text-gold-dark" strokeWidth={1.75} />
            <p className="text-sm font-medium leading-relaxed text-navy">{use.toolNote}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="h-full">
          <div className="flex h-full gap-4 rounded-3xl border border-border bg-white p-6 shadow-soft">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-gold"><Drv className="h-6 w-6" strokeWidth={1.8} /></span>
            <div>
              <p className="font-heading text-lg text-navy">{use.driversTitle}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-steel">{use.drivers}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

// «Ταμπλό» με προειδοποιητικές λυχνίες: πατάτε μια λυχνία και η οθόνη από κάτω εξηγεί τι χρειάζεται προσοχή.
export function Dashboard({ excl }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const cur = excl.lights[i];
  return (
    <div className="rounded-[2rem] border border-white/15 bg-gradient-to-b from-navy-dark to-[#0a1830] p-5 shadow-2xl sm:p-8">
      <p className="mb-4 text-center text-xs font-semibold tracking-[0.18em] text-white/50">{excl.hint.toUpperCase()}</p>
      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {excl.lights.map((l, k) => {
          const Icon = iconFor(l.icon);
          const on = k === i;
          return (
            <li key={l.title}>
              <button type="button" onClick={() => setI(k)} aria-pressed={on} className={cn("group flex w-full flex-col items-center gap-2 rounded-2xl border px-2 py-4 transition-all duration-300", on ? "border-gold bg-gold/15" : "border-white/10 bg-white/5 hover:border-white/30")}>
                <motion.span animate={on && !reduce ? { filter: ["drop-shadow(0 0 0px #E8A020)", "drop-shadow(0 0 10px #E8A020)", "drop-shadow(0 0 0px #E8A020)"] } : { filter: "none" }} transition={{ repeat: Infinity, duration: 1.6 }} className={cn("flex h-12 w-12 items-center justify-center rounded-full border-2 transition-colors", on ? "border-gold text-gold" : "border-white/25 text-white/45 group-hover:text-gold")}>
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </motion.span>
                <span className={cn("text-center text-[0.68rem] font-semibold leading-tight sm:text-xs", on ? "text-gold" : "text-white/55")}>{l.title}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-5 min-h-[7.5rem] rounded-2xl bg-black/30 p-5 font-mono text-sm leading-relaxed text-white/90 ring-1 ring-white/10 sm:p-6">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <p className="font-bold text-gold">▲ {cur.title}</p>
            <p className="mt-2">{cur.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// Στροφόμετρο: η βελόνα κινείται συνεχώς πέρα-δώθε και δεν δείχνει τιμή (το κόστος δεν έχει μία τιμή).
export function Gauge() {
  const reduce = useReducedMotion();
  const ticks = Array.from({ length: 11 }, (_, k) => k);
  return (
    <svg viewBox="0 0 240 150" className="mx-auto w-full max-w-[17rem]" aria-hidden="true">
      <path d="M30 128 A90 90 0 0 1 210 128" fill="none" stroke="#14305f" strokeOpacity="0.12" strokeWidth="16" strokeLinecap="round" />
      <path d="M30 128 A90 90 0 0 1 120 38" fill="none" stroke="#E8A020" strokeWidth="16" strokeLinecap="round" opacity="0.85" />
      {ticks.map((k) => {
        const a = (Math.PI * (k / 10 + 1));
        const x1 = 120 + 74 * Math.cos(a), y1 = 128 + 74 * Math.sin(a), x2 = 120 + 62 * Math.cos(a), y2 = 128 + 62 * Math.sin(a);
        return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#14305f" strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />;
      })}
      <g>
        <path d="M120 128 L120 52" stroke="#14305f" strokeWidth="4" strokeLinecap="round" />
        <circle cx="120" cy="128" r="9" fill="#14305f" />
        <circle cx="120" cy="128" r="3.5" fill="#E8A020" />
        {!reduce && <animateTransform attributeName="transform" type="rotate" values="-60 120 128;40 120 128;-20 120 128;55 120 128;-60 120 128" keyTimes="0;0.3;0.5;0.8;1" dur="7s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1" />}
      </g>
    </svg>
  );
}

// Βήματα αναγγελίας ζημιάς ως «πινακίδες τροχαίας»: στρογγυλές μπλε πινακίδες συνδεδεμένες με διακεκομμένο δρόμο.
export function SignSteps({ claims }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {claims.steps.map((s, i) => {
        const Icon = iconFor(s.icon);
        return (
          <motion.li key={s.text} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} className="relative flex flex-col items-center text-center">
            {i < claims.steps.length - 1 && <span aria-hidden="true" className="absolute left-[calc(50%+3.2rem)] top-10 hidden w-[calc(100%-6.4rem)] border-t-4 border-dashed border-white/25 lg:block" />}
            <motion.span whileHover={{ rotate: [0, -6, 6, 0] }} className="relative flex h-20 w-20 items-center justify-center rounded-full border-[5px] border-white bg-[#1e4fa3] text-white shadow-xl ring-4 ring-[#1e4fa3]/40">
              <Icon className="h-9 w-9" strokeWidth={1.8} />
              <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-gold font-heading text-sm text-navy">{i + 1}</span>
            </motion.span>
            <span className="mt-3 text-sm font-semibold text-white">{s.text}</span>
          </motion.li>
        );
      })}
    </ol>
  );
}
