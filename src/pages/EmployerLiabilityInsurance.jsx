import { Link } from "react-router-dom";
import OfferSection from "@/components/insurance/OfferSection";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import { EmployerHero } from "@/components/employer-liability/EmployerHero";
import {
  AskRow, Benefits, CautionTape, CheckChips, ClaimsFlow, ConditionChain, ExclusionCards, FactorPills, NotSame,
  RelatedLinks, TickList, WorkplaceTiles,
} from "@/components/employer-liability/EmployerParts";
import { EMPLOYER_LIABILITY as c } from "@/lib/insurance/employer-liability";
import { buildJsonLd } from "@/lib/insurance";

const JSON_LD = buildJsonLd(c);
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

// Διάταξη διαφορετική από τις άλλες σελίδες ασφάλισης: ανοιχτό hero με «δίχτυ προστασίας», αλυσίδα προϋποθέσεων, κάρτες
// χώρων εργασίας, λωρίδα προσοχής στις εξαιρέσεις, λίστα ελέγχου, παράγοντες κόστους και πάνελ προσφοράς.
export default function EmployerLiabilityInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <EmployerHero hero={c.hero} />

      {/* Τι καλύπτει */}
      <section id="covers" className="scroll-mt-24 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
            <Reveal>
              <SectionLabel>{c.covers.label}</SectionLabel>
              <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.covers.h2}</h2>
              <p className="mt-5 text-steel">{c.covers.p}</p>
              <p className="mt-4 border-l-2 border-gold pl-4 text-steel">{c.covers.note}</p>
            </Reveal>
            <Reveal delay={0.1}><ConditionChain covers={c.covers} /></Reveal>
          </div>
          <div className="mt-14 lg:mt-16"><Benefits covers={c.covers} /></div>
        </div>
      </section>

      {/* Σε ποιες επιχειρήσεις */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.who.label} h2={c.who.h2} sub={c.who.p} />
          <Reveal className="mb-5"><p className="font-semibold text-navy">{c.who.lead}</p></Reveal>
          <WorkplaceTiles who={c.who} />
          <Reveal className="mt-6"><p className="border-l-2 border-gold pl-4 text-steel">{c.who.note}</p></Reveal>
        </div>
      </section>

      {/* Η καθημερινή εργασία */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div className="[&>div]:mb-0"><Head label={c.daily.label} h2={c.daily.h2} sub={c.daily.p} /></div>
            <Reveal delay={0.1} className="h-full"><NotSame daily={c.daily} /></Reveal>
          </div>
          <div className="mt-8"><AskRow asks={c.daily.asks} /></div>
        </div>
      </section>

      {/* Τι δεν καλύπτεται */}
      <section className="relative bg-navy text-white">
        <CautionTape />
        <div className="relative mx-auto max-w-[1280px] px-5 py-14 lg:px-8 lg:py-20">
          <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
          <Head light label={c.excl.label} h2={c.excl.h2} sub={c.excl.p} />
          <div className="relative grid items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
            <ExclusionCards excl={c.excl} />
            <Reveal delay={0.1} className="h-full"><CheckChips excl={c.excl} /></Reveal>
          </div>
        </div>
        <CautionTape />
      </section>

      {/* Τρία σημεία πριν από την επιλογή */}
      <section className="bg-canvas py-12 lg:py-16">
        <div className="mx-auto max-w-[1100px] px-5 lg:px-8">
          <Head center label={c.points.label} h2={c.points.h2} />
          <Reveal><TickList points={c.points} /></Reveal>
        </div>
      </section>

      {/* Κόστος */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.cost.label} h2={c.cost.h2} sub={c.cost.p} />
          <FactorPills cost={c.cost} />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Reveal><p className="h-full rounded-2xl bg-canvas p-6 text-steel">{c.cost.compare}</p></Reveal>
            <Reveal delay={0.08}><p className="h-full rounded-2xl border border-gold/50 bg-gold-light p-6 text-navy">{c.cost.change}</p></Reveal>
          </div>
        </div>
      </section>

      {/* Πώς σας βοηθά η Omnisure + περιστατικό */}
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
              <p className="text-xs font-semibold tracking-[0.18em] text-gold">{c.claims.label.toUpperCase()}</p>
              <h3 className="mt-2 text-2xl">{c.claims.h2}</h3>
              <p className="mt-4 text-white/80">{c.claims.p}</p>
              <div className="mt-8"><ClaimsFlow claims={c.claims} /></div>
              <p className="mt-8 border-l-2 border-gold pl-4 text-sm text-white/75">{c.claims.tip}</p>
              <Link to="/claims-support" className={`mt-auto pt-6 ${linkGold}`}>{c.claims.link}</Link>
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
        <div className="mx-auto mt-16 max-w-[1000px] px-5 lg:px-8">
          <Reveal className="mb-6 text-center"><p className="font-heading text-2xl text-navy">Δείτε επίσης</p></Reveal>
          <RelatedLinks links={c.links} />
        </div>
      </section>

            {/* Πώς ζητάτε προσφορά */}
      <OfferSection steps={c.steps} cta={c.cta} bg="bg-white" />
    </>
  );
}
