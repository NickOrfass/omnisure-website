import { Link } from "react-router-dom";
import OfferSection from "@/components/insurance/OfferSection";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import AccidentHero from "@/components/accident-insurance/AccidentHero";
import DayCards from "@/components/accident-insurance/DayCards";
import BenefitList from "@/components/accident-insurance/BenefitList";
import ExpenseVsFixed from "@/components/accident-insurance/ExpenseVsFixed";
import CheckChips from "@/components/accident-insurance/CheckChips";
import SwipeProfiles from "@/components/accident-insurance/SwipeProfiles";
import CompareChecklist from "@/components/accident-insurance/CompareChecklist";
import { ACCIDENT as c } from "@/lib/insurance/accident";
import { buildJsonLd } from "@/lib/insurance";

const JSON_LD = buildJsonLd(c);
const link = "font-semibold text-navy underline decoration-gold underline-offset-4";
const linkGold = "font-semibold text-gold underline decoration-gold/60 underline-offset-4";

function Head({ label, h2, sub, center = false }) {
  return (
    <Reveal className={center ? "mx-auto mb-10 max-w-2xl text-center" : "mb-10 max-w-2xl"}>
      <div className={center ? "flex justify-center" : undefined}><SectionLabel>{label}</SectionLabel></div>
      <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{h2}</h2>
      {sub && <p className="mt-4 text-steel">{sub}</p>}
    </Reveal>
  );
}

// Ίδια δομή με τις υπόλοιπες σελίδες ασφάλισης. Διαφορετικά είναι μόνο τα διαδραστικά στοιχεία μέσα στις ενότητες.
export default function AccidentInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <AccidentHero hero={c.hero} activities={c.day.items} />

      {/* Η καθημερινότητά σας */}
      <section id="day" className="scroll-mt-24 bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.day.label} h2={c.day.h2} sub={c.day.sub} />
          <Reveal delay={0.1}><DayCards day={c.day} /></Reveal>
          <Reveal delay={0.15}><p className="mt-6 text-sm text-steel">{c.day.outro}</p></Reveal>
        </div>
      </section>

      {/* Τι καλύπτει */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-start gap-10 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-8">
          <Reveal className="lg:sticky lg:top-28">
            <SectionLabel>{c.basics.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.basics.h2}</h2>
            <p className="mt-5 text-steel">{c.basics.p}</p>
            <p className="mt-4 text-steel">{c.basics.p2}</p>
            <p className="mt-6 rounded-2xl border border-gold/40 bg-gold-light px-5 py-4 font-semibold text-navy">{c.basics.intro}</p>
          </Reveal>
          <BenefitList basics={c.basics} />
        </div>
      </section>

      {/* Έξοδα ή συμφωνημένη παροχή */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="mb-10 grid gap-6 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionLabel>{c.split.label}</SectionLabel>
              <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.split.h2}</h2>
            </div>
            <div className="space-y-4 text-steel">
              <p>{c.split.p}</p>
              <p>{c.split.p2}</p>
            </div>
          </Reveal>
          <ExpenseVsFixed split={c.split} />
        </div>
      </section>

      {/* Τι ελέγχουμε */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-[1280px] items-start gap-10 lg:items-center px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <SectionLabel>{c.checks.label}</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl">{c.checks.h2}</h2>
            <p className="mt-5 text-white/85">{c.checks.p}</p>
            <p className="mt-4 text-white/75">{c.checks.p2}</p>
          </Reveal>
          <Reveal delay={0.1}><CheckChips checks={c.checks} /></Reveal>
        </div>
      </section>

      {/* Για ποιον είναι κατάλληλη */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.choose.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.choose.h2}</h2>
            <p className="mt-5 text-steel">{c.choose.p}</p>
            <p className="mt-4 text-steel">{c.choose.p2}</p>
            <p className="mt-4 text-steel">{c.choose.docs}</p>
            <p className="mt-4 text-steel">{c.choose.related.before} <Link to={c.choose.related.link.to} className={link}>{c.choose.related.link.text}</Link> {c.choose.related.mid} <Link to={c.choose.related.link2.to} className={link}>{c.choose.related.link2.text}</Link>.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-border bg-canvas p-6 sm:p-8"><SwipeProfiles choose={c.choose} /></div>
          </Reveal>
        </div>
      </section>

      {/* Κόστος */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-start gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.cost.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.cost.h2}</h2>
            <p className="mt-5 text-steel">{c.cost.p}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {c.cost.factors.map((f, i) => (
                <motion.li key={f} initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06, type: "spring", stiffness: 320, damping: 20 }} className="rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-gold hover:bg-gold-light">{f}</motion.li>
              ))}
            </ul>
            <p className="mt-6 text-steel">{c.cost.budget}</p>
          </Reveal>
          <Reveal delay={0.1}><CompareChecklist cost={c.cost} /></Reveal>
        </div>
      </section>

      {/* Πώς σας βοηθά η Omnisure */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-[1280px] items-stretch gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <SectionLabel>{c.help.label}</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl">{c.help.h2}</h2>
            <p className="mt-5 text-white/85">{c.help.p}</p>
            <p className="mt-4 text-white/75">{c.help.p2}</p>
            <p className="mt-4 text-white/75">{c.help.p3}</p>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <div className="flex h-full flex-col rounded-3xl bg-white/10 p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-gold">{c.claims.label.toUpperCase()}</p>
              <h3 className="mt-2 text-2xl">{c.claims.h2}</h3>
              <p className="mt-4 text-white/80">{c.claims.p}</p>
              <ol className="mt-6 space-y-3">
                {c.claims.steps.map((s, i) => (
                  <li key={s} className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold font-heading text-lg text-navy">{i + 1}</span>
                    <span className="font-semibold">{s}</span>
                  </li>
                ))}
              </ol>
              <Link to="/claims-support" className={`mt-auto pt-6 ${linkGold}`}>Δείτε την υποστήριξη αποζημιώσεων</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-14 lg:py-20">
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
      <OfferSection steps={c.steps} cta={c.cta} bg="bg-canvas" />
    </>
  );
}
