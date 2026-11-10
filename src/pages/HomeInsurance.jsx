import { Link } from "react-router-dom";
import OfferSection from "@/components/insurance/OfferSection";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import ProfileTabs from "@/components/insurance/ProfileTabs";
import ScopeExplorer from "@/components/home-insurance/ScopeExplorer";
import RiskFlipGrid from "@/components/home-insurance/RiskFlipGrid";
import AskChecklist from "@/components/home-insurance/AskChecklist";
import UnderinsuranceDemo from "@/components/home-insurance/UnderinsuranceDemo";
import ClaimsStepper from "@/components/home-insurance/ClaimsStepper";
import HomeAttention from "@/components/home-insurance/HomeAttention";
import { HOME as c } from "@/lib/insurance/home";
import { buildJsonLd } from "@/lib/insurance";

const JSON_LD = buildJsonLd(c);
const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark";
const link = "font-semibold text-navy underline decoration-gold underline-offset-4";

export default function HomeInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      {/* Hero: φωτογραφία πλήρους πλάτους */}
      <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-navy pt-14 pb-14 text-white lg:min-h-[640px] lg:pt-36">
        <motion.img
          src={c.photo.src} alt={c.photo.alt} width={c.photo.width} height={c.photo.height} fetchpriority="high" decoding="async"
          initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 14, ease: "easeOut" }}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_8%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/20 max-lg:via-navy/80 max-lg:to-navy/55" />
        <div className="relative mx-auto w-full max-w-[1280px] px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <SectionLabel>{c.hero.label}</SectionLabel>
            <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl lg:text-[3.4rem]">{c.hero.h1}</h1>
            <p className="mt-5 max-w-xl text-lg text-white/80">{c.hero.sub}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {c.hero.chips.map((chip, i) => (
                <motion.li key={chip} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.08 }} className="rounded-full border border-white/35 bg-white/10 px-4 py-1.5 text-sm font-semibold backdrop-blur">{chip}</motion.li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className={cta}>Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
              <a href="#askme" className="inline-flex items-center justify-center rounded-full border border-white/35 px-7 py-3.5 font-semibold transition-colors hover:bg-white/10">Οι ερωτήσεις που αξίζει να κάνετε</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white py-12 lg:py-16">
        <Reveal className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <p className="font-heading text-2xl leading-snug text-navy sm:text-3xl">{c.intro.p1}</p>
          <p className="mt-5 text-steel">{c.intro.p2}</p>
        </Reveal>
      </section>

      {/* Τι ασφαλίζεται */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <SectionLabel>{c.scope.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.scope.h2}</h2>
            <p className="mt-4 text-steel">{c.scope.sub}</p>
          </Reveal>
          <Reveal delay={0.1}><ScopeExplorer scope={c.scope} /></Reveal>
        </div>
      </section>

      {/* Κίνδυνοι */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <SectionLabel>{c.risks.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.risks.h2}</h2>
            <p className="mt-4 text-steel">{c.risks.sub}</p>
          </Reveal>
          <RiskFlipGrid risks={c.risks} />
        </div>
      </section>

      {/* Προφίλ */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <div className="flex justify-center"><SectionLabel>{c.profiles.label}</SectionLabel></div>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.profiles.h2}</h2>
            <p className="mt-4 text-steel">{c.profiles.sub}</p>
          </Reveal>
          <Reveal delay={0.1}><ProfileTabs items={c.profiles.items} /></Reveal>
        </div>
      </section>

      {/* Υπασφάλιση */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-start gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.under.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.under.h2}</h2>
            <p className="mt-5 text-steel">{c.under.p1}</p>
            <p className="mt-4 text-steel">{c.under.p2}</p>
            <p className="mt-4 text-steel">{c.under.p3}</p>
          </Reveal>
          <Reveal delay={0.1}><UnderinsuranceDemo under={c.under} /></Reveal>
        </div>
      </section>

      {/* Ερωτήσεις */}
      <section id="askme" className="scroll-mt-24 bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <div className="flex justify-center"><SectionLabel>{c.asks.label}</SectionLabel></div>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.asks.h2}</h2>
            <p className="mt-4 text-steel">{c.asks.sub}</p>
          </Reveal>
          <Reveal delay={0.1}><AskChecklist asks={c.asks} /></Reveal>
        </div>
      </section>

      {/* Αποζημίωση */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <div className="flex justify-center"><SectionLabel>{c.claims.label}</SectionLabel></div>
            <h2 className="mt-5 text-3xl sm:text-4xl">{c.claims.h2}</h2>
          </Reveal>
          <ClaimsStepper steps={c.claims.steps} />
          <Reveal delay={0.2} className="mt-12 text-center">
            <Link to="/claims-support" className={cta}>Υποστήριξη στη διαδικασία αποζημίωσης <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
          </Reveal>
        </div>
      </section>

      {/* Τι να προσέξετε */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <SectionLabel>{c.attention.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.attention.h2}</h2>
            <p className="mt-4 text-steel">{c.attention.p}</p>
          </Reveal>
          <HomeAttention attention={c.attention} />
          <Reveal className="mt-8">
            <p className="flex items-center gap-3 rounded-2xl bg-navy p-5 font-heading text-lg leading-snug text-white"><span className="h-8 w-1 shrink-0 rounded-full bg-gold" />{c.attention.closing}</p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <Reveal className="text-center">
            <div className="flex justify-center"><SectionLabel>Συχνές ερωτήσεις</SectionLabel></div>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.faqTitle}</h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-10"><FAQAccordion items={c.faq} /></Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 text-center text-steel">
              {c.related.before} <Link to={c.related.link.to} className={link}>{c.related.link.text}</Link> ή όλες τις <Link to="/insurance-solutions" className={link}>ασφαλιστικές λύσεις</Link>.
            </p>
          </Reveal>
        </div>
      </section>

            {/* Τελικό CTA */}
      <OfferSection steps={c.steps} cta={c.cta} bg="bg-canvas" />
    </>
  );
}
