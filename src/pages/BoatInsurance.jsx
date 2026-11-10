import { Link } from "react-router-dom";
import OfferSection from "@/components/insurance/OfferSection";
import { Ruler } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import { BoatHero } from "@/components/boat-insurance/BoatHero";
import NeedsSplit from "@/components/boat-insurance/NeedsSplit";
import YachtParts from "@/components/boat-insurance/YachtParts";
import WarnDashboard from "@/components/boat-insurance/WarnDashboard";
import SeaChart from "@/components/boat-insurance/SeaChart";
import BoatTypes from "@/components/boat-insurance/BoatTypes";
import SpecPlate from "@/components/boat-insurance/SpecPlate";
import BoatAttention from "@/components/boat-insurance/BoatAttention";
import { BOAT as c } from "@/lib/insurance/boat";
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

// Ίδια δομή με τις υπόλοιπες σελίδες ασφάλισης. Κάθε ενότητα παρουσιάζει την πληροφορία με ναυτικό τρόπο.
export default function BoatInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <BoatHero hero={c.hero} />

      {/* Τι καλύπτει */}
      <section id="covers" className="scroll-mt-24 bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.needs.label} h2={c.needs.h2} sub={c.needs.p} />
          <NeedsSplit needs={c.needs} />
        </div>
      </section>

      {/* Τι ασφαλίζεται */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.parts.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.parts.h2}</h2>
            <p className="mt-5 text-steel">{c.parts.p}</p>
          </Reveal>
          <Reveal delay={0.1}><YachtParts parts={c.parts} /></Reveal>
        </div>
      </section>

      {/* Τι δεν καλύπτεται */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.warn.label}</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl">{c.warn.h2}</h2>
            <p className="mt-5 text-white/85">{c.warn.p}</p>
          </Reveal>
          <Reveal delay={0.1}><WarnDashboard warn={c.warn} /></Reveal>
        </div>
      </section>

      {/* Περιοχή πλόων */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.chart.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.chart.h2}</h2>
            <p className="mt-5 text-steel">{c.chart.p}</p>
            <p className="mt-4 text-steel">{c.chart.docs}</p>
          </Reveal>
          <Reveal delay={0.1}><SeaChart chart={c.chart} /></Reveal>
        </div>
      </section>

      {/* Για ποιον */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.types.label} h2={c.types.h2} sub={c.types.p} />
          <BoatTypes types={c.types} />
        </div>
      </section>

      {/* Κόστος */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.cost.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.cost.h2}</h2>
            <p className="mt-5 text-steel">{c.cost.p}</p>
            <p className="mt-4 text-steel">{c.cost.deductible}</p>
            <div className="mt-6 flex items-start gap-4 rounded-2xl border border-gold/40 bg-white p-5 shadow-soft">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold"><Ruler className="h-5 w-5" strokeWidth={1.75} /></span>
              <div>
                <p className="font-heading text-lg text-navy">{c.cost.value.title}</p>
                <p className="mt-1 text-sm text-steel">{c.cost.value.text}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}><SpecPlate cost={c.cost} /></Reveal>
        </div>
      </section>

      {/* Πώς σας βοηθά η Omnisure */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-[1280px] items-stretch gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <SectionLabel>{c.help.label}</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl">{c.help.h2}</h2>
            <p className="mt-5 text-white/85">{c.help.p}</p>
            <p className="mt-4 text-white/75">{c.help.p2}</p>
            <p className="mt-4 text-white/75">{c.help.p3}</p>
            <Link to="/team" className={`mt-5 inline-block ${linkGold}`}>{c.help.team}</Link>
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
              <Link to="/claims-support" className={`mt-auto pt-6 ${linkGold}`}>{c.claims.link}</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Τι να προσέξετε */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.attention.label} h2={c.attention.h2} sub={c.attention.p} />
          <Reveal><p className="mb-3 text-sm font-semibold text-steel">{c.attention.hint}</p></Reveal>
          <BoatAttention attention={c.attention} />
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

            {/* Πώς ζητάτε προσφορά + τελικό CTA */}
      <OfferSection steps={c.steps} cta={c.cta} note={c.steps.note} />
    </>
  );
}
