import { UserRound, Layers, LifeBuoy, Handshake } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import TiltCard from "@/components/TiltCard";

const ICONS = { UserRound, Layers, LifeBuoy, Handshake };
const BENEFITS = [
  { icon: "UserRound", title: "Εξατομικευμένη Καθοδήγηση", desc: "Ασφαλιστικές λύσεις βασισμένες στις πραγματικές ανάγκες κάθε πελάτη." },
  { icon: "Layers", title: "Πολλαπλές Επιλογές", desc: "Πρόσβαση σε ευρύ φάσμα ασφαλιστικών προϊόντων και εταιρειών." },
  { icon: "LifeBuoy", title: "Υποστήριξη Αποζημιώσεων", desc: "Βοήθεια τη στιγμή που χρειάζεστε την ασφάλειά σας περισσότερο." },
  { icon: "Handshake", title: "Μακροπρόθεσμη Σχέση", desc: "Συνεχής υποστήριξη καθώς εξελίσσονται οι ανάγκες σας." },
];

export default function WhyOmnisure() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <SectionLabel>Γιατί Omnisure</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl lg:text-[2.75rem]">Η ασφάλιση πρέπει να είναι απλή.</h2>
            <p className="mt-5 text-lg text-steel">Στην Omnisure σας βοηθάμε να κατανοήσετε τις επιλογές σας, να συγκρίνετε καλύψεις και να επιλέξετε ασφάλιση που ταιριάζει πραγματικά στις ανάγκες σας — χωρίς ορολογία και πίεση.</p>
            <div className="mt-8 h-px w-24 bg-gold" />
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {BENEFITS.map((b, i) => {
              const Icon = ICONS[b.icon];
              return (
                <Reveal key={b.title} delay={i * 0.08} className="h-full">
                  <TiltCard className="h-full rounded-2xl border border-border bg-canvas p-7 transition-shadow duration-300 hover:shadow-soft">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-5 w-5" strokeWidth={1.75} /></div>
                    <h3 className="mt-5 text-lg font-semibold text-navy">{b.title}</h3>
                    <p className="mt-2 text-steel">{b.desc}</p>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}