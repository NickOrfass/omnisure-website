import Reveal from "@/components/Reveal";
import OfferSection from "@/components/insurance/OfferSection";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import { CyberHero } from "@/components/cyber/CyberHero";
import { ClaimsBand, CoverTabs, ExclBlock, HelpBlock, InsurerAsks, TermsBlock, WhoBlock } from "@/components/cyber/CyberParts";
import { FactorPills, RelatedLinks } from "@/components/employer-liability/EmployerParts";
import { CYBER as c } from "@/lib/insurance/cyber";
import { buildJsonLd } from "@/lib/insurance";

const JSON_LD = buildJsonLd(c);

function Head({ label, h2, sub, center = false, light = false }) {
  return (
    <Reveal className={center ? "mx-auto mb-10 max-w-2xl text-center" : "mb-8 max-w-2xl"}>
      <div className={center ? "flex justify-center" : undefined}><SectionLabel>{label}</SectionLabel></div>
      <h2 className={`mt-5 text-3xl sm:text-4xl ${light ? "text-white" : "text-navy"}`}>{h2}</h2>
      {sub && <p className={`mt-4 ${light ? "text-white/80" : "text-steel"}`}>{sub}</p>}
    </Reveal>
  );
}

// Σκούρο hero-«τερματικό», καρτέλες καλύψεων, λίστες «αποκλεισμένων» και συμπαγείς ενότητες. Ίδια χρώματα με τον ιστότοπο.
export default function CyberInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <CyberHero hero={c.hero} />

      {/* Τι καλύπτει */}
      <section id="covers" className="scroll-mt-24 bg-canvas py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1280px] items-start gap-8 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:px-8">
          <Reveal>
            <SectionLabel>{c.covers.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.covers.h2}</h2>
            <p className="mt-5 text-steel">{c.covers.p}</p>
          </Reveal>
          <Reveal delay={0.1}><CoverTabs covers={c.covers} /></Reveal>
        </div>
      </section>

      {/* Για ποιες επιχειρήσεις */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <WhoBlock who={c.who} />
        </div>
      </section>

      {/* Τι δεν καλύπτεται */}
      <section className="relative overflow-hidden bg-navy-dark py-12 text-white lg:py-16">
        <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head light label={c.excl.label} h2={c.excl.h2} />
          <ExclBlock excl={c.excl} />
        </div>
      </section>

      {/* Όρια, απαλλαγές, κόστος */}
      <section className="bg-canvas py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.terms.label} h2={c.terms.h2} />
          <TermsBlock terms={c.terms} />
          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
            <Reveal>
              <p className="font-heading text-2xl text-navy">{c.terms.costTitle}</p>
              <p className="mb-5 mt-2 text-steel">{c.terms.costP}</p>
              <FactorPills cost={{ factors: c.terms.factors }} />
            </Reveal>
            <Reveal delay={0.1} className="h-full"><InsurerAsks terms={c.terms} /></Reveal>
          </div>
        </div>
      </section>

      {/* Σωστή αίτηση */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.tech.label} h2={c.tech.h2} />
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal><p className="h-full rounded-2xl bg-canvas p-6 text-steel">{c.tech.p}</p></Reveal>
            <Reveal delay={0.08}><p className="h-full rounded-2xl border border-gold/50 bg-gold-light p-6 text-navy">{c.tech.change}</p></Reveal>
          </div>
        </div>
      </section>

      {/* Πώς σας βοηθά η Omnisure */}
      <section className="bg-canvas py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8"><HelpBlock help={c.help} /></div>
      </section>

      {/* Υποστήριξη στη διαδικασία αποζημίωσης */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8"><Reveal><ClaimsBand claims={c.claims} linkTo="/claims-support" /></Reveal></div>
      </section>

      {/* FAQ + σχετικές σελίδες */}
      <section className="bg-canvas py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <Head center label="Συχνές ερωτήσεις" h2={c.faqTitle} />
          <Reveal delay={0.1}><FAQAccordion items={c.faq} /></Reveal>
        </div>
        <div className="mx-auto mt-14 max-w-[1000px] px-5 lg:px-8">
          <Reveal className="mb-6 text-center"><p className="font-heading text-2xl text-navy">Δείτε επίσης</p></Reveal>
          <RelatedLinks links={c.links} />
        </div>
      </section>

            {/* Πώς ζητάτε προσφορά */}
      <OfferSection steps={c.steps} cta={c.cta} bg="bg-white" />
    </>
  );
}
