import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Baby, Check } from "lucide-react";
import OfferSection from "@/components/insurance/OfferSection";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import { ChildHealthHero } from "@/components/childhealth/ChildHealthHero";
import { BillBar, NightChecklist, ScenarioPicker } from "@/components/childhealth/ChildHealthParts";
import { Head } from "@/components/pet/PetParts";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";
import { CHILD_HEALTH as c } from "@/lib/insurance/child-health";
import { buildJsonLd } from "@/lib/insurance";

const JSON_LD = buildJsonLd(c);

// Δική της διάταξη: επιλογή περίπτωσης, τρεις ερωτήσεις για την κλινική, νυχτερινή λίστα για τον γονέα,
// κάρτες «τι προσέχω», μπάρα απαλλαγής και ορίου.
export default function ChildHealthInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <ChildHealthHero hero={c.hero} />

      {/* Τι καλύπτουν */}
      <section id="covers" className="scroll-mt-24 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="mb-10 max-w-3xl">
            <SectionLabel>{c.covers.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.covers.h2}</h2>
            <p className="mt-4 text-steel">{c.covers.sub}</p>
          </Reveal>
          <ScenarioPicker covers={c.covers} />
          <Reveal className="mt-10">
            <p className="flex items-start gap-4 rounded-2xl bg-canvas px-5 py-4 text-navy sm:px-6">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold text-navy"><Baby className="h-5 w-5" strokeWidth={1.9} /></span>
              <span>{c.intro}</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Παιδιατρική κλινική */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
          <Reveal>
            <SectionLabel>{c.clinic.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.clinic.h2}</h2>
            <p className="mt-5 text-steel">{c.clinic.p}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-border bg-white p-6 shadow-soft-lg sm:p-8">
              <p className="font-heading text-xl leading-snug text-navy">{c.clinic.askTitle}</p>
              <ol className="relative mt-6 space-y-5">
                <span aria-hidden="true" className="absolute left-[1.4rem] top-6 bottom-6 w-px bg-gold/40" />
                {c.clinic.asks.map((a, i) => (
                  <motion.li key={a} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.12 }} className="relative flex items-center gap-5">
                    <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold font-heading text-xl text-navy ring-4 ring-white">{i + 1}</span>
                    <span className="flex-1 rounded-2xl bg-canvas px-4 py-3.5 font-semibold leading-snug text-navy">{a}</span>
                  </motion.li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Δίπλα στο παιδί */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
          <Reveal>
            <SectionLabel>{c.night.label}</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl">{c.night.h2}</h2>
            <p className="mt-5 text-white/80">{c.night.p}</p>
          </Reveal>
          <Reveal delay={0.1}><NightChecklist night={c.night} /></Reveal>
        </div>
      </section>

      {/* Τι χρειάζεται προσοχή */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.attention.label} h2={c.attention.h2} />
          <div className="grid gap-5 md:grid-cols-2">
            {c.attention.items.map((it, i) => {
              const Icon = iconFor(it.icon);
              return (
                <motion.article key={it.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: (i % 2) * 0.1 }} className={cn("rounded-3xl border p-6 sm:p-8", it.highlight ? "border-gold/60 bg-gold-light" : "border-border bg-canvas")}>
                  <div className="flex items-center gap-4">
                    <span className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-xl", it.highlight ? "bg-navy text-gold" : "bg-white text-navy shadow-soft")}><Icon className="h-6 w-6" strokeWidth={1.8} /></span>
                    <h3 className="text-xl leading-snug text-navy">{it.title}</h3>
                  </div>
                  <div className="mt-4 space-y-3 text-navy/80">
                    {it.paras.map((p) => <p key={p}>{p}</p>)}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Κόστος και σύγκριση */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.cost.label} h2={c.cost.h2} sub={c.cost.p} />
          <Reveal className="mb-8">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">{c.cost.factorsTitle}</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-2.5">
              {c.cost.factors.map((f) => (
                <li key={f} className="flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-navy shadow-soft"><Check className="h-4 w-4 text-gold-dark" strokeWidth={2.5} />{f}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal><BillBar cost={c.cost} /></Reveal>
          <Reveal delay={0.1} className="mt-6">
            <div className="rounded-3xl bg-navy p-6 text-white sm:p-8">
              <p className="font-heading text-xl">{c.cost.tipTitle}</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {c.cost.tipPoints.map((t) => <li key={t} className="rounded-full border border-gold/60 bg-white/10 px-4 py-1.5 text-sm font-semibold text-gold-light">{t}</li>)}
              </ul>
              <p className="mt-4 text-white/80">{c.cost.tip}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Πώς σας βοηθά η Omnisure */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center"><SectionLabel>{c.help.label}</SectionLabel></div>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.help.h2}</h2>
            <p className="mt-5 text-steel">{c.help.p}</p>
            <p className="mt-3 text-steel">{c.help.p2}</p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.help.links.map((l, i) => {
              const Icon = iconFor(l.icon);
              return (
                <Reveal key={l.to} delay={i * 0.08} className="h-full">
                  <Link to={l.to} className="group flex h-full flex-col rounded-3xl border border-border bg-canvas p-6 transition-all hover:-translate-y-1 hover:border-gold/60 hover:shadow-soft-lg">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold transition-colors group-hover:bg-gold group-hover:text-navy"><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
                    <span className="mt-4 flex-1 font-heading text-lg leading-snug text-navy">{l.text}</span>
                    <ArrowRight className="mt-4 h-5 w-5 text-gold-dark transition-transform group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-8">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <SectionLabel>Συχνές ερωτήσεις</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.faqTitle}</h2>
            <Link to="/contact" className="group mt-6 inline-flex items-center gap-2 font-semibold text-navy underline decoration-gold underline-offset-4 transition-colors hover:text-gold-dark">{c.cta.button} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
          </Reveal>
          <Reveal delay={0.1}><FAQAccordion items={c.faq} /></Reveal>
        </div>
      </section>

      {/* Πώς ζητάτε προσφορά */}
      <OfferSection steps={c.steps} cta={c.cta} bg="bg-white" />
    </>
  );
}
