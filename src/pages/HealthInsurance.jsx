import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, Info } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import HealthHero from "@/components/health-insurance/HealthHero";
import BillReceipt from "@/components/health-insurance/BillReceipt";
import JourneyStepper from "@/components/health-insurance/JourneyStepper";
import CostSplitDemo from "@/components/health-insurance/CostSplitDemo";
import WhoPanels from "@/components/health-insurance/WhoPanels";
import TrueFalseDeck from "@/components/health-insurance/TrueFalseDeck";
import CostHub from "@/components/health-insurance/CostHub";
import StepsExplorer from "@/components/health-insurance/StepsExplorer";
import { HEALTH as c } from "@/lib/insurance/health";
import { INSURANCE_DISCLAIMER, buildJsonLd } from "@/lib/insurance";
import { upperNoTones } from "@/lib/utils";

const JSON_LD = buildJsonLd(c);
const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark";
const link = "font-semibold text-navy underline decoration-gold underline-offset-4";

function Head({ label, h2, sub, center = false, light = false }) {
  return (
    <Reveal className={center ? "mx-auto mb-10 max-w-2xl text-center" : "mb-10 max-w-2xl"}>
      <div className={center ? "flex justify-center" : undefined}><SectionLabel>{label}</SectionLabel></div>
      <h2 className={`mt-5 text-3xl sm:text-4xl ${light ? "" : "text-navy"}`}>{h2}</h2>
      {sub && <p className={`mt-4 ${light ? "text-white/75" : "text-steel"}`}>{sub}</p>}
    </Reveal>
  );
}

