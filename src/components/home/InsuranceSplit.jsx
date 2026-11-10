import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";

const PERSONAL_IMG = "/images/home/family-living-room.webp";
const BUSINESS_IMG = "/images/home/asfalistiko-praktoreio-elefsina-epicheirisis.webp";

export default function InsuranceSplit() {
  return (
    <section className="bg-canvas py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          <Reveal>
            <div className="group relative overflow-hidden rounded-[24px] bg-white shadow-soft">
              <div className="relative h-64 overflow-hidden sm:h-72">
                <Image src={PERSONAL_IMG} alt="Ασφαλιστικό πρακτορείο Ελευσίνα Omnisure – χαρούμενη οικογένεια στο σπίτι της, ασφάλειες ιδιωτών" className="h-full w-full" fittingType="fill" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
              </div>
              <div className="p-8">
                <SectionLabel>Ασφάλιση Ιδιωτών</SectionLabel>
                <h3 className="mt-4 text-2xl text-navy lg:text-3xl">Προστατεύστε την καθημερινότητά σας</h3>
                <p className="mt-3 text-steel">Ευέλικτες ασφαλιστικές λύσεις σχεδιασμένες να προστατεύσουν εσάς, την οικογένειά σας, την περιουσία και το μέλλον σας.</p>
                <Link to="/individual-insurance" className="group/btn mt-6 inline-flex items-center gap-2 font-semibold text-navy transition-colors hover:text-gold">Δείτε Ασφάλιση Ιδιωτών<ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" /></Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="group relative overflow-hidden rounded-[24px] bg-navy text-white shadow-soft">
              <div className="relative h-64 overflow-hidden sm:h-72">
                <Image src={BUSINESS_IMG} alt="Ασφαλιστικό πρακτορείο Ελευσίνα Omnisure – ασφάλειες επιχειρήσεων, σύγχρονο εταιρικό κτίριο" className="h-full w-full" fittingType="fill" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
              </div>
              <div className="p-8">
                <SectionLabel>Ασφάλιση Επιχειρήσεων</SectionLabel>
                <h3 className="mt-4 text-2xl lg:text-3xl">Προστατεύστε την επιχείρηση σας </h3>
                <p className="mt-3 text-white/75">Ολοκληρωμένες επιχειρηματικές λύσεις σχεδιασμένες γύρω από τη δραστηριότητά σας  και τους επαγγελματικούς κινδύνους.</p>
                <Link to="/business-insurance" className="group/btn mt-6 inline-flex items-center gap-2 font-semibold text-gold transition-colors hover:text-white">Δείτε Ασφάλιση Επιχειρήσεων<ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" /></Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>);

}