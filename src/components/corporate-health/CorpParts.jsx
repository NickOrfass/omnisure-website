import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// «Πίνακας παροχών» που παίζει μόνος του: αριστερά η λίστα, δεξιά μια μεγάλη σκηνή που αλλάζει σε κάθε παροχή, με μπάρα προόδου.
// Πατήστε μια παροχή για να τη δείτε αμέσως· ο αυτόματος κύκλος σταματά όσο το ποντίκι είναι πάνω.
export function BenefitStage({ covers }) {
  const reduce = useReducedMotion();
  const rows = covers.rows;
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (reduce || hold) return;
    const id = setTimeout(() => setI((k) => (k + 1) % rows.length), 3600);
    return () => clearTimeout(id);
  }, [i, hold, reduce, rows.length]);
  const Active = iconFor(rows[i].icon);

  return (
    <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="grid items-stretch gap-4 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6">
        <ul className="space-y-1.5">
          {rows.map((r, k) => {
            const Icon = iconFor(r.icon);
            const on = k === i;
            return (
              <li key={r.text}>
                <button type="button" onClick={() => setI(k)} aria-pressed={on} className={cn("relative flex w-full items-center gap-3.5 overflow-hidden rounded-2xl border px-4 py-2.5 text-left transition-all duration-300", on ? "border-gold bg-gold-light shadow-soft" : "border-border bg-white hover:border-gold/50")}>
                  <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors", on ? "bg-navy text-gold" : "bg-canvas text-gold-dark")}><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
                  <span className={cn("flex-1 text-sm font-semibold leading-snug", on ? "text-navy" : "text-steel")}>{r.text}</span>
                  <span className={cn("font-heading text-lg", on ? "text-gold-dark" : "text-navy/20")}>{String(k + 1).padStart(2, "0")}</span>
                  {on && !reduce && !hold && <motion.span key={i} aria-hidden="true" className="absolute bottom-0 left-0 h-0.5 bg-gold" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 3.6, ease: "linear" }} />}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="relative flex min-h-[20rem] flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-navy to-navy-dark p-8 text-center text-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.2) 1.2px, transparent 1.2px)", backgroundSize: "26px 26px" }} />
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 18, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.4 }} className="relative flex flex-col items-center">
              <div className="relative flex h-28 w-28 items-center justify-center">
                {!reduce && [0, 1].map((n) => <motion.span key={n} aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-gold" initial={{ scale: 0.8, opacity: 0.7 }} animate={{ scale: 1.7, opacity: 0 }} transition={{ repeat: Infinity, duration: 2.2, delay: n * 1.1, ease: "easeOut" }} />)}
                <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gold text-navy shadow-2xl"><Active className="h-11 w-11" strokeWidth={1.6} /></span>
              </div>
              <p className="mt-7 max-w-sm font-heading text-2xl leading-snug sm:text-[1.7rem]">{rows[i].text}</p>
              <p className="mt-3 text-sm text-white/60">{covers.sheetHint}</p>
            </motion.div>
          </AnimatePresence>
          <p className="absolute bottom-4 right-5 font-heading text-sm text-white/40">{String(i + 1).padStart(2, "0")} / {String(rows.length).padStart(2, "0")}</p>
        </div>
      </div>

      <Reveal className="mt-5 rounded-2xl border border-gold/40 bg-gold-light/60 p-5">
        <p className="text-xs font-semibold tracking-[0.14em] text-gold-dark">{covers.optionsTitle.toUpperCase()}</p>
        <ul className="mt-3 flex flex-wrap gap-2.5">
          {covers.options.map((o, k) => <motion.li key={o} whileHover={{ y: -3 }} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: k * 0.1 }} className="rounded-full border border-gold bg-white px-4 py-1.5 text-sm font-bold text-navy">+ {o}</motion.li>)}
        </ul>
      </Reveal>
    </div>
  );
}

