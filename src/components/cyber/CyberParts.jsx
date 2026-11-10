import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Ban, Lightbulb } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Τρεις καρτέλες (αντιμετώπιση / διακοπή εργασιών / κυβερνοεκβιασμός) αντί για ένα μακρύ κείμενο.
export function CoverTabs({ covers }) {
  const [id, setId] = useState(covers.tabs[0].id);
  const tab = covers.tabs.find((t) => t.id === id);
  return (
    <div className="rounded-3xl border border-border bg-white shadow-soft">
      <div role="tablist" aria-label={covers.h2} className="grid grid-cols-3 gap-1.5 border-b border-border p-2">
        {covers.tabs.map((t) => {
          const Icon = iconFor(t.icon);
          const on = t.id === id;
          return (
            <button key={t.id} role="tab" aria-selected={on} onClick={() => setId(t.id)} className={cn("flex flex-col items-center gap-1.5 rounded-2xl px-2 py-3 text-center text-xs font-semibold transition-colors sm:flex-row sm:justify-center sm:gap-2.5 sm:px-4 sm:text-sm", on ? "bg-navy text-white" : "text-navy hover:bg-gold-light")}>
              <Icon className={cn("h-5 w-5 shrink-0", on ? "text-gold" : "text-gold-dark")} strokeWidth={1.75} />
              {t.short}
            </button>
          );
        })}
      </div>
      <div className="min-h-[20rem] p-5 sm:p-7">
        <AnimatePresence mode="wait">
          <motion.div key={id} role="tabpanel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <p className="font-heading text-xl text-navy">{tab.label}</p>
            {tab.lead && <p className="mt-2 text-steel">{tab.lead}</p>}
            {tab.items && (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {tab.items.map((it) => {
                  const Icon = iconFor(it.icon);
                  return (
                    <li key={it.text} className="flex items-start gap-3 rounded-xl border border-border bg-canvas p-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy text-gold"><Icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.75} /></span>
                      <span className="pt-1 text-sm font-medium leading-snug text-navy">{it.text}</span>
                    </li>
                  );
                })}
              </ul>
            )}
            {tab.paras?.map((p) => <p key={p} className="mt-4 text-steel">{p}</p>)}
            {tab.example && (
              <p className="mt-5 flex gap-3 rounded-2xl border border-gold/50 bg-gold-light p-4 text-sm font-medium text-navy">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" strokeWidth={1.75} />{tab.example}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// Για ποιες επιχειρήσεις: «χάπια» κλάδων και μια κάρτα με τα τρία που συζητάμε πρώτα.
export function WhoBlock({ who }) {
  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
      <Reveal>
        <SectionLabel>{who.label}</SectionLabel>
        <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{who.h2}</h2>
        <p className="mt-4 text-steel">{who.p}</p>
        <p className="mt-6 font-semibold text-navy">{who.lead}</p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {who.types.map((t, i) => {
            const Icon = iconFor(t.icon);
            return (
              <motion.li key={t.label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.07 }} whileHover={{ y: -3 }} className="flex items-center gap-2.5 rounded-full border border-border bg-canvas px-5 py-3 font-semibold text-navy transition-colors hover:border-gold hover:bg-gold-light">
                <Icon className="h-5 w-5 text-gold-dark" strokeWidth={1.75} />{t.label}
              </motion.li>
            );
          })}
        </ul>
        <p className="mt-6 border-l-2 border-gold pl-4 text-steel">{who.note}</p>
      </Reveal>
      <Reveal delay={0.1} className="h-full">
        <div className="h-full rounded-3xl bg-navy p-6 text-white sm:p-8">
          <p className="font-heading text-xl">{who.startTitle}</p>
          <p className="mt-2 text-sm text-white/75">{who.startP}</p>
          <ul className="mt-5 space-y-2.5">
            {who.asks.map((a) => {
              const Icon = iconFor(a.icon);
              return (
                <li key={a.text} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3">
                  <Icon className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.75} /><span className="text-sm font-semibold">{a.text}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 border-l-2 border-gold pl-4 text-sm text-white/75">{who.cloud}</p>
        </div>
      </Reveal>
    </div>
  );
}

function BlockedList({ title, lead, items }) {
  return (
    <div className="h-full rounded-2xl border border-white/15 bg-white/10 p-6">
      <p className="font-heading text-xl text-white">{title}</p>
      <p className="mt-1 min-h-[1.25rem] text-sm text-white/65">{lead}</p>
      <ul className="mt-4 space-y-2.5">
        {items.map((it, i) => {
          const Icon = iconFor(it.icon);
          return (
            <motion.li key={it.text} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="flex min-h-[3.75rem] items-center gap-3 rounded-xl bg-navy-dark/60 px-4 py-3">
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gold">
                <Icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.75} />
                <Ban className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-navy-dark text-gold" strokeWidth={2.5} />
              </span>
              <span className="text-sm font-semibold text-white">{it.text}</span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

// Δύο λίστες «αποκλεισμένων» και μια κάρτα για την ηλεκτρονική απάτη.
export function ExclBlock({ excl }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <BlockedList title={excl.common.title} items={excl.common.items} />
      <BlockedList title={excl.limits.title} lead={excl.limits.lead} items={excl.limits.items} />
      <Reveal delay={0.1} className="h-full">
        <div className="flex h-full flex-col justify-center rounded-2xl bg-gold p-6 text-navy">
          <p className="font-heading text-xl leading-snug">{excl.fraudTitle}</p>
          <p className="mt-3 text-sm font-medium text-navy/85">{excl.fraud}</p>
        </div>
      </Reveal>
    </div>
  );
}

// Όρια / απαλλαγή / προϋποθέσεις σε τρεις κάρτες, και από κάτω κόστος + τι ζητά η ασφαλιστική.
export function TermsBlock({ terms }) {
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3">
        {terms.defs.map((d, i) => {
          const Icon = iconFor(d.icon);
          return (
            <Reveal key={d.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-white p-5 shadow-soft">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
                  <p className="font-heading text-lg text-navy">{d.title}</p>
                </div>
                <p className="mt-3 text-sm text-steel">{d.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
      <Reveal className="mt-4"><p className="border-l-2 border-gold pl-4 text-steel">{terms.fines}</p></Reveal>
    </div>
  );
}

export function InsurerAsks({ terms }) {
  return (
    <div className="h-full rounded-3xl bg-navy p-6 text-white sm:p-8">
      <p className="font-heading text-xl">{terms.insurerTitle}</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {terms.insurerItems.map((it) => {
          const Icon = iconFor(it.icon);
          return (
            <li key={it.text} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3">
              <Icon className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.75} /><span className="text-sm font-semibold">{it.text}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 border-l-2 border-gold pl-4 text-sm text-white/75">{terms.insurerNote}</p>
    </div>
  );
}

// Πώς σας βοηθά η Omnisure: κείμενο αριστερά και τρεις κάρτες «τι ξεκαθαρίζουμε» δεξιά, σαν πίνακας σύγκρισης.
export function HelpBlock({ help }) {
  const icons = ["ClipboardList", "Gauge", "SlidersHorizontal"];
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
      <Reveal>
        <SectionLabel>{help.label}</SectionLabel>
        <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{help.h2}</h2>
        <p className="mt-4 text-steel">{help.p}</p>
        <p className="mt-3 text-steel">{help.p2}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <ul className="space-y-3">
          {help.chips.map((c, i) => {
            const Icon = iconFor(icons[i]);
            return (
              <li key={c} className="flex items-center gap-4 rounded-2xl border border-border bg-white p-4 shadow-soft">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
                <span className="font-heading text-lg text-navy">{c}</span>
                <span aria-hidden="true" className="ml-auto font-heading text-3xl leading-none text-navy/10">{String(i + 1).padStart(2, "0")}</span>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </div>
  );
}

// Υποστήριξη αποζημίωσης: μια σκούρα «μπάντα» με τέσσερα βήματα σε σειρά (μεγάλοι αριθμοί), και κάτω η σημείωση και ο σύνδεσμος.
export function ClaimsBand({ claims, linkTo }) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-navy-dark p-6 text-white sm:p-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-50" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "40px 40px", maskImage: "radial-gradient(ellipse at 20% 0%, black, transparent 70%)", WebkitMaskImage: "radial-gradient(ellipse at 20% 0%, black, transparent 70%)" }} />
      <div className="relative">
        <p className="text-xs font-semibold tracking-[0.2em] text-gold">{claims.label.toUpperCase()}</p>
        <h2 className="mt-3 max-w-2xl text-3xl sm:text-4xl">{claims.h2}</h2>
        <p className="mt-4 max-w-3xl text-white/80">{claims.p}</p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {claims.steps.map((s, i) => {
            const Icon = iconFor(s.icon);
            return (
              <motion.li key={s.text} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.12 }} className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-5">
                <span aria-hidden="true" className="absolute right-3 top-2 font-heading text-5xl leading-none" style={{ WebkitTextStroke: "1.5px rgba(232,160,32,0.45)", color: "transparent" }}>{String(i + 1).padStart(2, "0")}</span>
                <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gold text-navy"><Icon className="h-5 w-5" strokeWidth={1.9} /></span>
                <p className="relative mt-4 font-semibold leading-snug">{s.text}</p>
              </motion.li>
            );
          })}
        </ol>
        <div className="mt-8 flex flex-col gap-5 border-t border-white/15 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-3xl border-l-2 border-gold pl-4 text-sm text-white/75">{claims.tip}</p>
          <Link to={linkTo} className="shrink-0 font-semibold text-gold underline decoration-gold/60 underline-offset-4">{claims.link}</Link>
        </div>
      </div>
    </div>
  );
}
