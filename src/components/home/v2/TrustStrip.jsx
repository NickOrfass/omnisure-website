import Reveal from "@/components/Reveal";
import PartnerCard from "@/components/PartnerCard";
import SectionLabel from "@/components/SectionLabel";
import { Counter } from "@/components/home/StatsSection";
import { PARTNERS, STATS } from "@/lib/brand";

export default function TrustStrip() {
  return (
    <section className="bg-canvas py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal className="rounded-[28px] border border-border bg-white px-6 py-10 shadow-soft lg:px-12">
          <div className="grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:divide-x lg:divide-border">
            {STATS.map((s) => (
              <div key={s.label} className="text-center lg:px-6">
                <p className="font-heading text-4xl text-navy sm:text-5xl"><Counter value={s.value} suffix={s.suffix} /></p>
                <p className="mt-2 text-sm text-steel">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 text-center lg:mt-16">
          <div className="flex justify-center"><SectionLabel>Το Δίκτυό μας</SectionLabel></div>
          <p className="mx-auto mt-4 max-w-xl text-lg text-steel">Συνεργαζόμαστε με τις μεγαλύτερες ασφαλιστικές, για να βρίσκουμε πάντα την κάλυψη που σας ταιριάζει.</p>
        </Reveal>
      </div>

      <Reveal delay={0.15} className="group relative mt-10 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-canvas to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-canvas to-transparent sm:w-32" />
        <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]" style={{ animationDuration: "45s" }}>
          {[...PARTNERS, ...PARTNERS].map((partner, i) => (
            <div key={i} aria-hidden={i >= PARTNERS.length || undefined}>
              <PartnerCard {...partner} className="h-20 w-40 bg-white" />
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
