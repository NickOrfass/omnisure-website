import { Phone, Mail } from "lucide-react";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import FAQAccordion from "@/components/home/FAQAccordion";
import { ClaimsHero } from "@/components/claims/ClaimsHero";
import { AssessBlock, ContactPanel, DocTabs, FirstSteps, Head, ProcessBlock, SupportBlock } from "@/components/claims/ClaimsParts";
import { RelatedLinks } from "@/components/employer-liability/EmployerParts";
import { CLAIMS as c } from "@/lib/insurance/claims";
import { buildJsonLd } from "@/lib/insurance/builder";
import { CONTACT } from "@/lib/brand";

const JSON_LD = buildJsonLd(c);

// Δική της διάταξη: «φάκελος αποζημίωσης» στο hero, γρήγορη επικοινωνία, υποστήριξη, πρώτα βήματα, δικαιολογητικά ανά είδος ζημιάς,
// σχηματικό διάγραμμα απαλλαγής, τρία βήματα διαδικασίας, FAQ και πάνελ επικοινωνίας.
export default function ClaimsSupport() {
  return (
    <>
      <JsonLd id={`ld-${c.slug}`} data={JSON_LD} />

      <ClaimsHero hero={c.hero} />

      {/* Γρήγορη επικοινωνία */}
      <section className="bg-navy py-8 text-white">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-5 px-5 sm:flex-row lg:px-8">
          <div className="text-center sm:text-left">
            <p className="font-heading text-xl sm:text-2xl">{c.quick.h}</p>
            <p className="mt-1 text-sm text-white/75">{c.quick.p}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={CONTACT.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-navy transition-colors hover:bg-gold-dark"><Phone className="h-4 w-4" />{CONTACT.phone}</a>
            <a href={CONTACT.emailHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"><Mail className="h-4 w-4" />{CONTACT.email}</a>
          </div>
        </div>
      </section>

      {/* Η υποστήριξή μας */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.support.label} h2={c.support.h2} sub={c.support.p} />
          <SupportBlock support={c.support} />
        </div>
      </section>

      {/* Τι να κάνετε όταν συμβεί ζημιά */}
      <section id="steps" className="scroll-mt-24 bg-canvas py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.first.label} h2={c.first.h2} />
          <FirstSteps first={c.first} />
        </div>
      </section>

      {/* Δικαιολογητικά */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1100px] px-5 lg:px-8">
          <Head label={c.docs.label} h2={c.docs.h2} sub={c.docs.p} />
          <Reveal><DocTabs docs={c.docs} /></Reveal>
        </div>
      </section>

      {/* Τι επηρεάζει την εξέταση και το ποσό */}
      <section className="bg-canvas py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head label={c.assess.label} h2={c.assess.h2} sub={c.assess.p} />
          <AssessBlock assess={c.assess} />
        </div>
      </section>

      {/* Πώς προχωρά η διαδικασία */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Head center label={c.process.label} h2={c.process.h2} />
          <ProcessBlock process={c.process} />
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

      {/* Επικοινωνία */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-8">
          <ContactPanel contact={c.contact} />
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-steel/80">{c.contact.note}</p>
        </div>
      </section>
    </>
  );
}
