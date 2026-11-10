import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Scale } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

export function Head({ label, h2, sub, center = false, light = false }) {
  return (
    <Reveal className={center ? "mx-auto mb-10 max-w-2xl text-center" : "mb-8 max-w-2xl"}>
      <div className={center ? "flex justify-center" : undefined}><SectionLabel>{label}</SectionLabel></div>
      <h2 className={cn("mt-5 text-3xl sm:text-4xl", light ? "text-white" : "text-navy")}>{h2}</h2>
      {sub && <p className={cn("mt-4", light ? "text-white/80" : "text-steel")}>{sub}</p>}
    </Reveal>
  );
}

// Πέντε πράγματα που κάνουμε, σε γραμμές με εικονίδιο, και δίπλα μια σκούρα κάρτα με τον ρόλο της Omnisure.
export function SupportBlock({ support }) {
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
      <div>
        <p className="mb-3 font-heading text-xl text-navy">{support.listTitle}</p>
        <ul className="space-y-2.5">
          {support.items.map((it, i) => {
            const Icon = iconFor(it.icon);
            return (
              <motion.li key={it.text} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.4, delay: i * 0.08 }} className="group flex items-center gap-4 rounded-2xl border border-border bg-white p-4 shadow-soft transition-colors hover:border-gold/60">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold transition-colors group-hover:bg-gold group-hover:text-navy"><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
                <span className="flex-1 text-sm font-semibold leading-snug text-navy sm:text-base">{it.text}</span>
                <span className="font-heading text-2xl leading-none text-navy/15">{String(i + 1).padStart(2, "0")}</span>
              </motion.li>
            );
          })}
        </ul>
      </div>
      <Reveal delay={0.1} className="h-full">
        <div className="flex h-full flex-col justify-center rounded-3xl bg-gradient-to-br from-navy to-navy-dark p-6 text-white shadow-soft-lg sm:p-8">
          <p className="text-white/90">{support.goal}</p>
          <div className="mt-6 rounded-2xl bg-gold p-5 text-navy">
            <p className="text-sm font-medium leading-relaxed">{support.role}</p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

