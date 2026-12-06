import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import OfferSection from "@/components/insurance/OfferSection";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import { SavingsHero } from "@/components/savings/SavingsHero";
import { CompareCards, ExampleTimeline } from "@/components/savings/SavingsParts";
import { ClauseList } from "@/components/foreigners/ForeignersParts";
import { Head } from "@/components/pet/PetParts";
import { iconFor } from "@/components/insurance/icons";
import { SAVINGS as c } from "@/lib/insurance/savings";
import { buildJsonLd } from "@/lib/insurance";
import { ArrowRight, TriangleAlert } from "lucide-react";

const JSON_LD = buildJsonLd(c);
const linkGold = "group flex items-center justify-between gap-3 rounded-2xl bg-white/10 px-5 py-4 font-semibold text-white transition-colors hover:bg-white/15";

// Δική της διάταξη: στόχος στο hero, παράδειγμα με ρυθμιστικά, σύγκριση εγγύησης και επένδυσης, παροχές, κόστος και εξαγορά.
export default function SavingsPlan() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <SavingsHero hero={c.hero} />

      {/* Πώς λειτουργεί */}
      <section id="how" className="scroll-mt-24 bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-stretch gap-8 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-8">
          <Reveal className="flex h-full flex-col">
            <SectionLabel>{c.how.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.how.h2}</h2>
            <p className="mt-4 text-steel">{c.how.p}</p>
            <ul className="mt-6 flex flex-col gap-3 lg:flex-1 lg:justify-evenly">
              {c.how.terms.map((t, i) => {
                const Icon = iconFor(t.icon);
                return (
                  <motion.li key={t.title} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="flex items-center gap-4 rounded-2xl border border-border bg-canvas px-5 py-4 transition-colors hover:border-gold/60">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-6 w-6" strokeWidth={1.8} /></span>
                    <span className="leading-snug"><span className="block text-lg font-semibold text-navy">{t.title}</span><span className="block text-steel">{t.text}</span></span>
                  </motion.li>
                );
              })}
            </ul>
            <p className="mt-6 border-l-2 border-gold pl-4 text-navy">{c.how.p2}</p>
          </Reveal>
          <Reveal delay={0.1} className="h-full"><ExampleTimeline example={c.how.example} /></Reveal>
        </div>
      </section>

      {/* Εγγύηση και επένδυση */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.compare.label} h2={c.compare.h2} sub={c.compare.sub} />
          <CompareCards compare={c.compare} />
        </div>
      </section>

      {/* Παροχές */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.benefits.label} h2={c.benefits.h2} />
          <div className="grid gap-5 md:grid-cols-3">
            {c.benefits.items.map((it, i) => {
              const Icon = iconFor(it.icon);
              return (
                <motion.div key={it.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="group flex flex-col rounded-3xl border border-border bg-canvas p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-gold/60 hover:shadow-soft-lg sm:p-7">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold transition-transform group-hover:scale-105"><Icon className="h-7 w-7" strokeWidth={1.7} /></span>
                  <h3 className="mt-5 text-xl leading-snug text-navy">{it.title}</h3>
                  <p className="mt-3 text-steel">{it.text}</p>
                </motion.div>
              );
            })}
          </div>
          <Reveal className="mt-6"><p className="mx-auto max-w-3xl text-center text-lg text-navy">{c.benefits.child}</p></Reveal>
          <Reveal delay={0.05} className="mt-6">
            <p className="mx-auto flex max-w-3xl items-start gap-3 rounded-2xl border border-gold/50 bg-gold-light p-4 text-sm font-semibold text-navy sm:p-5 sm:text-base">
              <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" strokeWidth={2} />{c.benefits.warn}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Για ποιον είναι κατάλληλη */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.regular.label} h2={c.regular.h2} />
          <div className="grid gap-5 md:grid-cols-3">
            {c.regular.items.map((it, i) => {
              const Icon = iconFor(it.icon);
              return (
                <Reveal key={it.title} delay={i * 0.08} className="h-full">
                  <div className="h-full rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-7">
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-light text-navy"><Icon className="h-6 w-6" strokeWidth={1.8} /></span>
                      <h3 className="text-xl leading-snug text-navy">{it.title}</h3>
                    </div>
                    <p className="mt-4 text-steel">{it.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Κόστος και εξαγορά */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-start gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.cost.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.cost.h2}</h2>
            <p className="mt-5 text-steel">{c.cost.p}</p>
            <p className="mt-6 border-l-2 border-gold pl-4 text-navy">{c.cost.early}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-4 font-heading text-xl text-navy">{c.cost.askTitle}</p>
            <ClauseList items={c.cost.items} />
          </Reveal>
        </div>
      </section>

      {/* Πώς σας βοηθά η Omnisure */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <SectionLabel>{c.help.label}</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl">{c.help.h2}</h2>
            <p className="mt-5 text-white/85">{c.help.p}</p>
            <p className="mt-4 text-white/75">{c.help.p2}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {c.help.chips.map((t) => <li key={t} className="rounded-full border border-gold/60 bg-white/10 px-4 py-1.5 text-sm font-semibold text-gold-light">{t}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-3 rounded-3xl bg-white/10 p-5 sm:p-7">
              {[
                { to: "/life-insurance", text: c.help.links.life },
                { to: "/team", text: c.help.links.team },
                { to: "/claims-support", text: c.help.links.claims },
              ].map((l) => (
                <Link key={l.to} to={l.to} className={linkGold}>{l.text}<ArrowRight className="h-5 w-5 shrink-0 text-gold transition-transform group-hover:translate-x-1" /></Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <Head center label="Συχνές ερωτήσεις" h2={c.faqTitle} />
          <Reveal delay={0.1}><FAQAccordion items={c.faq} /></Reveal>
        </div>
      </section>

      {/* Πώς ζητάτε προσφορά */}
      <OfferSection steps={c.steps} cta={c.cta} />
    </>
  );
}
