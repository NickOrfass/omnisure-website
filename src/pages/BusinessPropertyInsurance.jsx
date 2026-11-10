import { Link } from "react-router-dom";
import OfferSection from "@/components/insurance/OfferSection";
import { motion } from "framer-motion";
import { Info, Scale, ShieldAlert } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import { iconFor } from "@/components/insurance/icons";
import { BusinessHero } from "@/components/business-property/BusinessHero";
import BuildingLayers from "@/components/business-property/BuildingLayers";
import PolicyClauses from "@/components/business-property/PolicyClauses";
import LimitsGauges from "@/components/business-property/LimitsGauges";
import FloorPlan from "@/components/business-property/FloorPlan";
import UnderInsurance from "@/components/business-property/UnderInsurance";
import BpAttention from "@/components/business-property/BpAttention";
import { BUSINESS_PROPERTY as c } from "@/lib/insurance/business-property";
import { buildJsonLd } from "@/lib/insurance";

const JSON_LD = buildJsonLd(c);
const link = "font-semibold text-navy underline decoration-gold underline-offset-4";
const linkGold = "font-semibold text-gold underline decoration-gold/60 underline-offset-4";

function Head({ label, h2, sub, center = false }) {
  return (
    <Reveal className={center ? "mx-auto mb-10 max-w-2xl text-center" : "mb-10 max-w-2xl"}>
      <div className={center ? "flex justify-center" : undefined}><SectionLabel>{label}</SectionLabel></div>
      <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{h2}</h2>
      {sub && <p className="mt-4 text-steel">{sub}</p>}
    </Reveal>
  );
}

// Ίδια δομή και χρώματα με τις υπόλοιπες σελίδες ασφάλισης. Οι ενότητες παρουσιάζουν την πληροφορία με εικόνες ακινήτου.
export default function BusinessPropertyInsurance() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <BusinessHero hero={c.hero} />

      {/* Τι καλύπτει */}
      <section id="covers" className="scroll-mt-24 bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.layers.label} h2={c.layers.h2} sub={c.layers.p} />
          <Reveal delay={0.1}><BuildingLayers layers={c.layers} /></Reveal>
        </div>
      </section>

      {/* Τι χρειάζεται έλεγχο */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-stretch gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-8">
          <Reveal className="flex h-full flex-col justify-center gap-8">
            <div>
              <SectionLabel>{c.caution.label}</SectionLabel>
              <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.caution.h2}</h2>
              <p className="mt-5 text-steel">{c.caution.p}</p>
            </div>
            <div className="rounded-2xl border border-border bg-canvas p-5">
              <p className="text-xs font-semibold tracking-[0.18em] text-gold-dark">{c.caution.legendTitle.toUpperCase()}</p>
              <ul className="mt-4 space-y-3 text-sm text-navy">
                <li className="flex items-center gap-3"><span className="rounded px-1.5 py-0.5 font-heading" style={{ backgroundColor: "rgba(232,160,32,0.34)" }}>{c.caution.legend[0].sample}</span>{c.caution.legend[0].text}</li>
                <li className="flex items-center gap-3"><span className="font-heading italic text-gold-dark">{c.caution.legend[1].sample}</span>{c.caution.legend[1].text}</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="h-full"><PolicyClauses caution={c.caution} /></Reveal>
        </div>
      </section>

      {/* Όρια, απαλλαγές, μέτρα */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.limits.label} h2={c.limits.h2} sub={c.limits.p} />
          <LimitsGauges limits={c.limits} />
          <Reveal delay={0.1} className="mt-6 grid items-stretch gap-4 md:grid-cols-3">
            {[
              { icon: Info, text: c.limits.special },
              { icon: ShieldAlert, text: c.limits.declare },
              { icon: Scale, text: c.limits.liability },
            ].map((n) => (
              <p key={n.text} className="flex h-full items-start gap-3 rounded-2xl border border-gold/40 bg-white p-4 text-sm text-steel shadow-soft"><n.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />{n.text}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Για ποιους χώρους */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-stretch gap-10 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.spaces.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.spaces.h2}</h2>
            <p className="mt-5 text-steel">{c.spaces.p}</p>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {c.spaces.types.map((t, i) => {
                const Icon = iconFor(t.icon);
                return (
                  <motion.li key={t.label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08, type: "spring", stiffness: 300, damping: 20 }} className="flex items-center gap-3 rounded-2xl border border-border bg-canvas px-4 py-3 font-semibold text-navy">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy text-gold"><Icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.75} /></span>{t.label}
                  </motion.li>
                );
              })}
            </ul>
            <div className="mt-6 rounded-2xl border border-gold/40 bg-gold-light p-5">
              <p className="font-heading text-lg text-navy">{c.spaces.compulsory.title}</p>
              <p className="mt-1 text-sm text-steel">{c.spaces.compulsory.text}</p>
            </div>
            <p className="mt-5 text-steel">{c.spaces.home.before} <Link to="/home-insurance" className={link}>{c.spaces.home.text}</Link>.</p>
          </Reveal>
          <Reveal delay={0.1} className="h-full"><FloorPlan spaces={c.spaces} /></Reveal>
        </div>
      </section>

      {/* Κόστος και αξία */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] items-start gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal>
            <SectionLabel>{c.cost.label}</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">{c.cost.h2}</h2>
            <p className="mt-5 text-steel">{c.cost.p}</p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {c.cost.factors.map((f, i) => (
                <motion.li key={f} initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06, type: "spring", stiffness: 320, damping: 20 }} className="rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-gold hover:bg-gold-light">{f}</motion.li>
              ))}
            </ul>
            <p className="mt-5 text-steel">{c.cost.compare}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-3 font-heading text-xl text-navy">{c.cost.under.title}</p>
            <p className="mb-4 text-sm text-steel">{c.cost.under.rebuild}</p>
            <UnderInsurance under={c.cost.under} />
            <p className="mt-4 text-sm text-steel">{c.cost.under.equip}</p>
          </Reveal>
        </div>
      </section>

      {/* Πώς σας βοηθά η Omnisure */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-[1280px] items-stretch gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <SectionLabel>{c.help.label}</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl">{c.help.h2}</h2>
            <p className="mt-5 text-white/85">{c.help.p}</p>
            <p className="mt-4 text-white/75">{c.help.p2}</p>
            <p className="mt-4 text-white/75">{c.help.p3}</p>
            <Link to="/team" className={`mt-5 inline-block ${linkGold}`}>{c.help.team}</Link>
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
              <Link to="/claims-support" className={`mt-auto pt-6 ${linkGold}`}>{c.claims.link}</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Τι να προσέξετε */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.attention.label} h2={c.attention.h2} sub={c.attention.p} />
          <BpAttention attention={c.attention} />
          <Reveal className="mt-8">
            <p className="flex items-center gap-3 rounded-2xl border border-gold/50 bg-gold-light p-5 font-heading text-lg leading-snug text-navy">{c.attention.closing}</p>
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
