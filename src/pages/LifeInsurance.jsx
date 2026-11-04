import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import LifeHero from "@/components/life-insurance/LifeHero";
import NeedsBuilder from "@/components/life-insurance/NeedsBuilder";
import CapitalChart from "@/components/life-insurance/CapitalChart";
import SituationsCarousel from "@/components/life-insurance/SituationsCarousel";
import AddonSwitches from "@/components/life-insurance/AddonSwitches";
import ScenarioToggle from "@/components/life-insurance/ScenarioToggle";
import OfferCompare from "@/components/life-insurance/OfferCompare";
import ChatDemo from "@/components/life-insurance/ChatDemo";
import StepsTimeline from "@/components/life-insurance/StepsTimeline";
import { LIFE as c } from "@/lib/insurance/life";
import { INSURANCE_DISCLAIMER, buildJsonLd } from "@/lib/insurance";

const JSON_LD = buildJsonLd(c);
const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark";
const link = "font-semibold text-navy underline decoration-gold underline-offset-4";

function Head({ label, h2, sub, center = false }) {
  return (
    <Reveal className={center ? "mx-auto mb-10 max-w-2xl text-center" : "mb-10 max-w-2xl"}>
      <div className={center ? "flex justify-center" : undefined}><SectionLabel>{label}</SectionLabel></div>
      <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{h2}</h2>
      {sub && <p className="mt-4 text-steel">{sub}</p>}
    </Reveal>
  );
}

export default function LifeInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <LifeHero hero={c.hero} />

      {/* Χτίστε την κάλυψή σας */}
      <section id="builder" className="scroll-mt-24 bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.builder.label} h2={c.builder.h2} sub={c.builder.sub} />
          <Reveal delay={0.1}><NeedsBuilder builder={c.builder} /></Reveal>
        </div>
      </section>

      {/* Τι καλύπτει */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-stretch gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal className="flex h-full flex-col">
            <SectionLabel>{c.basics.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.basics.h2}</h2>
            <p className="mt-5 text-steel">{c.basics.p}</p>
            <div className="mt-8 flex flex-1 flex-col justify-center rounded-3xl bg-navy p-6 text-white shadow-soft-lg sm:p-8">
              <p className="font-heading text-xl">{c.basics.savingsTitle}</p>
              <p className="mt-3 text-white/80">{c.basics.savings}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="h-full"><CapitalChart basics={c.basics} /></Reveal>
        </div>
      </section>

      {/* Για ποιον */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.situations.label} h2={c.situations.h2} />
          <SituationsCarousel situations={c.situations} />
        </div>
      </section>

      {/* Πρόσθετες παροχές */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.addons.label} h2={c.addons.h2} sub={c.addons.sub} />
          <Reveal delay={0.1}><AddonSwitches addons={c.addons} /></Reveal>
          <Reveal delay={0.15}><p className="mt-6 text-center text-sm text-steel">{c.addons.note}</p></Reveal>
        </div>
      </section>

      {/* Ασθένεια ή ατύχημα, όρια */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.scenario.label} h2={c.scenario.h2} sub={c.scenario.p} />
          <Reveal delay={0.1}><ScenarioToggle scenario={c.scenario} /></Reveal>
        </div>
      </section>

      {/* Κόστος */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-start gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.cost.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.cost.h2}</h2>
            <p className="mt-5 text-steel">{c.cost.p}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {c.cost.factors.map((f, i) => (
                <motion.li key={f} initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06, type: "spring", stiffness: 320, damping: 20 }} className="rounded-full border border-border bg-canvas px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-gold hover:bg-gold-light">{f}</motion.li>
              ))}
            </ul>
            <p className="mt-6 flex items-start gap-3 rounded-2xl border border-gold/40 bg-white p-5 text-steel shadow-soft"><Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />{c.cost.renew}</p>
            <p className="mt-5 text-steel">{c.cost.budget}</p>
          </Reveal>
          <Reveal delay={0.1}><OfferCompare cost={c.cost} /></Reveal>
        </div>
      </section>

      {/* Πώς βοηθά η Omnisure */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <SectionLabel>{c.chat.label}</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl">{c.chat.h2}</h2>
            <p className="mt-5 text-white/85">{c.chat.p}</p>
            <p className="mt-4 text-white/75">{c.chat.p2}</p>
            <p className="mt-4 text-white/75">{c.chat.p3}</p>
          </Reveal>
          <Reveal delay={0.1}><ChatDemo chat={c.chat} /></Reveal>
        </div>
      </section>

      {/* Βήματα */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.steps.label} h2={c.steps.h2} sub={c.steps.sub} />
          <StepsTimeline items={c.steps.items} />
          <Reveal delay={0.1}><p className="mx-auto mt-10 max-w-3xl text-center text-sm text-steel">{c.steps.note}</p></Reveal>
        </div>
      </section>

      {/* Δικαιούχοι */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto grid max-w-[1280px] items-center gap-8 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.claims.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.claims.h2}</h2>
            <p className="mt-4 text-steel">{c.claims.p}</p>
            <Link to="/claims-support" className={`mt-5 inline-block ${link}`}>Δείτε την υποστήριξη αποζημιώσεων</Link>
          </Reveal>
          <Reveal delay={0.1}>
            <ol className="space-y-3">
              {c.claims.steps.map((s, i) => (
                <li key={s} className="flex items-center gap-4 rounded-2xl border border-border bg-canvas p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy font-heading text-lg text-gold">{i + 1}</span>
                  <span className="font-semibold text-navy">{s}</span>
                </li>
              ))}
            </ol>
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
              {c.related.before} <Link to={c.related.link.to} className={link}>{c.related.link.text}</Link> ή δείτε όλες τις <Link to="/insurance-solutions" className={link}>ασφαλιστικές λύσεις</Link>.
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
