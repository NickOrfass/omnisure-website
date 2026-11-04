import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import PartnerCard from "@/components/PartnerCard";
import { PARTNERS } from "@/lib/brand";

export default function Partners() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center"><SectionLabel>Το Δίκτυό μας</SectionLabel></div>
          <h2 className="mt-5 text-3xl text-navy sm:text-4xl">Συνεργαζόμαστε με τις μεγαλύτερες ασφαλιστικές</h2>
          <p className="mt-4 text-lg text-steel">Ως ανεξάρτητο γραφείο δεν δεσμευόμαστε από μία μόνο εταιρεία. Συγκρίνουμε προσφορές και καλύψεις από κορυφαίους ασφαλιστές, ώστε να σας προτείνουμε πάντα την επιλογή που ταιριάζει στις ανάγκες και τον προϋπολογισμό σας.</p>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="group relative mt-14 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />
        <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]" style={{ animationDuration: "40s" }}>
          {[...PARTNERS, ...PARTNERS].map((partner, i) => (
            <div key={i} aria-hidden={i >= PARTNERS.length || undefined}>
              <PartnerCard {...partner} className="h-24 w-48 bg-canvas" />
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
