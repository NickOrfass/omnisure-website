import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, Info } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import CarScene from "./CarScene";
import HouseScene from "./HouseScene";
import CoverageExplorer from "./CoverageExplorer";
import CoverFinder from "./CoverFinder";
import ProfileTabs from "./ProfileTabs";
import PhotoSlot from "./PhotoSlot";
import PolicyCardScene from "./PolicyCardScene";
import ClaimFlowScene from "./ClaimFlowScene";
import { iconFor } from "./icons";
import { INSURANCE_DISCLAIMER, buildJsonLd } from "@/lib/insurance";

const SCENES = { car: CarScene, house: HouseScene };
const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark";
const link = "font-semibold text-navy underline decoration-gold underline-offset-4";

// Κοινό πρότυπο για όλες τις σελίδες ασφάλισης. Το περιεχόμενο έρχεται από src/lib/insurance/<όνομα>.js
export default function InsurancePage({ config: c }) {
  const Scene = SCENES[c.hero.scene];
  const jsonLd = buildJsonLd(c);
  const img = c.intro.image;

  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={jsonLd} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy pt-14 pb-12 text-white lg:pt-36 lg:pb-20">
        <div className="pointer-events-none absolute -right-32 -top-10 h-72 w-72 rounded-full border border-gold/15" />
        <div className="pointer-events-none absolute -right-44 top-10 h-96 w-96 rounded-full border border-gold/10" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-8 px-5 lg:grid-cols-2 lg:gap-12 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionLabel>{c.hero.label}</SectionLabel>
            <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">{c.hero.h1}</h1>
            <p className="mt-5 max-w-xl text-lg text-white/75">{c.hero.sub}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className={cta}>Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
              <a href="#finder" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">Βρείτε τι σας ταιριάζει</a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
            <Scene className="mx-auto w-full max-w-[560px]" />
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-[24px] shadow-soft-lg">
              <PhotoSlot src={img.src} fallbackSrc={img.fallbackSrc} alt={img.alt} width={img.width} height={img.height} priority className="aspect-[16/10] transition-transform duration-700 hover:scale-105" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionLabel>{c.intro.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.intro.h2}</h2>
            <p className="mt-5 text-steel">{c.intro.p}</p>
            <ul className="mt-7 space-y-3">
              {c.intro.bullets.map((f, i) => (
                <motion.li key={f} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.12 }} className="flex items-center gap-3 text-navy">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-light text-navy"><Check className="h-4 w-4" /></span>{f}
                </motion.li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Coverages */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="max-w-2xl">
            <SectionLabel>{c.coversSection.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.coversSection.h2}</h2>
            <p className="mt-4 text-steel">{c.coversSection.sub}</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10"><CoverageExplorer covers={c.covers} label={c.coversSection.h2} /></Reveal>
        </div>
      </section>

      {/* Profiles (optional) */}
      {c.profiles && (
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
      )}

      {/* Finder */}
      <section id="finder" className={`scroll-mt-24 py-14 lg:py-20 ${c.profiles ? "bg-white" : "bg-canvas"}`}>
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <div className="flex justify-center"><SectionLabel>{c.finder.label}</SectionLabel></div>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.finder.h2}</h2>
            <p className="mt-4 text-steel">{c.finder.sub}</p>
          </Reveal>
          <Reveal delay={0.1}><CoverFinder finder={c.finder} covers={c.covers} /></Reveal>
        </div>
      </section>

      {/* Cost factors */}
      <section className={`py-14 lg:py-20 ${c.profiles ? "bg-canvas" : "bg-white"}`}>
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="max-w-2xl">
            <SectionLabel>{c.factors.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.factors.h2}</h2>
            <p className="mt-4 text-steel">{c.factors.sub}</p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.factors.items.map((f, i) => {
              const Icon = iconFor(f.icon);
              return (
                <Reveal key={f.title} delay={i * 0.06}>
                  <div className={`group h-full rounded-2xl border border-border p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-soft-lg ${c.profiles ? "bg-white" : "bg-canvas"}`}>
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
                    <h3 className="mt-4 text-xl text-navy">{f.title}</h3>
                    <p className="mt-1.5 text-steel">{f.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          {c.factors.note && (
            <Reveal delay={0.1}>
              <p className="mt-8 flex items-start gap-3 rounded-2xl border border-gold/40 bg-gold-light/50 p-5 text-navy"><Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />{c.factors.note}</p>
            </Reveal>
          )}
        </div>
      </section>

      {/* Steps */}
      <section className={`py-14 lg:py-20 ${c.profiles ? "bg-white" : "bg-canvas"}`}>
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel>{c.steps.label}</SectionLabel>
              <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.steps.h2}</h2>
            </Reveal>
            <ol className="relative mt-10 space-y-8">
              {c.steps.items.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.12}>
                  <li className="relative flex gap-5">
                    {i < c.steps.items.length - 1 && <motion.span aria-hidden="true" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.7, delay: 0.3 + i * 0.25, ease: "easeOut" }} style={{ originY: 0 }} className="absolute -bottom-8 left-5 top-10 w-px bg-gold/50" />}
                    <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-heading text-lg text-gold">{i + 1}</span>
                    <div><h3 className="text-xl text-navy">{s.title}</h3><p className="mt-1 text-steel">{s.text}</p></div>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={0.2}><p className="mt-8 text-sm text-steel">{c.steps.note}</p></Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <PolicyCardScene icon={c.steps.card.icon} title={c.steps.card.title} rows={c.steps.card.rows} />
          </Reveal>
        </div>
      </section>

      {/* Claims support */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal className="order-2 lg:order-1">
            <SectionLabel>{c.claims.label}</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl">{c.claims.h2}</h2>
            <p className="mt-5 text-white/75">{c.claims.p}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/claims-support" className={cta}>{c.claims.linkText} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
              <Link to="/team" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold transition-colors hover:bg-white/10">Γνωρίστε την ομάδα μας</Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="order-1 lg:order-2"><ClaimFlowScene /></Reveal>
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

      {/* Final CTA */}
      <section className="bg-canvas py-14 lg:py-20">
        <Reveal className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <h2 className="text-3xl text-navy sm:text-4xl">{c.finalCta.h2}</h2>
          <p className="mt-4 text-steel">{c.finalCta.p}</p>
          <Link to="/contact" className={`${cta} mt-8`}>Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
          <p className="mx-auto mt-8 max-w-2xl text-xs text-steel/80">{INSURANCE_DISCLAIMER}</p>
        </Reveal>
      </section>
    </>
  );
}
