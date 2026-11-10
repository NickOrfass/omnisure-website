import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Τρεις προϋποθέσεις σε αλυσίδα: μια χρυσή γραμμή «ζωγραφίζεται» από πάνω προς τα κάτω και κάθε κρίκος ανάβει με τη σειρά.
export function ConditionChain({ covers }) {
  return (
    <div className="rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-8">
      <p className="text-xs font-semibold tracking-[0.16em] text-gold-dark">{covers.chainTitle.toUpperCase()}</p>
      <ol className="relative mt-6">
        {covers.chain.map((c, i, all) => {
          const Icon = iconFor(c.icon);
          return (
            <motion.li key={c.title} className="relative flex gap-5 pb-8 last:pb-0" initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: 0.25 + i * 0.3 }}>
              {i < all.length - 1 && <motion.span aria-hidden="true" className="absolute bottom-0 left-6 top-12 w-0.5 origin-top -translate-x-1/2 bg-gold" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: 0.5 + i * 0.3 }} />}
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-navy text-gold"><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
              <div className="pt-1">
                <p className="font-heading text-lg leading-snug text-navy">{c.title}</p>
                <p className="mt-1 text-sm text-steel">{c.text}</p>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

// Τρεις παροχές σε κάρτες με χρυσή γραμμή που ανοίγει στο hover, και λωρίδα με τα όρια.
export function Benefits({ covers }) {
  return (
    <div>
      <div className="max-w-2xl">
        <h3 className="text-2xl text-navy sm:text-3xl">{covers.benefitsTitle}</h3>
        <p className="mt-3 text-steel">{covers.benefitsLead}</p>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {covers.benefits.map((b, i) => {
          const Icon = iconFor(b.icon);
          return (
            <Reveal key={b.title} delay={i * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-canvas p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
                <p className="mt-4 font-heading text-xl text-navy">{b.title}</p>
                <p className="mt-2 text-steel">{b.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
      <Reveal className="mt-8 rounded-2xl bg-navy p-6 text-white sm:p-8">
        <p className="text-white/85">{covers.limitsNote}</p>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {covers.limitChips.map((c) => (
            <li key={c} className="rounded-full border border-gold/60 bg-white/10 px-4 py-1.5 text-sm font-semibold text-gold-light">{c}</li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

// Έξι «κάρτες χώρου εργασίας». Στο hover η κάρτα σηκώνεται και το εικονίδιο γίνεται χρυσό.
export function WorkplaceTiles({ who }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {who.types.map((t, i) => {
        const Icon = iconFor(t.icon);
        return (
          <motion.li key={t.label} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.45, delay: i * 0.07 }} className="group relative flex items-center gap-5 overflow-hidden rounded-2xl border border-border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-soft-lg">
            <span aria-hidden="true" className="absolute -right-2 -top-4 font-heading text-7xl leading-none text-navy/5 transition-colors group-hover:text-gold/20">{String(i + 1).padStart(2, "0")}</span>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-navy"><Icon className="h-7 w-7" strokeWidth={1.6} /></span>
            <span className="relative font-heading text-lg leading-snug text-navy">{t.label}</span>
          </motion.li>
        );
      })}
    </ul>
  );
}

// Τι καταγράφουμε: μία σειρά από συμπαγείς κάρτες που εμφανίζονται διαδοχικά.
export function AskRow({ asks }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {asks.map((a, i) => {
        const Icon = iconFor(a.icon);
        return (
          <motion.li key={a.text} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.4, delay: i * 0.08 }} className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-canvas p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-soft">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-gold transition-colors group-hover:bg-gold group-hover:text-navy"><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
            <span className="text-sm font-semibold leading-snug text-navy">{a.text}</span>
          </motion.li>
        );
      })}
    </ul>
  );
}

// «Δεν είναι το ίδιο»: δύο κάρτες με ένα ≠ ανάμεσά τους.
export function NotSame({ daily }) {
  const L = iconFor(daily.left.icon);
  const R = iconFor(daily.right.icon);
  return (
    <div className="h-full rounded-3xl bg-navy p-6 text-white sm:p-8">
      <p className="text-xs font-semibold tracking-[0.16em] text-gold">{daily.notSameTitle.toUpperCase()}</p>
      <div className="mt-5 grid items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-white/10 p-5 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-gold"><L className="h-6 w-6" strokeWidth={1.75} /></span>
          <span className="font-semibold">{daily.left.label}</span>
        </div>
        <motion.span aria-hidden="true" className="mx-auto flex h-12 w-12 items-center justify-center self-center rounded-full bg-gold font-heading text-3xl leading-none text-navy" animate={{ scale: [1, 1.12, 1] }} transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}>≠</motion.span>
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-gold/60 bg-white/5 p-5 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-navy"><R className="h-6 w-6" strokeWidth={1.75} /></span>
          <span className="font-semibold">{daily.right.label}</span>
        </div>
      </div>
      <p className="mt-6 text-white/80">{daily.notSame}</p>
    </div>
  );
}

// Λωρίδα προσοχής (χρυσό/μπλε διαγώνιο μοτίβο), όπως στα εργοτάξια.
export function CautionTape({ className = "" }) {
  return <div aria-hidden="true" className={cn("h-3 w-full", className)} style={{ backgroundImage: "repeating-linear-gradient(-45deg, #E8A020 0 18px, #0b1a33 18px 36px)" }} />;
}

export function ExclusionCards({ excl }) {
  return (
    <ul className="grid h-full gap-4 sm:grid-cols-2 sm:grid-rows-2">
      {excl.tags.map((t, i) => {
        const Icon = iconFor(t.icon);
        return (
          <motion.li key={t.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.45, delay: i * 0.08 }} className="flex items-center gap-4 rounded-2xl border border-white/15 border-l-4 border-l-gold bg-white/10 p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold text-navy"><Icon className="h-5 w-5" strokeWidth={1.9} /></span>
            <div>
              <p className="font-heading text-lg leading-snug text-white">{t.title}</p>
              <p className="mt-1 text-sm text-white/75">{t.text}</p>
            </div>
          </motion.li>
        );
      })}
    </ul>
  );
}

export function CheckChips({ excl }) {
  return (
    <div className="h-full rounded-2xl bg-white p-6 text-navy shadow-soft-lg sm:p-8">
      <p className="font-heading text-xl">{excl.checkTitle}</p>
      <p className="mt-2 text-steel">{excl.checkLead}</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {excl.checks.map((c) => {
          const Icon = iconFor(c.icon);
          return (
            <li key={c.text} className="flex items-center gap-3 rounded-xl border border-border bg-canvas px-4 py-3 font-semibold">
              <Icon className="h-5 w-5 shrink-0 text-gold-dark" strokeWidth={1.75} />{c.text}
            </li>
          );
        })}
      </ul>
      <p className="mt-5 border-l-2 border-gold pl-4 text-sm text-steel">{excl.note}</p>
    </div>
  );
}

// Λίστα ελέγχου: τρεις κάρτες δίπλα-δίπλα· πατάτε μια κάρτα για να την «τσεκάρετε». Από κάτω, δύο σύντομες σημειώσεις.
export function TickList({ points }) {
  const [done, setDone] = useState([]);
  const toggle = (i) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
  return (
    <div>
      <p className="mb-4 text-center text-sm font-semibold text-steel" aria-live="polite">Ζητήστε να διευκρινιστούν · {done.length} από {points.items.length} ελέγχθηκαν</p>
      <ul className="grid gap-4 md:grid-cols-3">
        {points.items.map((p, i) => {
          const on = done.includes(i);
          return (
            <li key={p.title}>
              <button type="button" onClick={() => toggle(i)} aria-pressed={on} className={cn("flex h-full w-full items-center gap-4 rounded-2xl border-2 p-5 text-left transition-colors", on ? "border-gold bg-gold-light" : "border-border bg-white hover:border-gold/60")}>
                <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 transition-colors", on ? "border-gold bg-gold text-navy" : "border-navy/25 bg-canvas text-transparent")}>
                  <AnimatePresence>{on && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check className="h-5 w-5" strokeWidth={3} /></motion.span>}</AnimatePresence>
                </span>
                <span className="font-heading text-lg leading-snug text-navy">{p.title}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <p className="flex items-center rounded-2xl bg-white p-5 text-steel shadow-soft">{points.legal}</p>
        <p className="flex items-center rounded-2xl border border-gold/50 bg-gold-light p-5 font-medium text-navy">{points.warn}</p>
      </div>
    </div>
  );
}

// Παράγοντες κόστους: «χάπια» που εμφανίζονται διαδοχικά και ανάβουν στο hover.
export function FactorPills({ cost }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {cost.factors.map((f, i) => {
        const Icon = iconFor(f.icon);
        return (
          <motion.li key={f.label} initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.06 }} whileHover={{ y: -3 }} className="flex items-center gap-2.5 rounded-full border border-border bg-white px-5 py-3 font-semibold text-navy shadow-soft transition-colors hover:border-gold hover:bg-gold-light">
            <Icon className="h-5 w-5 text-gold-dark" strokeWidth={1.75} />{f.label}
          </motion.li>
        );
      })}
    </ul>
  );
}

// Τέσσερα στάδια όταν προκύψει περιστατικό, με γραμμή που ζωγραφίζεται.
export function ClaimsFlow({ claims }) {
  return (
    <ol className="relative grid gap-5 sm:grid-cols-4">
      <motion.span aria-hidden="true" className="absolute left-[12%] right-[12%] top-7 hidden h-0.5 origin-left bg-gold/60 sm:block" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: "easeInOut" }} />
      {claims.steps.map((s, i) => {
        const Icon = iconFor(s.icon);
        return (
          <motion.li key={s.text} className="relative flex flex-col items-center gap-3 text-center sm:px-1" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: 0.1 + i * 0.15 }}>
            <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-white text-navy shadow-soft"><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
            <span className="text-sm font-semibold text-white">{s.text}</span>
          </motion.li>
        );
      })}
    </ol>
  );
}

export function RelatedLinks({ links }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {links.map((l) => {
        const Icon = iconFor(l.icon);
        return (
          <li key={l.to}>
            <Link to={l.to} className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-soft-lg">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
              <span className="flex-1 font-semibold text-navy">{l.text}</span>
              <ArrowRight className="h-5 w-5 text-gold transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

// Τελικό πάνελ: αριστερά ο τίτλος με τα τρία βήματα σε συμπαγείς γραμμές, δεξιά η πρόσκληση για προσφορά.
export function CtaPanel({ steps, cta }) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-navy text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/15 blur-[70px]" />
      <div className="relative grid lg:grid-cols-[1.25fr_0.75fr]">
        <div className="p-6 sm:p-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold">{steps.label.toUpperCase()}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">{steps.h2}</h2>
          <p className="mt-3 text-white/75">{steps.sub}</p>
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
          <Link to="/contact" className="group mt-6 inline-flex items-center justify-center gap-2 self-start rounded-full bg-navy px-7 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-dark">{cta.button} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
        </div>
      </div>
    </div>
  );
}
