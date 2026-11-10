import { Link } from "react-router-dom";
import { ArrowRight, Car, Home, HeartPulse, FileText } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import TiltCard from "@/components/TiltCard";

const CLAIMS_IMG = "/images/home/calm-lake.webp";

const ICONS = { Car, Home, HeartPulse, FileText };
const CLAIM_TYPES = [
  { icon: "Car", title: "Τροχαίο Ατύχημα", desc: "Καθοδήγηση για το τι να κάνετε και να καταγράψετε μετά από ένα οδικό συμβάν." },
  { icon: "Home", title: "Ζημιά Περιουσίας", desc: "Υποστήριξη για ζημιά στο σπίτι, στα αντικείμενα ή στους χώρους σας." },
  { icon: "HeartPulse", title: "Αποζημίωση Υγείας", desc: "Βοήθεια στην πλοήγηση ιατρικών και νοσοκομειακών αποζημιώσεων." },
  { icon: "FileText", title: "Άλλη Αποζημίωση", desc: "Υποστήριξη για κάθε άλλο ασφαλιστήριο που держετε μέσω Omnisure." },
];

export default function ClaimsSupport() {
  return (
    <section className="bg-canvas py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative overflow-hidden rounded-[24px] shadow-soft-lg">
              <Image src={CLAIMS_IMG} alt="Αποζημιώσεις ασφαλιστικό πρακτορείο Ελευσίνα – Omnisure δίπλα σας μετά από ζημιά, ήρεμο τοπίο με λίμνη" className="aspect-[16/10] w-full" fittingType="fill" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/30 to-transparent" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionLabel>Υποστήριξη Αποζημιώσεων</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl lg:text-[2.75rem]">Υποστήριξη τη στιγμή που τη χρειάζεστε περισσότερο.</h2>
            <p className="mt-5 text-lg text-steel">Όταν επέλθει ένα απρόσμενο γεγονός, η ομάδα μας μπορεί να σας καθοδηγήσει στη διαδικασία αποζημίωσης και να σας βοηθήσει να κατανοήσετε τα επόμενα βήματα — ώστε να μην την αντιμετωπίσετε ποτέ μόνοι.</p>
            <Link to="/claims-support" className="group mt-7 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-dark">Υποστήριξη Αποζημιώσεων <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {CLAIM_TYPES.map((c) => {
                const Icon = ICONS[c.icon];
                return (
                  <TiltCard key={c.title} className="rounded-xl border border-border bg-white p-4 transition-colors hover:border-gold/50">
                    <Icon className="h-6 w-6 text-gold" strokeWidth={1.75} />
                    <h3 className="mt-3 font-semibold text-navy">{c.title}</h3>
                    <p className="mt-1 text-sm text-steel">{c.desc}</p>
                  </TiltCard>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}