export default function HealthInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <HealthHero hero={c.hero} />

      {/* Τι καλύπτει: λογαριασμός νοσηλείας */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.bill.label} h2={c.bill.h2} sub={c.bill.sub} />
          <BillReceipt bill={c.bill} />
        </div>
      </section>

      {/* Πορεία νοσηλείας */}
      <section id="journey" className="relative scroll-mt-24 overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div className="pointer-events-none absolute -right-24 -top-10 h-80 w-80 rounded-full bg-gold/10 blur-[100px]" />
        <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center light label={c.journey.label} h2={c.journey.h2} sub={c.journey.sub} />
          <Reveal delay={0.1}><JourneyStepper phases={c.journey.phases} /></Reveal>
        </div>
      </section>

      {/* Απαλλαγή και συμμετοχή */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-stretch gap-8 px-5 lg:grid-cols-2 lg:gap-12 lg:px-8">
          <Reveal delay={0.1} className="order-2 h-full lg:order-1"><CostSplitDemo split={c.split} /></Reveal>
          <Reveal className="order-1 h-full lg:order-2">
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-navy p-7 text-white shadow-soft-lg sm:p-9">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-gold/20" />
              <SectionLabel>{c.split.label}</SectionLabel>
              <h2 className="mt-5 text-3xl sm:text-4xl">{c.split.h2}</h2>
              <p className="mt-5 text-white/80">{c.split.p1}</p>
              <p className="mt-4 text-white/80">{c.split.p2}</p>
              <div className="mt-auto border-t border-white/15 pt-6">
                <p className="text-xs font-semibold tracking-[0.18em] text-gold">{upperNoTones(c.split.perLabel)}</p>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {c.split.per.map((p) => <li key={p} className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">{p}</li>)}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Για ποιον */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.who.label} h2={c.who.h2} sub={c.who.sub} />
          <Reveal delay={0.1}><WhoPanels items={c.who.items} /></Reveal>
          <Reveal delay={0.15}><p className="mt-8 max-w-3xl text-steel">{c.who.note}</p></Reveal>
        </div>
      </section>

      {/* Ισχύει ή δεν ισχύει */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.deck.label} h2={c.deck.h2} sub={c.deck.sub} />
          <div className="mx-auto mb-12 grid max-w-4xl gap-6 text-steel md:grid-cols-2">
            <Reveal><p>{c.deck.intro1}</p></Reveal>
            <Reveal delay={0.1}><p>{c.deck.intro2}</p></Reveal>
          </div>
          <Reveal delay={0.1}><TrueFalseDeck deck={c.deck} /></Reveal>
        </div>
      </section>

      {/* Κόστος */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.cost.label} h2={c.cost.h2} sub={c.cost.p} />
          <Reveal delay={0.1}><CostHub factors={c.cost.factors} center={c.cost.hub} /></Reveal>

          <Reveal delay={0.15} className="mt-12">
            <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-navy text-white shadow-soft-lg md:grid-cols-5">
              <div className="p-7 sm:p-9 md:col-span-3">
                <SectionLabel>{c.cost.renewTitle}</SectionLabel>
                <p className="mt-5 font-heading text-2xl leading-snug sm:text-3xl">{c.cost.renewLead}</p>
                <p className="mt-6 text-sm font-semibold text-gold">{c.cost.renewAsk}</p>
                <ul className="mt-3 space-y-3">
                  {c.cost.renewChecks.map((r, i) => (
                    <motion.li key={r} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.12 }} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-navy"><Check className="h-4 w-4" strokeWidth={3} /></span>{r}
                    </motion.li>
                  ))}
                </ul>
                <p className="mt-7 flex items-start gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 text-white/85"><Info className="mt-0.5 h-5 w-5 shrink-0 text-gold" />{c.cost.renewWarn}</p>
              </div>
              <div className="flex items-center border-t border-white/10 bg-white/5 p-7 sm:p-9 md:col-span-2 md:border-l md:border-t-0">
                <div><p className="text-xs font-semibold tracking-[0.18em] text-gold">ΠΩΣ ΣΑΣ ΒΟΗΘΑΜΕ</p><p className="mt-4 text-white/80">{c.cost.renewHelp}</p></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Βήματα */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.steps.label} h2={c.steps.h2} sub={c.steps.sub} />
          <Reveal delay={0.1}><StepsExplorer items={c.steps.items} /></Reveal>

          <Reveal delay={0.1} className="mt-8">
            <div className="grid overflow-hidden rounded-3xl border border-border bg-canvas lg:grid-cols-2">
              <div className="flex flex-col p-6 sm:p-9">
                <p className="text-xs font-semibold tracking-[0.18em] text-gold-dark">ΠΡΙΝ ΑΠΟΦΑΣΙΣΕΤΕ</p>
                <p className="mt-4 text-lg text-navy">{c.steps.noteLead}</p>
                <p className="mt-4 text-sm font-semibold text-navy">{c.steps.noteKeep}</p>
                <ul className="mt-3 space-y-2.5">
                  {c.steps.noteItems.map((it) => (
                    <li key={it} className="flex items-center gap-3 text-steel"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-light text-navy"><Check className="h-4 w-4" strokeWidth={3} /></span>{it}</li>
                  ))}
                </ul>
                <Link to="/claims-support" className={`mt-auto inline-block pt-6 ${link}`}>Δείτε την υποστήριξη αποζημιώσεων</Link>
              </div>
              <div className="flex flex-col border-t border-border bg-white p-6 sm:p-9 lg:border-l lg:border-t-0">
                <p className="text-xs font-semibold tracking-[0.18em] text-gold-dark">ΠΩΣ ΣΑΣ ΒΟΗΘΑΜΕ</p>
                <p className="mt-4 text-steel">{c.help.p}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-6">
                  <Link to="/contact" className={cta}>Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <Head center label="Συχνές ερωτήσεις" h2={c.faqTitle} />
          <Reveal delay={0.1}><FAQAccordion items={c.faq} /></Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 text-center text-steel">
              {c.related.before} <Link to={c.related.link.to} className={link}>{c.related.link.text}</Link> ή όλες τις <Link to="/insurance-solutions" className={link}>ασφαλιστικές λύσεις</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Τελικό CTA */}
      <section className="bg-white py-14 lg:py-20">
        <Reveal className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <h2 className="text-3xl text-navy sm:text-4xl">{c.cta.h2}</h2>
          <p className="mt-4 text-steel">{c.cta.p}</p>
          <Link to="/contact" className={`${cta} mt-8`}>Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
          <p className="mx-auto mt-8 max-w-2xl text-xs text-steel/80">{INSURANCE_DISCLAIMER}</p>
        </Reveal>
      </section>
    </>
  );
}
