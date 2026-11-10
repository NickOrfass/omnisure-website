import { Link } from "react-router-dom";
import OfferSection from "@/components/insurance/OfferSection";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import { GlHero } from "@/components/general-liability/GlHero";
import HubDiagram from "@/components/general-liability/HubDiagram";
import Storyboard from "@/components/general-liability/Storyboard";
import TypeWheel from "@/components/general-liability/TypeWheel";
import Padlocks from "@/components/general-liability/Padlocks";
import CoverMatrix from "@/components/general-liability/CoverMatrix";
import SwayTags from "@/components/general-liability/SwayTags";
import NestedLimits from "@/components/general-liability/NestedLimits";
import { GENERAL_LIABILITY as c } from "@/lib/insurance/general-liability";
import { buildJsonLd } from "@/lib/insurance";

const JSON_LD = buildJsonLd(c);
const link = "font-semibold text-navy underline decoration-gold underline-offset-4";
const linkGold = "font-semibold text-gold underline decoration-gold/60 underline-offset-4";

function Head({ label, h2, sub, center = false, light = false }) {
  return (
    <Reveal className={center ? "mx-auto mb-10 max-w-2xl text-center" : "mb-10 max-w-2xl"}>
      <div className={center ? "flex justify-center" : undefined}><SectionLabel>{label}</SectionLabel></div>
      <h2 className={`mt-5 text-3xl sm:text-4xl ${light ? "text-white" : "text-navy"}`}>{h2}</h2>
      {sub && <p className={`mt-4 ${light ? "text-white/80" : "text-steel"}`}>{sub}</p>}
    </Reveal>
  );
}

// Ίδια δομή και χρώματα με τις υπόλοιπες σελίδες ασφάλισης, με άλλες μεθόδους: διάγραμμα κέντρου-ακτίνων, κόμικ σε καρέ,
// τροχός επιλογής, λουκέτα, πίνακας κινδύνου × κάλυψης, ετικέτες που λικνίζονται και ομόκεντρα όρια.
export default function GeneralLiabilityInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <GlHero hero={c.hero} />

      {/* Τι καλύπτει */}
      <section id="covers" className="scroll-mt-24 bg-canvas py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.covers.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.covers.h2}</h2>
            <p className="mt-5 text-steel">{c.covers.p}</p>
            <p className="mt-4 border-l-2 border-gold pl-4 text-steel">{c.covers.note}</p>
          </Reveal>
          <Reveal delay={0.1}><HubDiagram covers={c.covers} /></Reveal>
        </div>
      </section>

      {/* Ένα παράδειγμα */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.story.label} h2={c.story.h2} sub={c.story.p} />
          <Storyboard story={c.story} />
        </div>
      </section>

      {/* Για ποιες επιχειρήσεις */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.who.label} h2={c.who.h2} sub={c.who.p} />
          <Reveal><TypeWheel who={c.who} /></Reveal>
        </div>
      </section>

      {/* Ειδικές ανάγκες */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.special.label} h2={c.special.h2} sub={c.special.p} />
          <Reveal><Padlocks special={c.special} /></Reveal>
        </div>
      </section>

      {/* Ποια κάλυψη, πότε */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.matrix.label} h2={c.matrix.h2} sub={c.matrix.p} />
          <Reveal><CoverMatrix matrix={c.matrix} /></Reveal>
        </div>
      </section>

      {/* Τι δεν καλύπτεται */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head light label={c.excl.label} h2={c.excl.h2} sub={c.excl.p} />
          <SwayTags excl={c.excl} />
        </div>
      </section>

      {/* Κόστος και όρια */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.limits.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.limits.h2}</h2>
            <p className="mt-5 text-steel">{c.limits.p}</p>
            <p className="mt-5 text-sm font-semibold text-navy">{c.limits.asks}</p>
            <ul className="mt-2 border-t border-navy/15">
              {c.limits.askItems.map((t) => (
                <li key={t} className="flex items-center gap-3 border-b border-navy/15 py-2.5 text-[0.95rem] font-medium text-navy"><span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />{t}</li>
              ))}
            </ul>
            <p className="mt-5 text-steel">{c.limits.legal}</p>
            <p className="mt-4 border-l-2 border-gold pl-4 text-steel">{c.limits.deductible}</p>
          </Reveal>
          <Reveal delay={0.1}><NestedLimits limits={c.limits} /></Reveal>
        </div>
      </section>

      {/* Πώς σας βοηθά η Omnisure */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-[1280px] items-stretch gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal className="flex h-full flex-col justify-between gap-8">
            <div>
              <SectionLabel>{c.help.label}</SectionLabel>
              <h2 className="mt-5 text-3xl sm:text-4xl">{c.help.h2}</h2>
              <p className="mt-5 text-white/85">{c.help.p}</p>
              <p className="mt-4 text-white/75">{c.help.p2}</p>
              <p className="mt-4 text-white/75">{c.help.p3}</p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/20 p-6">
              <p className="max-w-xs font-heading text-xl leading-snug">{c.cta.p}</p>
              <Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark">{c.cta.button} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            </div>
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
              <p className="mt-5 border-l-2 border-gold pl-4 text-sm text-white/75">{c.claims.tip}</p>
              <Link to="/claims-support" className={`mt-auto pt-6 ${linkGold}`}>{c.claims.link}</Link>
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

            {/* Πώς ζητάτε προσφορά + τελικό CTA */}
      <OfferSection steps={c.steps} cta={c.cta} note={c.steps.note} />
    </>
  );
}
