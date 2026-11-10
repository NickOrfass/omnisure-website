import { Link } from "react-router-dom";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import OfferSection from "@/components/insurance/OfferSection";
import { CvHero } from "@/components/commercial-vehicle/CvHero";
import { CoverLadder, Dashboard, Gauge, SignSteps, UseToggles, WhoBlock } from "@/components/commercial-vehicle/CvParts";
import { FactorPills, RelatedLinks } from "@/components/employer-liability/EmployerParts";
import { COMMERCIAL_VEHICLE as c } from "@/lib/insurance/commercial-vehicle";
import { buildJsonLd } from "@/lib/insurance";

const JSON_LD = buildJsonLd(c);
const linkGold = "font-semibold text-gold underline decoration-gold/60 underline-offset-4";

function Head({ label, h2, sub, center = false, light = false }) {
  return (
    <Reveal className={center ? "mx-auto mb-10 max-w-2xl text-center" : "mb-8 max-w-2xl"}>
      <div className={center ? "flex justify-center" : undefined}><SectionLabel>{label}</SectionLabel></div>
      <h2 className={`mt-5 text-3xl sm:text-4xl ${light ? "text-white" : "text-navy"}`}>{h2}</h2>
      {sub && <p className={`mt-4 ${light ? "text-white/80" : "text-steel"}`}>{sub}</p>}
    </Reveal>
  );
}

// Σκηνή δρόμου στο ηλιοβασίλεμα με βαν που ταξιδεύει, βαν με καυτά σημεία, πινακίδες κυκλοφορίας, διακόπτες δήλωσης χρήσης,
// «ταμπλό» προειδοποιητικών λυχνιών, στροφόμετρο κόστους και πινακίδες τροχαίας στα βήματα αποζημίωσης.
export default function CommercialVehicleInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <CvHero hero={c.hero} />

      {/* Τι περιλαμβάνει */}
      <section id="covers" className="scroll-mt-24 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.covers.label} h2={c.covers.h2} />
          <CoverLadder covers={c.covers} />
          <Reveal className="mt-6"><p className="max-w-3xl border-l-2 border-gold pl-4 text-steel">{c.covers.footnote}</p></Reveal>
        </div>
      </section>

      {/* Για ποια οχήματα */}
      <section className="bg-canvas py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <WhoBlock who={c.who} />
        </div>
      </section>

      {/* Η πραγματική χρήση */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <UseToggles use={c.use} />
        </div>
      </section>

      {/* Τι δεν καλύπτεται */}
      <section className="relative overflow-hidden bg-navy py-12 text-white lg:py-16">
        <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto max-w-[1100px] px-5 lg:px-8">
          <Head light label={c.excl.label} h2={c.excl.h2} />
          <Reveal><Dashboard excl={c.excl} /></Reveal>
        </div>
      </section>

      {/* Κόστος */}
      <section className="bg-canvas py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-8">
          <Reveal>
            <Gauge />
            <p className="mt-4 text-center text-sm font-semibold text-steel">{c.cost.compareTitle}</p>
          </Reveal>
          <div>
            <Head label={c.cost.label} h2={c.cost.h2} sub={c.cost.p} />
            <FactorPills cost={c.cost} />
            <Reveal className="mt-5"><p className="border-l-2 border-gold pl-4 text-steel">{c.cost.values}</p></Reveal>
          </div>
        </div>
        <div className="mx-auto mt-10 grid max-w-[1280px] gap-5 px-5 md:grid-cols-2 lg:px-8">
          <Reveal><p className="h-full rounded-2xl bg-white p-6 text-steel shadow-soft">{c.cost.compareP}</p></Reveal>
          <Reveal delay={0.08}><p className="h-full rounded-2xl border border-gold/50 bg-gold-light p-6 text-navy">{c.cost.compareExample}</p></Reveal>
        </div>
      </section>

      {/* Πώς σας βοηθά η Omnisure + ζημιά */}
      <section className="relative overflow-hidden bg-navy-dark py-12 text-white lg:py-16">
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <SectionLabel>{c.help.label}</SectionLabel>
              <h2 className="mt-5 text-3xl sm:text-4xl">{c.help.h2}</h2>
              <p className="mt-5 text-white/85">{c.help.p}</p>
              <p className="mt-4 text-white/75">{c.help.p2}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <SectionLabel>{c.claims.label}</SectionLabel>
              <h3 className="mt-5 text-2xl sm:text-3xl">{c.claims.h2}</h3>
              <p className="mt-4 text-white/80">{c.claims.p}</p>
            </Reveal>
          </div>
          <div className="mt-10"><SignSteps claims={c.claims} /></div>
          <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-3xl border-l-2 border-gold pl-4 text-sm text-white/75">{c.claims.tip}</p>
            <Link to="/claims-support" className={`shrink-0 ${linkGold}`}>{c.claims.link}</Link>
          </div>
        </div>
      </section>

      {/* FAQ + σχετικές σελίδες */}
      <section className="bg-white py-12 lg:py-16">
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
      <OfferSection steps={c.steps} cta={c.cta} bg="bg-canvas" />
    </>
  );
}
