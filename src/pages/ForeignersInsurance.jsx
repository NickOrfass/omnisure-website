import { Link } from "react-router-dom";
import OfferSection from "@/components/insurance/OfferSection";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import { ForeignersHero } from "@/components/foreigners/ForeignersHero";
import { ClauseList, CoverCards, DiscussChecklist, DocStack } from "@/components/foreigners/ForeignersParts";
import { AfterSteps, Head } from "@/components/pet/PetParts";
import { iconFor } from "@/components/insurance/icons";
import { FOREIGNERS as c } from "@/lib/insurance/foreigners";
import { buildJsonLd } from "@/lib/insurance";
import { motion } from "framer-motion";
import { TriangleAlert } from "lucide-react";

const JSON_LD = buildJsonLd(c);
const link = "font-semibold text-navy underline decoration-gold underline-offset-4";
const linkGold = "font-semibold text-gold underline decoration-gold/60 underline-offset-4";

// Δική της διάταξη: διαβατήριο στο hero, τσεκάρισμα προτεραιοτήτων, κάρτες καλύψεων, όροι που ανοίγουν,
// κόστος με στοίβα δικαιολογητικών και πάνελ προσφοράς.
export default function ForeignersInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <ForeignersHero hero={c.hero} />

      {/* Ποιο πρόγραμμα χρειάζεστε */}
      <section id="program" className="scroll-mt-24 bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-stretch gap-8 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-8">
          <Reveal className="flex h-full flex-col">
            <SectionLabel>{c.program.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.program.h2}</h2>
            <p className="mt-4 text-steel">{c.program.p}</p>
            <div className="mt-7 lg:flex-1">
              <p className="text-xs font-semibold tracking-[0.14em] text-gold-dark">{c.program.purposesTitle.toUpperCase()}</p>
              <ul className="mt-3 space-y-2.5">
                {c.program.purposes.map((p, i) => {
                  const Icon = iconFor(p.icon);
                  return (
                    <motion.li key={p.title} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="flex items-center gap-3.5 rounded-2xl border border-border bg-canvas px-4 py-3 transition-colors hover:border-gold/60">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-5 w-5" strokeWidth={1.8} /></span>
                      <span className="leading-snug"><span className="block font-semibold text-navy">{p.title}</span><span className="block text-sm text-steel">{p.text}</span></span>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
            <p className="mt-6 flex items-start gap-3 rounded-2xl border border-gold/50 bg-gold-light p-4 text-sm font-semibold text-navy sm:text-base">
              <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" strokeWidth={2} />{c.program.warn}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="h-full"><DiscussChecklist program={c.program} /></Reveal>
        </div>
      </section>

      {/* Τι καλύπτει */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.covers.label} h2={c.covers.h2} sub={c.covers.p} />
          <CoverCards covers={c.covers} />
          <Reveal className="mt-8"><p className="mx-auto max-w-3xl text-center text-lg text-navy">{c.covers.split}</p></Reveal>
          <Reveal delay={0.05}>
            <p className="mt-3 text-center text-steel">
              {c.covers.links.before} <Link to="/personal-accident-insurance" className={link}>{c.covers.links.accident}</Link> {c.covers.links.middle} <Link to="/health-insurance" className={link}>{c.covers.links.health}</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Τι να προσέξετε */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <Head center label={c.attention.label} h2={c.attention.h2} />
          <Reveal delay={0.1}><ClauseList items={c.attention.items} /></Reveal>
        </div>
      </section>

      {/* Κόστος και δικαιολογητικά */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-stretch gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal className="flex h-full flex-col">
            <SectionLabel>{c.cost.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.cost.h2}</h2>
            <p className="mt-5 text-steel">{c.cost.p}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {c.cost.factors.map((f) => {
                const Icon = iconFor(f.icon);
                return <li key={f.text} className="flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-navy shadow-soft"><Icon className="h-4 w-4 text-gold-dark" strokeWidth={2} />{f.text}</li>;
              })}
            </ul>
            <p className="mt-6 border-l-2 border-gold pl-4 text-navy">{c.cost.check}</p>
            <p className="mt-4 text-steel">{c.cost.closing}</p>
          </Reveal>
          <Reveal delay={0.1} className="h-full"><DocStack cost={c.cost} /></Reveal>
        </div>
      </section>

      {/* Πώς σας υποστηρίζει η Omnisure */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-[1280px] items-stretch gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal className="flex h-full flex-col">
            <SectionLabel>{c.help.label}</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl">{c.help.h2}</h2>
            <p className="mt-5 text-white/85">{c.help.p}</p>
            <p className="mt-4 text-white/75">{c.help.p2}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {c.help.chips.map((t) => <li key={t} className="rounded-full border border-gold/60 bg-white/10 px-4 py-1.5 text-sm font-semibold text-gold-light">{t}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <div className="flex h-full flex-col rounded-3xl bg-white/10 p-6 sm:p-8">
              <div><AfterSteps steps={c.help.steps.map((s) => ({ icon: s.icon, text: s.title }))} /></div>
              <p className="mt-6 text-xl font-heading">{c.help.claims.title}</p>
              <p className="mt-2 text-white/80">{c.help.claims.p}</p>
              <p className="mt-5 border-l-2 border-gold pl-4 text-sm text-white/75">{c.help.claims.note}</p>
              <div className="mt-auto flex flex-col gap-2 pt-6">
                <Link to="/claims-support" className={linkGold}>{c.help.claims.link}</Link>
                <Link to="/insurance-solutions" className={linkGold}>{c.help.claims.solutions}</Link>
              </div>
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
      <OfferSection steps={c.steps} cta={c.cta} note={c.steps.note} />
    </>
  );
}
