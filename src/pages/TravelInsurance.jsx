import { Link } from "react-router-dom";
import { ArrowRight, Info } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import TravelHero from "@/components/travel-insurance/TravelHero";
import BoardingPlanner from "@/components/travel-insurance/BoardingPlanner";
import RouteExplorer from "@/components/travel-insurance/RouteExplorer";
import EkaaCompare from "@/components/travel-insurance/EkaaCompare";
import StampCards from "@/components/travel-insurance/StampCards";
import TripModes from "@/components/travel-insurance/TripModes";
import PlanCompare, { NeedsList } from "@/components/travel-insurance/PlanCompare";
import TravelWallet from "@/components/travel-insurance/TravelWallet";
import BoardingSteps from "@/components/travel-insurance/BoardingSteps";
import { TRAVEL as c } from "@/lib/insurance/travel";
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

export default function TravelInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <TravelHero hero={c.hero} />

      {/* Σχεδιάστε το ταξίδι σας */}
      <section id="planner" className="scroll-mt-24 bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.planner.label} h2={c.planner.h2} sub={c.planner.sub} />
          <Reveal delay={0.1}><BoardingPlanner planner={c.planner} /></Reveal>
        </div>
      </section>

      {/* Διαδρομή / τι καλύπτει */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.route.label} h2={c.route.h2} sub={c.route.sub} />
          <div className="pt-6"><Reveal delay={0.1}><RouteExplorer route={c.route} /></Reveal></div>
        </div>
      </section>

      {/* ΕΚΑΑ */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.ekaa.label} h2={c.ekaa.h2} sub={c.ekaa.sub} />
          <Reveal delay={0.1}><EkaaCompare ekaa={c.ekaa} /></Reveal>
        </div>
      </section>

      {/* Τι χρειάζεται έλεγχο */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.checks.label} h2={c.checks.h2} sub={c.checks.sub} />
          <Reveal delay={0.1}><StampCards checks={c.checks} /></Reveal>
        </div>
      </section>

      {/* Ένα ταξίδι ή ετήσιο */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.trips.label} h2={c.trips.h2} sub={c.trips.sub} />
          <Reveal delay={0.1}><TripModes trips={c.trips} /></Reveal>
        </div>
      </section>

      {/* Κόστος */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.cost.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.cost.h2}</h2>
            <p className="mt-5 text-steel">{c.cost.p}</p>
            <NeedsList cost={c.cost} />
            <p className="mt-4 text-sm text-steel">{c.cost.needsNote}</p>
            <p className="mt-6 flex items-start gap-3 rounded-2xl border border-gold/40 bg-white p-5 text-steel shadow-soft"><Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />{c.cost.watch}</p>
          </Reveal>
          <Reveal delay={0.1} className="h-full min-w-0"><PlanCompare cost={c.cost} /></Reveal>
        </div>
      </section>

      {/* Πορτοφόλι ταξιδιού και αποζημίωση */}
      <section className="relative overflow-hidden bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.wallet.label} h2={c.wallet.h2} sub={c.wallet.sub} />
          <Reveal delay={0.1}><TravelWallet wallet={c.wallet} /></Reveal>
          <Reveal delay={0.15}><p className="mt-8 text-center text-steel">Για την υποστήριξη σε αποζημίωση, δείτε τη σελίδα <Link to="/claims-support" className={link}>αποζημιώσεων</Link>.</p></Reveal>
        </div>
      </section>

      {/* Βήματα */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.steps.label} h2={c.steps.h2} sub={c.steps.sub} />
          <BoardingSteps items={c.steps.items} />
          <Reveal delay={0.1}><p className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-gold/40 bg-canvas p-5 text-steel"><Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />{c.steps.note}</p></Reveal>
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
          <Link to="/contact" className={`${cta} mt-8`}>{c.cta.button} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
          <p className="mx-auto mt-8 max-w-2xl text-xs text-steel/80">{INSURANCE_DISCLAIMER}</p>
        </Reveal>
      </section>
    </>
  );
}
