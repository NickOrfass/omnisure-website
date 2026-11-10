import { Link } from "react-router-dom";
import { UserRound, Layers, LifeBuoy, Handshake, Phone, ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { BENEFITS, CONTACT } from "@/lib/brand";
import { PHOTOS } from "./audience";

const ICONS = { UserRound, Layers, LifeBuoy, Handshake };

function BenefitTile({ b, className = "" }) {
  const Icon = ICONS[b.icon];
  return (
    <div className={`flex h-full flex-col justify-between rounded-3xl border border-border bg-white p-6 transition-shadow hover:shadow-soft ${className}`}>
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-light text-navy"><Icon className="h-5 w-5" strokeWidth={1.75} /></div>
      <div>
        <h3 className="mt-6 text-lg font-semibold text-navy">{b.title}</h3>
        <p className="mt-1 text-sm text-steel">{b.desc}</p>
      </div>
    </div>
  );
}

export default function BentoWhy() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:auto-rows-[200px] lg:grid-cols-4">
          <Reveal className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-navy p-8 text-white sm:col-span-2 lg:row-span-2 lg:p-10">
            <div>
              <SectionLabel>Γιατί Omnisure</SectionLabel>
              <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">Η ασφάλιση πρέπει να είναι <span className="italic text-gold">απλή.</span></h2>
            </div>
            <p className="mt-8 max-w-md text-white/75">Σας βοηθάμε να κατανοήσετε τις επιλογές σας, να συγκρίνετε καλύψεις και να επιλέξετε ασφάλιση που ταιριάζει πραγματικά στις ανάγκες σας, χωρίς ορολογία και πίεση.</p>
          </Reveal>

          <Reveal delay={0.05}><BenefitTile b={BENEFITS[0]} /></Reveal>

          <Reveal delay={0.1} className="relative min-h-[240px] overflow-hidden rounded-3xl lg:row-span-2">
            <Image src={PHOTOS[0]} alt="Ασφάλεια σπιτιού Ελευσίνα – σύγχρονη κατοικία το βράδυ, Omnisure ασφαλιστικό πρακτορείο" className="absolute inset-0 h-full w-full" fittingType="fill" />
          </Reveal>

          <Reveal delay={0.15}><BenefitTile b={BENEFITS[1]} /></Reveal>
          <Reveal delay={0.2}><BenefitTile b={BENEFITS[2]} /></Reveal>
          <Reveal delay={0.25}><BenefitTile b={BENEFITS[3]} /></Reveal>

          <Reveal delay={0.3} className="sm:col-span-2">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-gold p-7 text-navy">
              <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-gold"><Phone className="h-5 w-5" /></span><span className="text-sm font-semibold">{CONTACT.hours}</span></div>
              <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-heading text-2xl sm:text-3xl">Μιλήστε με σύμβουλο</p>
                  <a href={CONTACT.phoneHref} className="mt-1 inline-block font-semibold underline-offset-4 hover:underline">{CONTACT.phone}</a>
                </div>
                <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-dark">Επικοινωνία <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
