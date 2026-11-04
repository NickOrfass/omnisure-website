import Reveal from "@/components/Reveal";
import QuoteForm from "@/components/QuoteForm";
import SectionLabel from "@/components/SectionLabel";

export default function QuoteSection() {
  return (
    <section className="bg-navy-light py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
          <Reveal className="lg:sticky lg:top-28">
            <SectionLabel>Ζητήστε να σας καλέσουμε</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl lg:text-[2.75rem]">Ένας εξειδικευμένος σύμβουλος θα επικοινωνήσει μαζί σας άμεσα.</h2>
            <p className="mt-5 text-lg text-steel">Πείτε μας τι θα θέλατε να ασφαλίσετε και η ομάδα μας θα επικοινωνήσει με εξατομικευμένες επιλογές — χωρίς υποχρέωση, χωρίς πίεση.</p>
            <ul className="mt-8 space-y-3 text-navy">
              <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-gold" /> Εξατομικευμένες επιλογές από πολλούς ασφαλιστές</li>
              <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-gold" /> Ξεκάθαρες εξηγήσεις χωρίς ορολογία</li>
              <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-gold" /> Αφοσιωμένος σύμβουλος</li>
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-white p-6 shadow-soft-lg sm:p-8"><QuoteForm /></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}