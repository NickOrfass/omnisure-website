import { Link } from "react-router-dom";
import OfferSection from "@/components/insurance/OfferSection";
import { ArrowRight, Globe } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import { ProHero } from "@/components/professional-liability/ProHero";
import { ClaimPath, CoverList } from "@/components/professional-liability/CoverList";
import LiquidTanks from "@/components/professional-liability/LiquidTanks";
import { ProfessionWords, WorkColumns } from "@/components/professional-liability/WhoSection";
import CoverQuiz from "@/components/professional-liability/CoverQuiz";
import Redaction from "@/components/professional-liability/Redaction";
import DatesTimeline from "@/components/professional-liability/DatesTimeline";
import OfferCompare from "@/components/professional-liability/OfferCompare";
import { PROFESSIONAL_LIABILITY as c } from "@/lib/insurance/professional-liability";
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

function PlainList({ title, items }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.16em] text-gold-dark">{title.toUpperCase()}</p>
      <ul className="mt-3 border-t border-navy/15">
        {items.map((t) => (
          <li key={t} className="flex items-center gap-3 border-b border-navy/15 py-2.5 text-[0.95rem] font-medium text-navy"><span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />{t}</li>
        ))}
      </ul>
    </div>
  );
}

// Ίδια δομή και χρώματα με τις υπόλοιπες σελίδες ασφάλισης, αλλά με άλλες μεθόδους: κείμενο που φωτίζεται με το scroll,
// δεξαμενές με υγρό, τροχός επιλογής, διάγραμμα Venn, λογοκριμένη λίστα, φιλμ που σύρεται και συγκριτής με λαβή.
export default function ProfessionalLiabilityInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <ProHero hero={c.hero} words={c.who.professions.map((p) => p.acc)} />

      {/* Τι καλύπτει */}
      <section id="covers" className="scroll-mt-24 bg-canvas py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.covers.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.covers.h2}</h2>
            <p className="mt-5 text-steel">{c.covers.p}</p>
            <div className="mt-6 border-l-2 border-gold pl-4"><ClaimPath flow={c.covers.flow} /></div>
            <p className="mt-6 text-sm text-steel">{c.covers.note}</p>
          </Reveal>
          <Reveal delay={0.1}><CoverList title={c.covers.listTitle} items={c.covers.items} /></Reveal>
        </div>
      </section>

      {/* Αποζημίωση και έξοδα υπεράσπισης */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.limits.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.limits.h2}</h2>
            <p className="mt-5 text-steel">{c.limits.p}</p>
            <p className="mt-4 border-l-2 border-gold pl-4 text-steel">{c.limits.deductible}</p>
          </Reveal>
          <Reveal delay={0.1}><LiquidTanks limits={c.limits} /></Reveal>
        </div>
      </section>

      {/* Σε ποιους απευθύνεται */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.who.label} h2={c.who.h2} sub={c.who.p} />
          <ProfessionWords professions={c.who.professions} />
          <div className="mt-14"><WorkColumns who={c.who} /></div>
        </div>
      </section>
      {/* Διαφορά από τη γενική αστική ευθύνη */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.router.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.router.h2}</h2>
            <p className="mt-5 text-steel">{c.router.p}</p>
          </Reveal>
          <Reveal delay={0.1}><CoverQuiz quiz={c.router.quiz} /></Reveal>
        </div>
      </section>

      {/* Εξαιρέσεις */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head light label={c.excl.label} h2={c.excl.h2} />
          <Redaction excl={c.excl} />
        </div>
      </section>

      {/* Ημερομηνίες */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.dates.label} h2={c.dates.h2} sub={c.dates.p} />
          <p className="mb-4 hidden text-sm font-semibold text-steel lg:block">{c.dates.hint}</p>
          <DatesTimeline dates={c.dates} />
        </div>
      </section>

      {/* Κόστος */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-start gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.cost.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.cost.h2}</h2>
            <p className="mt-5 text-steel">{c.cost.p}</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <PlainList title={c.cost.profileTitle} items={c.cost.profile} />
              <PlainList title={c.cost.optionsTitle} items={c.cost.options} />
            </div>
            <p className="mt-6 flex items-start gap-3 text-sm text-steel"><Globe className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />{c.cost.abroad}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <OfferCompare offers={c.cost.offers} />
            <p className="mt-5 text-steel">{c.cost.compare}</p>
          </Reveal>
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