// Τρεις κάρτες-στάδια, με κυκλικό εικονίδιο που «κάθεται» στο πάνω μέρος της κάθε κάρτας.
export function FirstSteps({ first }) {
  return (
    <div className="relative">
      <ol className="grid gap-5 lg:grid-cols-3">
        {first.steps.map((s, i) => {
          const Icon = iconFor(s.icon);
          return (
            <motion.li key={s.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: i * 0.14 }} className="relative flex flex-col">
              <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-navy text-gold shadow-lg"><Icon className="h-6 w-6" strokeWidth={1.8} /></span>
              <div className="-mt-7 flex flex-1 flex-col rounded-3xl border border-border bg-white p-6 pt-10 shadow-soft">
                <p className="text-xs font-bold tracking-[0.14em] text-gold-dark">ΒΗΜΑ {i + 1}</p>
                <p className="mt-1 font-heading text-xl leading-snug text-navy">{s.title}</p>
                {s.paras.map((p, k) => <p key={k} className={cn("mt-3 text-sm leading-relaxed", k === 0 ? "text-steel" : "rounded-xl bg-gold-light p-3 font-medium text-navy")}>{p}</p>)}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

// Καρτέλες ανά είδος ζημιάς: λίστα εγγράφων ως «χάπια» και η εξήγηση από κάτω.
export function DocTabs({ docs }) {
  const [id, setId] = useState(docs.tabs[0].id);
  const tab = docs.tabs.find((t) => t.id === id);
  return (
    <div className="rounded-3xl border border-border bg-white shadow-soft-lg">
      <div role="tablist" aria-label={docs.hint} className="grid gap-1.5 border-b border-border p-2 sm:grid-cols-3">
        {docs.tabs.map((t) => {
          const Icon = iconFor(t.icon);
          const on = t.id === id;
          return (
            <button key={t.id} role="tab" aria-selected={on} onClick={() => setId(t.id)} className={cn("flex items-center justify-center gap-2.5 rounded-2xl px-4 py-3.5 text-sm font-semibold transition-colors", on ? "bg-navy text-white" : "text-navy hover:bg-gold-light")}>
              <Icon className={cn("h-5 w-5 shrink-0", on ? "text-gold" : "text-gold-dark")} strokeWidth={1.75} />{t.label}
            </button>
          );
        })}
      </div>
      <div className="min-h-[15rem] p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div key={id} role="tabpanel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <p className="text-xs font-bold tracking-[0.14em] text-gold-dark">ΕΝΔΕΧΕΤΑΙ ΝΑ ΖΗΤΗΘΟΥΝ</p>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {tab.items.map((it) => (
                <li key={it} className="flex items-center gap-2 rounded-full border border-gold/50 bg-gold-light px-4 py-2 text-sm font-semibold text-navy">
                  <Check className="h-4 w-4 text-gold-dark" strokeWidth={3} />{it}
                </li>
              ))}
            </ul>
            <p className="mt-5 leading-relaxed text-steel">{tab.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="flex items-center gap-3 rounded-b-3xl border-t border-border bg-canvas px-6 py-4 text-sm font-medium text-navy sm:px-8">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-navy">{(() => { const I = iconFor("Lock"); return <I className="h-4 w-4" strokeWidth={2} />; })()}</span>{docs.sensitive}
      </p>
    </div>
  );
}

// Σχηματικό διάγραμμα «κόστος ζημιάς = αποζημίωση + απαλλαγή». Οι μπάρες γεμίζουν όταν εμφανιστεί το διάγραμμα. Χωρίς ποσά.
export function DeductibleBar({ assess }) {
  return (
    <div className="rounded-3xl bg-gradient-to-br from-navy to-navy-dark p-6 text-white shadow-soft-lg sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold text-navy"><Scale className="h-5 w-5" strokeWidth={1.9} /></span>
        <p className="font-heading text-xl">{assess.deductibleTitle}</p>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-white/85">{assess.deductible}</p>
      <div className="mt-6">
        <p className="mb-2 text-xs font-semibold text-white/60">{assess.barCost}</p>
        <div className="flex h-12 overflow-hidden rounded-xl bg-white/10">
          <motion.div className="bg-gold" initial={{ width: 0 }} whileInView={{ width: "78%" }} viewport={{ once: true }} transition={{ duration: 1, ease: "easeOut" }} />
          <motion.div className="bg-white/35" initial={{ width: 0 }} whileInView={{ width: "22%" }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.5, ease: "easeOut" }} />
        </div>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          <li className="flex items-center gap-2.5 text-xs font-semibold text-white/90 sm:text-sm"><span className="h-3 w-3 shrink-0 rounded-sm bg-gold" />{assess.barPaid}</li>
          <li className="flex items-center gap-2.5 text-xs font-semibold text-white/90 sm:text-sm"><span className="h-3 w-3 shrink-0 rounded-sm bg-white/35" />{assess.barDeductible}</li>
        </ul>
        <p className="mt-2 text-xs text-white/55">{assess.barNote}</p>
      </div>
    </div>
  );
}

export function AssessBlock({ assess }) {
  return (
    <div>
      <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
        <div>
          <p className="font-semibold text-navy">{assess.lead}</p>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {assess.factors.map((f, i) => {
              const Icon = iconFor(f.icon);
              return (
                <motion.li key={f.label} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ y: -3 }} className="flex items-center gap-3 rounded-2xl border border-border bg-white p-4 shadow-soft">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
                  <span className="text-sm font-semibold leading-snug text-navy">{f.label}</span>
                </motion.li>
              );
            })}
          </ul>
          <p className="mt-5 border-l-2 border-gold pl-4 text-steel">{assess.more}</p>
        </div>
        <Reveal delay={0.1} className="h-full"><DeductibleBar assess={assess} /></Reveal>
      </div>
      <Reveal className="mt-6"><p className="rounded-2xl border border-gold/50 bg-gold-light p-5 font-medium text-navy">{assess.help}</p></Reveal>
    </div>
  );
}

// Τρία βήματα ως «γραμμή διαδικασίας» με μεγάλους αριθμούς, και από κάτω δύο σημειώσεις (προσωπικός φάκελος / διαφωνία).
export function ProcessBlock({ process }) {
  const Folder = iconFor("FolderOpen");
  return (
    <div>
      <ol className="grid gap-5 md:grid-cols-3">
        {process.steps.map((s, i) => (
          <motion.li key={s.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: i * 0.14 }} className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-soft ring-1 ring-border">
            <span aria-hidden="true" className="font-heading text-7xl leading-none" style={{ WebkitTextStroke: "1.5px #14305f", color: "transparent" }}>{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-3 font-heading text-xl text-navy">{s.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-steel">{s.text}</p>
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-gold" />
          </motion.li>
        ))}
      </ol>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <Reveal className="h-full">
          <div className="flex h-full gap-4 rounded-3xl border border-border bg-white p-6 shadow-soft">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-gold"><Folder className="h-6 w-6" strokeWidth={1.8} /></span>
            <p className="text-sm leading-relaxed text-steel">{process.fileTip}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="h-full">
          <div className="h-full rounded-3xl border border-gold/50 bg-gold-light p-6">
            <p className="font-heading text-lg text-navy">{process.disputeTitle}</p>
            <p className="mt-2 text-sm leading-relaxed text-navy/85">{process.dispute}</p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export function ContactPanel({ contact }) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-navy text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/15 blur-[70px]" />
      <div className="relative grid lg:grid-cols-[1.2fr_0.8fr]">
        <div className="p-6 sm:p-10">
          <SectionLabel>{contact.label}</SectionLabel>
          <h2 className="mt-4 text-3xl sm:text-4xl">{contact.h2}</h2>
          <p className="mt-3 text-white/80">{contact.p}</p>
          <p className="mt-6 font-heading text-lg">{contact.firstTitle}</p>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {contact.first.map((f, i) => {
              const Icon = iconFor(f.icon);
              return (
                <li key={f.text} className={cn("flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3", i === contact.first.length - 1 && contact.first.length % 2 === 1 && "sm:col-span-2")}>
                  <Icon className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.75} /><span className="text-sm font-semibold">{f.text}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 border-l-2 border-gold pl-4 text-sm text-white/75">{contact.team}</p>
        </div>
        <div className="flex flex-col justify-center bg-gold p-6 text-navy sm:p-10">
          <h3 className="font-heading text-2xl leading-snug sm:text-3xl">{contact.h3}</h3>
          <p className="mt-2 text-navy/80">{contact.p3}</p>
          <Link to="/contact" className="group mt-6 inline-flex items-center justify-center gap-2 self-start rounded-full bg-navy px-7 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-dark">{contact.button} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
        </div>
      </div>
    </div>
  );
}
