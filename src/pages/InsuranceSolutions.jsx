import { Link } from "react-router-dom";
import { ArrowRight, Car, Home, HeartPulse, ShieldCheck, Plane, Activity, Sailboat, Building2, Briefcase, Scale, Users, ShieldAlert, Truck } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { PERSONAL_INSURANCE, BUSINESS_INSURANCE } from "@/lib/brand";
import { insurancePath } from "@/lib/insurance";

const ICONS = { Car, Home, HeartPulse, ShieldCheck, Plane, Activity, Sailboat, Building2, Briefcase, Scale, Users, ShieldAlert, Truck };

export default function InsuranceSolutions() {
  return (
    <>
      <PageHero label="Ασφαλιστικές Λύσεις" title="Ολοκληρωμένη κάλυψη, προσωπικά επιλεγμένη." subtitle="Εξερευνήστε το πλήρες φάσμα ατομικών και επιχειρηματικών μας λύσεων — και αφήστε μας να σας βοηθήσουμε να βρείτε τον συνδυασμό που σας ταιριάζει." />

      <section className="bg-canvas py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal>
            <SectionLabel>Ασφάλιση Ιδιωτών</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">Προστατεύστε την καθημερινότητά σας</h2>
            <p className="mt-4 max-w-2xl text-steel">Ευέλικτες ασφαλιστικές λύσεις σχεδιασμένες να προστατεύσουν εσάς, την οικογένειά σας, την περιουσία και το μέλλον σας.</p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PERSONAL_INSURANCE.map((item, i) => {
              const Icon = ICONS[item.icon];
              return (
                <Reveal key={item.slug} delay={i * 0.05}>
                  <div className="group flex h-full flex-col rounded-2xl border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-soft-lg">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-light text-navy transition-colors group-hover:bg-gold"><Icon className="h-6 w-6" strokeWidth={1.75} /></div>
                    <h3 className="mt-5 text-xl text-navy">{item.title}</h3>
                    <p className="mt-2 flex-1 text-steel">{item.desc}</p>
                    <Link to={insurancePath(item.slug, "/contact")} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors group-hover:text-gold">{insurancePath(item.slug) ? "Μάθετε περισσότερα" : "Ζητήστε Προσφορά"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal>
            <SectionLabel>Ασφάλιση Επιχειρήσεων</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl">Προστατεύστε την επιχείρηση που χτίσατε</h2>
            <p className="mt-4 max-w-2xl text-white/75">Ολοκληρωμένες επιχειρηματικές λύσεις σχεδιασμένες γύρω από τη δραστηριότητά σας, τους ανθρώπους, την περιουσία και τους επαγγελματικούς κινδύνους.</p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BUSINESS_INSURANCE.map((item, i) => {
              const Icon = ICONS[item.icon];
              return (
                <Reveal key={item.slug} delay={i * 0.05}>
                  <div className="group flex h-full flex-col rounded-2xl border border-white/15 bg-white/5 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:bg-white/10">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-gold"><Icon className="h-6 w-6" strokeWidth={1.75} /></div>
                    <h3 className="mt-5 text-xl text-white">{item.title}</h3>
                    <p className="mt-2 flex-1 text-white/70">{item.desc}</p>
                    <Link to="/contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-colors hover:text-white">Ζητήστε Προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}