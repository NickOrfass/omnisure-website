import { Link } from "react-router-dom";
import { ArrowRight, Car, Home, HeartPulse, ShieldCheck, Plane, Activity, Sailboat, PawPrint, Baby, Coins, Globe, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { Image } from "@/components/ui/image";
import { PERSONAL_INSURANCE } from "@/lib/brand";
import { insurancePath } from "@/lib/insurance";

const ICONS = { Car, Home, HeartPulse, ShieldCheck, Plane, Activity, Sailboat, PawPrint, Baby, Coins, Globe };
const IMG = "/images/home/family-living-room.webp";
const FEATURES = ["Κάλυψη προσαρμοσμένη στις ανάγκες σας", "Επιλογές από πολλούς ασφαλιστές", "Ξεκάθαρη συμβουλευτική χωρίς ορολογία", "Συνεχής αναθεώρηση και υποστήριξη"];

export default function IndividualInsurance() {
  return (
    <>
      <PageHero label="Ασφάλιση Ιδιωτών" title="Προστατεύστε την καθημερινότητά σας." subtitle="Ευέλικτες ασφαλιστικές λύσεις σχεδιασμένες να προστατεύσουν εσάς, την οικογένειά σας, την περιουσία και το μέλλον σας — με προσωπική καθοδήγηση σε κάθε βήμα." />

      <section className="bg-canvas py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal><div className="overflow-hidden rounded-[24px] shadow-soft-lg"><Image src={IMG} alt="Ασφαλιστικό πρακτορείο Ελευσίνα Omnisure – χαρούμενη οικογένεια στο σπίτι της, ασφάλειες ιδιωτών" className="aspect-[4/3] w-full" fittingType="fill" /></div></Reveal>
          <Reveal delay={0.1}>
            <SectionLabel>Ατομική Προστασία</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">Κάλυψη που ταιριάζει στη ζωή σας.</h2>
            <p className="mt-5 text-steel">Από το πρώτο σας αυτοκίνητο έως το σπίτι της οικογένειας, την υγεία και τους ανθρώπους που αγαπάτε, σας βοηθάμε να χτίσετε προστασία που εξελίσσεται μαζί σας. Συγκρίνουμε επιλογές από πολλούς ασφαλιστές και τις εξηγούμε ξεκάθαρα, ώστε να επιλέξετε με σιγουριά.</p>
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
          <Reveal className="max-w-2xl"><SectionLabel>Τα Προϊόντα μας</SectionLabel><h2 className="mt-5 text-3xl text-navy sm:text-4xl">Ασφαλιστικές λύσεις ιδιωτών</h2></Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PERSONAL_INSURANCE.map((item, i) => {
              const Icon = ICONS[item.icon];
              return (
                <Reveal key={item.slug} delay={i * 0.05}>
                  <div className="group flex h-full flex-col rounded-2xl border border-border bg-canvas p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-soft-lg">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-6 w-6" strokeWidth={1.75} /></div>
                    <h3 className="mt-5 text-xl text-navy">{item.title}</h3>
                    <p className="mt-2 flex-1 text-steel">{item.desc}</p>
                    <Link to={insurancePath(item.slug, "/contact")} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors group-hover:text-gold">Μάθετε περισσότερα <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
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