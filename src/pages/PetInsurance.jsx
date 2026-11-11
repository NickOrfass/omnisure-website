import { Link } from "react-router-dom";
import { Route } from "lucide-react";
import OfferSection from "@/components/insurance/OfferSection";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import { PetHero } from "@/components/pet/PetHero";
import { AfterSteps, AttentionTabs, CostEquation, CoverSplit, DiscussList, Head, PetKinds, RouteVisual } from "@/components/pet/PetParts";
import { PET as c } from "@/lib/insurance/pet";
import { buildJsonLd } from "@/lib/insurance";

const JSON_LD = buildJsonLd(c);
const linkGold = "font-semibold text-gold underline decoration-gold/60 underline-offset-4";

// Δική της διάταξη: σκύλος και γάτα κάτω από ασπίδα-καρδιά, δύο ξεχωριστές καλύψεις με «≠», κάρτες ειδών, καρτέλες προσοχής,
// εξίσωση κόστους και πάνελ προσφοράς.
export default function PetInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <PetHero hero={c.hero} />

      {/* Τι περιλαμβάνει */}
      <section id="covers" className="scroll-mt-24 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.covers.label} h2={c.covers.h2} sub={c.covers.p} />
          <CoverSplit covers={c.covers} />
          <Reveal className="mt-8"><p className="mx-auto max-w-3xl text-center text-lg text-navy">{c.covers.split}</p></Reveal>
        </div>
      </section>

      {/* Για ποια κατοικίδια */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.fits.label} h2={c.fits.h2} sub={c.fits.p} />
          <PetKinds fits={c.fits} />
          <Reveal className="mt-6"><p className="border-l-2 border-gold pl-4 text-steel">{c.fits.note}</p></Reveal>
          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
            <Reveal className="h-full">
              <div className="flex h-full flex-col rounded-3xl border border-gold/50 bg-gold-light p-6 sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold"><Route className="h-6 w-6" strokeWidth={1.8} /></span>
                <p className="mt-5 font-heading text-2xl text-navy">Η καθημερινότητά σας</p>
                <p className="mt-3 text-navy/85">{c.fits.daily}</p>
                <div className="mt-auto"><RouteVisual /></div>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="h-full"><DiscussList fits={c.fits} /></Reveal>
          </div>
        </div>
      </section>

      {/* Τι χρειάζεται προσοχή */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1100px] px-5 lg:px-8">
          <Head center label={c.attention.label} h2={c.attention.h2} />
          <AttentionTabs attention={c.attention} />
        </div>
      </section>

      {/* Κόστος */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.cost.label} h2={c.cost.h2} sub={c.cost.p} />
          <CostEquation cost={c.cost} />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Reveal><p className="h-full rounded-2xl bg-white p-6 text-steel shadow-soft">{c.cost.compare}</p></Reveal>
            <Reveal delay={0.08}><p className="h-full rounded-2xl border border-gold/50 bg-gold-light p-6 text-navy">{c.cost.example}</p></Reveal>
          </div>
          <Reveal className="mt-8"><p className="border-l-2 border-gold pl-4 text-navy">{c.cost.closing}</p></Reveal>
        </div>
      </section>

      {/* Πώς σας βοηθά η Omnisure */}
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
              <p className="text-xs font-semibold tracking-[0.18em] text-gold">{c.help.after.label.toUpperCase()}</p>
              <h3 className="mt-2 text-2xl">{c.help.after.h2}</h3>
              <p className="mt-4 text-white/80">{c.help.after.p}</p>
              <div className="mt-6"><AfterSteps steps={c.help.after.steps} /></div>
              <p className="mt-6 border-l-2 border-gold pl-4 text-sm text-white/75">{c.help.after.note}</p>
              <Link to="/claims-support" className={`mt-auto pt-6 ${linkGold}`}>{c.help.after.link}</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ + σχετικές σελίδες */}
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
