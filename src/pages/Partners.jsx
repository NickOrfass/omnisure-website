import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import PartnerCard from "@/components/PartnerCard";
import { PARTNERS } from "@/lib/brand";

export default function Partners() {
  return (
    <>
      <PageHero label="Ασφαλιστικοί Συνεργάτες" title="Συνεργασία με αξιόπιστους ασφαλιστές." subtitle="Συνεργαζόμαστε με κορυφαίους ασφαλιστές για να σας δώσουμε πρόσβαση σε ευρύ φάσμα ποιοτικών επιλογών κάλυψης — και να σας βοηθήσουμε να τις συγκρίνετε ξεκάθαρα." />

      <section className="bg-canvas py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="max-w-2xl">
            <SectionLabel>Το Δίκτυό μας</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">Ένα δίκτυο που μπορείτε να εμπιστευτείτε.</h2>
            <p className="mt-4 text-steel">Η ανεξαρτησία μας μας επιτρέπει να συνεργαζόμαστε με πολλούς ασφαλιστές, ώστε να εστιάζουμε στο να βρούμε τη σωστή εφαρμογή για τις ανάγκες σας αντί για τα προϊόντα ενός μόνο παρόχου.</p>
          </Reveal>

          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {PARTNERS.map((partner, i) => (
              <Reveal key={partner.name} delay={Math.min(i, 8) * 0.04}>
                <PartnerCard {...partner} className="h-28 bg-white" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}