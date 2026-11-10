import { Link } from "react-router-dom";
import { ArrowRight, Building2, Briefcase, Scale, Users, ShieldAlert, HeartPulse, Truck, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { Image } from "@/components/ui/image";
import { BUSINESS_INSURANCE } from "@/lib/brand";

const ICONS = { Building2, Briefcase, Scale, Users, ShieldAlert, HeartPulse, Truck };
const IMG = "/images/home/asfalistiko-praktoreio-elefsina-epicheirisis.webp";
const FEATURES = ["Προσαρμοσμένα πακέτα για τη δραστηριότητά σας", "Σύγκριση πολλών ασφαλιστών", "Προστασία ανθρώπων και περιουσιακών στοιχείων", "Αφοσιωμένη υποστήριξη αποζημιώσεων"];

export default function BusinessInsurance() {
  return (
    <>
      <PageHero label="Ασφάλιση Επιχειρήσεων" title="Προστατεύστε την επιχείρηση που χτίσατε." subtitle="Ολοκληρωμένες επιχειρηματικές λύσεις σχεδιασμένες γύρω από τη δραστηριότητά σας, τους ανθρώπους, την περιουσία και τους επαγγελματικούς κινδύνους." />

      <section className="bg-canvas py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal><div className="overflow-hidden rounded-[24px] shadow-soft-lg"><Image src={IMG} alt="Ασφαλιστικό πρακτορείο Ελευσίνα Omnisure – ασφάλειες επιχειρήσεων, σύγχρονο εταιρικό κτίριο" className="aspect-[4/3] w-full" fittingType="fill" /></div></Reveal>
          <Reveal delay={0.1}>
            <SectionLabel>Επιχειρηματική Προστασία</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">Κάλυψη χτισμένη γύρω από την επιχείρησή σας.</h2>
            <p className="mt-5 text-steel">Κάθε επιχείρηση είναι διαφορετική. Επενδύουμε χρόνο να κατανοήσουμε τη λειτουργία, τους ανθρώπους και τους κινδύνους σας, και χτίζουμε ένα προσαρμοσμένο ασφαλιστικό πρόγραμμα από αξιόπιστους ασφαλιστές — ώστε η προστασία σας να ταιριάζει στον τρόπο που πραγματικά δουλεύετε.</p>
            <ul className="mt-8 space-y-3">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-3 text-navy"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-light text-navy"><Check className="h-4 w-4" /></span>{f}</li>
              ))}
            </ul>
            <Link to="/contact" className="group mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark">Ζητήστε Προσφορά <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" /></Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="max-w-2xl"><SectionLabel>Τα Προϊόντα μας</SectionLabel><h2 className="mt-5 text-3xl text-navy sm:text-4xl">Επιχειρηματικές ασφαλιστικές λύσεις</h2></Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BUSINESS_INSURANCE.map((item, i) => {
              const Icon = ICONS[item.icon];
              return (
                <Reveal key={item.slug} delay={i * 0.05}>
                  <div className="group flex h-full flex-col rounded-2xl border border-border bg-canvas p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-soft-lg">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-6 w-6" strokeWidth={1.75} /></div>
                    <h3 className="mt-5 text-xl text-navy">{item.title}</h3>
                    <p className="mt-2 flex-1 text-steel">{item.desc}</p>
                    <Link to="/contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors group-hover:text-gold">Μάθετε περισσότερα <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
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