// «Απόδειξη» με σκίσιμο στο κάτω μέρος: οι τέσσερις έλεγχοι τσεκάρονται ένας-ένας, και ανάλογα με τη διαδρομή που επιλέγετε
// «σφραγίζεται» με το αντίστοιχο βήμα. Δεξιά, δύο μεγάλες επιλογές (συμβεβλημένος πάροχος / άλλες περιπτώσεις).
function Receipt({ use, path, mode }) {
  const reduce = useReducedMotion();
  const total = use.checks.length;
  const [n, setN] = useState(reduce ? total : 0);
  useEffect(() => {
    if (reduce) return;
    const id = setTimeout(() => setN((k) => (k >= total + 2 ? 0 : k + 1)), n >= total ? 1400 : 900);
    return () => clearTimeout(id);
  }, [n, total, reduce]);
  return (
    <div className="relative mx-auto w-full max-w-[26rem]">
      <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rotate-[2deg] rounded-2xl bg-gold/30" />
      <motion.div initial={{ rotate: -3, y: 20, opacity: 0 }} whileInView={{ rotate: -1.5, y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative rounded-2xl bg-white p-6 pb-7 shadow-[0_24px_60px_-18px_rgba(20,48,95,0.35)] ring-1 ring-border">
        <div className="flex items-center justify-between border-b-2 border-dashed border-border pb-3">
          <p className="font-heading text-lg text-navy">{use.noteLead.replace(":", "")}</p>
          <span className="rounded-full bg-gold-light px-3 py-1 text-xs font-bold text-gold-dark">{Math.min(n, total)}/{total}</span>
        </div>
        <ul className="mt-3 space-y-1.5">
          {use.checks.map((c, i) => {
            const done = n > i;
            const scan = n === i && !reduce;
            return (
              <li key={c} className={cn("relative flex items-center gap-3 overflow-hidden rounded-xl px-3 py-3 transition-colors duration-300", done ? "bg-gold-light/70" : "bg-canvas")}>
                {scan && <motion.span aria-hidden="true" className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-gold/40 to-transparent" initial={{ x: "-100%" }} animate={{ x: "320%" }} transition={{ duration: 0.8, ease: "easeInOut" }} />}
                <span className={cn("relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300", done ? "border-gold bg-gold text-navy" : "border-navy/20 text-transparent")}>
                  <motion.span initial={false} animate={{ scale: done ? 1 : 0 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}><Check className="h-3.5 w-3.5" strokeWidth={3.5} /></motion.span>
                </span>
                <span className={cn("relative text-sm font-semibold transition-colors", done ? "text-navy" : "text-steel")}>{c}</span>
              </li>
            );
          })}
        </ul>
        <div className="mt-5 flex min-h-[4.5rem] items-center justify-center border-t-2 border-dashed border-border pt-4">
          <AnimatePresence mode="wait">
            <motion.div key={mode} initial={{ scale: 2.4, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: -5 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ type: "spring", stiffness: 260, damping: 16 }} className="rounded-xl border-[3px] border-navy px-4 py-2 text-center font-heading text-sm font-bold uppercase leading-tight tracking-wide text-navy">
              {path.flow[1]}
            </motion.div>
          </AnimatePresence>
        </div>
        <div aria-hidden="true" className="absolute -bottom-2.5 left-0 right-0 h-3 bg-white" style={{ clipPath: "polygon(0 0, 100% 0, 100% 40%, 97.5% 100%, 95% 40%, 92.5% 100%, 90% 40%, 87.5% 100%, 85% 40%, 82.5% 100%, 80% 40%, 77.5% 100%, 75% 40%, 72.5% 100%, 70% 40%, 67.5% 100%, 65% 40%, 62.5% 100%, 60% 40%, 57.5% 100%, 55% 40%, 52.5% 100%, 50% 40%, 47.5% 100%, 45% 40%, 42.5% 100%, 40% 40%, 37.5% 100%, 35% 40%, 32.5% 100%, 30% 40%, 27.5% 100%, 25% 40%, 22.5% 100%, 20% 40%, 17.5% 100%, 15% 40%, 12.5% 100%, 10% 40%, 7.5% 100%, 5% 40%, 2.5% 100%, 0 40%)" }} />
      </motion.div>
    </div>
  );
}

export function UsePaths({ use }) {
  const [mode, setMode] = useState(0);
  return (
    <div>
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <Receipt use={use} path={use.paths[mode]} mode={mode} />
        <div className="space-y-4">
          {use.paths.map((p, m) => {
            const Icon = iconFor(p.icon);
            const on = m === mode;
            return (
              <motion.button key={p.title} type="button" onClick={() => setMode(m)} aria-pressed={on} whileHover={{ x: 4 }} className={cn("relative block w-full overflow-hidden rounded-3xl border-2 p-6 text-left transition-colors duration-300", on ? "border-gold bg-navy text-white shadow-soft-lg" : "border-border bg-white text-navy hover:border-gold/60")}>
                <div className="flex items-center gap-4">
                  <span className={cn("flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300", on ? "bg-gold text-navy" : "bg-navy text-gold")}><Icon className="h-7 w-7" strokeWidth={1.7} /></span>
                  <p className="flex-1 font-heading text-xl">{p.title}</p>
                  <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-colors", on ? "border-gold bg-gold text-navy" : "border-navy/20 text-transparent")}><Check className="h-4 w-4" strokeWidth={3.5} /></span>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {p.flow.map((f, k) => (
                    <span key={f} className="flex items-center gap-2">
                      <span className={cn("rounded-full px-3 py-1.5 text-xs font-bold", on ? "bg-white/15 text-white" : "bg-canvas text-navy")}>{f}</span>
                      {k < p.flow.length - 1 && <ChevronRight className="h-4 w-4 text-gold" strokeWidth={3} />}
                    </span>
                  ))}
                </div>
                <p className={cn("mt-3 text-sm", on ? "text-white/80" : "text-steel")}>{p.text}</p>
              </motion.button>
            );
          })}
        </div>
      </div>
      <Reveal className="mt-10">
        <p className="flex items-start gap-3 rounded-2xl border border-gold bg-gold-light p-5 font-heading text-lg leading-snug text-navy sm:items-center">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-navy"><Check className="h-5 w-5" strokeWidth={3} /></span>
          {use.noteTitle}
        </p>
      </Reveal>
    </div>
  );
}

export function WhoBlock({ who }) {
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          {who.cases.map((c, i) => {
            const Icon = iconFor(c.icon);
            return (
              <Reveal key={c.title} delay={i * 0.1}>
                <motion.div whileHover={{ y: -6 }} className="group relative h-full overflow-hidden rounded-2xl border border-gold/30 bg-gradient-to-br from-white to-gold-light p-5 shadow-soft">
                  <span aria-hidden="true" className="absolute -right-2 -top-4 font-heading text-7xl leading-none text-navy/5">{String(i + 1).padStart(2, "0")}</span>
                  <motion.span whileHover={{ rotate: [0, -12, 12, 0] }} transition={{ duration: 0.6 }} className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-6 w-6" strokeWidth={1.75} /></motion.span>
                  <p className="relative mt-3 font-heading text-lg text-navy">{c.title}</p>
                  <p className="relative mt-1 text-sm text-steel">{c.text}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
        <Reveal>
          <p className="font-semibold text-navy">{who.priorityTitle}</p>
          <ul className="mt-3 flex flex-wrap gap-2.5">
            {who.priorities.map((p, i) => {
              const Icon = iconFor(p.icon);
              return <motion.li key={p.text} whileHover={{ y: -3 }} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-navy"><Icon className="h-4 w-4 text-gold-dark" strokeWidth={1.75} />{p.text}</motion.li>;
            })}
          </ul>
          <p className="mt-4 border-l-2 border-gold pl-4 text-sm text-steel">{who.network}</p>
        </Reveal>
      </div>
      <Reveal delay={0.1} className="h-full">
        <div className="flex h-full flex-col rounded-3xl bg-gradient-to-br from-navy to-navy-dark p-6 text-white sm:p-8">
          <p className="font-heading text-xl">{who.rulesTitle}</p>
          <p className="mt-1 text-sm text-white/65">{who.rulesLead}</p>
          <ol className="relative mt-5">
            <motion.span aria-hidden="true" className="absolute bottom-6 left-5 top-6 w-0.5 origin-top bg-gold/70" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: "easeInOut" }} />
            {who.rules.map((r, i) => {
              const Icon = iconFor(r.icon);
              return (
                <motion.li key={r.text} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.2 }} className="relative flex items-center gap-4 py-2">
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-navy text-gold"><Icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.8} /></span>
                  <span className="text-sm font-semibold">{r.text}</span>
                </motion.li>
              );
            })}
          </ol>
          <p className="mt-3 text-sm text-white/75">{who.rulesNote}</p>
          <div className="mt-5 rounded-2xl bg-gold p-4 text-navy">
            <p className="text-sm font-medium">{who.differs}</p>
            <Link to={who.differsLink.to} className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold underline decoration-navy/40 underline-offset-4">{who.differsLink.text} <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

// Συνεχόμενη «ταινία» με chips που κινείται αργά· σταματά στο hover και είναι ακίνητη για όσους έχουν μειωμένη κίνηση.
function Marquee({ items, reverse = false }) {
  const reduce = useReducedMotion();
  const row = (k) => items.map((it) => {
    const Icon = iconFor(it.icon);
    return <li key={k + it.text} className="flex shrink-0 items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white"><Icon className="h-[1.1rem] w-[1.1rem] text-gold" strokeWidth={1.75} />{it.text}</li>;
  });
  if (reduce) return <ul className="flex flex-wrap gap-3">{row("s")}</ul>;
  return (
    <div className="group relative overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}>
      <motion.ul className="flex w-max gap-3 group-hover:[animation-play-state:paused]" animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }} transition={{ repeat: Infinity, duration: 32, ease: "linear" }}>
        {row("a")}{row("b")}{row("c")}{row("d")}
      </motion.ul>
    </div>
  );
}

