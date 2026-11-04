import { Link } from "react-router-dom";
import { ArrowRight, MessageCircleQuestion } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import FAQAccordion from "@/components/home/FAQAccordion";
import { FAQS } from "@/lib/brand";

export default function FAQSection() {
  return (
    <section className="bg-canvas py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionLabel>Συχνές Ερωτήσεις</SectionLabel>
                <h2 className="mt-5 text-3xl text-navy sm:text-4xl">Ερωτήσεις, με απαντήσεις.</h2>
                <p className="mt-4 text-steel">Ξεκάθαρες απαντήσεις στα πιο συχνά ερωτήματα σχετικά με τις ασφαλιστικές μας λύσεις.</p>
              </Reveal>

              <Reveal delay={0.1} className="mt-8">
                <div className="rounded-2xl border border-border bg-white p-6 shadow-soft">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold"><MessageCircleQuestion className="h-5 w-5" strokeWidth={1.75} /></div>
                  <h3 className="mt-4 text-lg font-semibold text-navy">Έχετε ακόμη ερωτήσεις;</h3>
                  <p className="mt-1 text-sm text-steel">Η ομάδα μας χαίρεται να βοηθήσει με ό,τι θέλετε να διευκρινίσετε.</p>
                  <Link to="/contact" className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-gold">Επικοινωνία <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.15} className="lg:col-span-8">
            <FAQAccordion items={FAQS} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
