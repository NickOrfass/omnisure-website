import { Link } from "react-router-dom";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import OfferSection from "@/components/insurance/OfferSection";
import { CorpHero } from "@/components/corporate-health/CorpHero";
import { BenefitStage, BudgetFlow, ExclBlock, FloatPills, UsePaths, WhoBlock } from "@/components/corporate-health/CorpParts";
import { ClaimsFlow, RelatedLinks } from "@/components/employer-liability/EmployerParts";
import { CORPORATE_HEALTH as c } from "@/lib/insurance/corporate-health";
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

// Ζεστό hero με ομάδα ανθρώπων και «καρδιά», πίνακας παροχών σαν έντυπο, διαδρομές χρήσης, εξαιρέσεις σε σκούρο φόντο και κοινό
// τέλος προσφοράς.
export default function CorporateHealthInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <CorpHero hero={c.hero} />

      {/* Τι περιλαμβάνει */}
      <section id="covers" className="scroll-mt-24 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.covers.label} h2={c.covers.h2} sub={c.covers.p} />
          <BenefitStage covers={c.covers} />
          <Reveal className="mt-6"><p className="max-w-3xl border-l-2 border-gold pl-4 text-steel">{c.covers.extra}</p></Reveal>
        </div>
      </section>

      {/* Πώς χρησιμοποιεί ο εργαζόμενος την κάλυψη */}
      <section className="bg-canvas py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.use.label} h2={c.use.h2} />
          <UsePaths use={c.use} />
        </div>
      </section>

      {/* Σε ποιες επιχειρήσεις */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.who.label} h2={c.who.h2} sub={c.who.p} />
          <WhoBlock who={c.who} />
        </div>
      </section>

      {/* Εξαιρέσεις, αναμονές, όρια */}
      <section className="relative overflow-hidden bg-navy-dark py-12 text-white lg:py-16">
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head light label={c.excl.label} h2={c.excl.h2} sub={c.excl.p} />
          <ExclBlock excl={c.excl} />
        </div>
      </section>

      {/* Κόστος και προϋπολογισμός */}
      <section className="bg-canvas py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.cost.label} h2={c.cost.h2} sub={c.cost.p} />
          <FloatPills cost={c.cost} />
          <Reveal className="mt-5"><p className="max-w-3xl border-l-2 border-gold pl-4 text-steel">{c.cost.renewal}</p></Reveal>
          <div className="mt-8"><Reveal><BudgetFlow cost={c.cost} /></Reveal></div>
        </div>
      </section>

      {/* Πώς σας βοηθά η Omnisure + χρήση και αποζημιώσεις */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1280px] items-stretch gap-6 px-5 lg:grid-cols-2 lg:gap-8 lg:px-8">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-border bg-canvas p-6 sm:p-8">
              <SectionLabel>{c.help.label}</SectionLabel>
              <h2 className="mt-4 text-3xl text-navy">{c.help.h2}</h2>
              <p className="mt-4 text-steel">{c.help.p}</p>
              <p className="mt-3 text-steel">{c.help.p2}</p>
              <ul className="mt-auto flex flex-wrap gap-2.5 pt-6">
                {c.help.chips.map((t) => <li key={t} className="rounded-full border border-gold/60 bg-gold-light px-4 py-1.5 text-sm font-semibold text-navy">{t}</li>)}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <div className="flex h-full flex-col rounded-3xl bg-navy p-6 text-white sm:p-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-gold">{c.claims.label.toUpperCase()}</p>
              <h3 className="mt-2 text-2xl sm:text-3xl">{c.claims.h2}</h3>
              <p className="mt-4 text-white/80">{c.claims.p}</p>
              <div className="mt-7"><ClaimsFlow claims={c.claims} /></div>
              <p className="mt-7 border-l-2 border-gold pl-4 text-sm text-white/75">{c.claims.tip}</p>
              <Link to="/claims-support" className={`mt-auto pt-5 ${linkGold}`}>{c.claims.link}</Link>
            </div>
          </Reveal>
        </div>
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