function Ring({ icon, fill, delay }) {
  const Icon = iconFor(icon);
  return (
    <span className="relative flex h-16 w-16 shrink-0 items-center justify-center">
      <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="none" stroke="#14305f" strokeOpacity="0.12" strokeWidth="4" />
        <motion.circle cx="32" cy="32" r="28" fill="none" stroke="#E8A020" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: fill }} viewport={{ once: true }} transition={{ duration: 1.3, delay, ease: "easeOut" }} />
      </svg>
      <Icon className="h-6 w-6 text-navy" strokeWidth={1.75} />
    </span>
  );
}

// Εξαιρέσεις και ειδικοί όροι σε δύο κινούμενες «ταινίες», και από κάτω οι αναμονές/όρια/έκταση με δακτυλίους που γεμίζουν.
export function ExclBlock({ excl }) {
  const fills = [0.55, 0.78, 0.92];
  return (
    <div>
      <Reveal>
        <p className="font-heading text-xl text-white">{excl.common.title}</p>
        <p className="mb-3 mt-1 text-sm text-white/65">{excl.common.lead}</p>
        <Marquee items={excl.common.items} />
      </Reveal>
      <Reveal className="mt-8">
        <p className="font-heading text-xl text-white">{excl.special.title}</p>
        <p className="mb-3 mt-1 text-sm text-white/65">{excl.special.lead}</p>
        <Marquee items={excl.special.items} reverse />
        <p className="mt-4 border-l-2 border-gold pl-4 text-sm text-white/75">{excl.specialNote}</p>
      </Reveal>

      <p className="mb-4 mt-12 font-heading text-2xl text-white">{excl.termsTitle}</p>
      <div className="grid gap-4 md:grid-cols-3">
        {excl.terms.map((t, i) => (
          <Reveal key={t.title} delay={i * 0.1}>
            <motion.div whileHover={{ y: -6 }} className="h-full rounded-2xl bg-white p-5 text-navy shadow-xl">
              <div className="flex items-center gap-4">
                <Ring icon={t.icon} fill={fills[i]} delay={0.2 + i * 0.2} />
                <p className="font-heading text-lg">{t.title}</p>
              </div>
              <p className="mt-4 text-sm text-steel">{t.text}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-5 rounded-2xl bg-gold p-5 text-navy">
        <p className="text-sm font-medium">{excl.example}</p>
        <p className="mt-2 text-sm font-bold">{excl.access}</p>
      </Reveal>
    </div>
  );
}

// Παράγοντες κόστους: «χάπια» που αιωρούνται ελαφρά, το καθένα με δικό του ρυθμό.
export function FloatPills({ cost }) {
  const reduce = useReducedMotion();
  return (
    <ul className="flex flex-wrap gap-3">
      {cost.factors.map((f, i) => {
        const Icon = iconFor(f.icon);
        return (
          <motion.li key={f.label} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
            <motion.span animate={reduce ? undefined : { y: [0, i % 2 ? -6 : 6, 0] }} transition={{ repeat: Infinity, duration: 3.2 + (i % 3) * 0.6, ease: "easeInOut", delay: i * 0.25 }} whileHover={{ scale: 1.06 }} className="flex items-center gap-2.5 rounded-full border border-border bg-white px-5 py-3 font-semibold text-navy shadow-soft transition-colors hover:border-gold hover:bg-gold-light">
              <Icon className="h-5 w-5 text-gold-dark" strokeWidth={1.75} />{f.label}
            </motion.span>
          </motion.li>
        );
      })}
    </ul>
  );
}

// Προϋπολογισμός: τρία βήματα με βέλη που «σπρώχνουν» προς τα δεξιά.
export function BudgetFlow({ cost }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-navy-dark p-6 text-white sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/15 blur-[60px]" />
      <p className="relative font-heading text-2xl">{cost.budgetTitle}</p>
      <p className="relative mt-3 text-white/80">{cost.budgetP}</p>
      <ol className="relative mt-6 grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {cost.budgetFlow.flatMap((b, i) => {
          const Icon = iconFor(b.icon);
          const node = (
            <motion.li key={b.text} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.18 }} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-navy"><Icon className="h-5 w-5" strokeWidth={1.9} /></span>
              <span className="text-sm font-semibold leading-snug">{b.text}</span>
            </motion.li>
          );
          return i < cost.budgetFlow.length - 1 ? [node, <li key={"a" + i} aria-hidden="true" className="hidden items-center md:flex"><motion.span animate={reduce ? undefined : { x: [-4, 5, -4] }} transition={{ repeat: Infinity, duration: 1.4, delay: i * 0.3 }}><ChevronRight className="h-6 w-6 text-gold" strokeWidth={2.5} /></motion.span></li>] : [node];
        })}
      </ol>
      <p className="relative mt-6 border-l-2 border-gold pl-4 text-sm text-white/75">{cost.budgetNote}</p>
    </div>
  );
}
