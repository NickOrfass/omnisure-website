import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Briefcase, Scale, Users, ShieldAlert, HeartPulse, Truck, ShieldCheck, Layers, LifeBuoy, SlidersHorizontal, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { Image } from "@/components/ui/image";
import { BUSINESS_INSURANCE, CONTACT } from "@/lib/brand";
import { insurancePath } from "@/lib/insurance";

const ICONS = { Building2, Briefcase, Scale, Users, ShieldAlert, HeartPulse, Truck };
const IMG = "/images/home/asfalistiko-praktoreio-elefsina-epicheirisis.webp";

const WHY = [
  { icon: SlidersHorizontal, title: "Προσαρμοσμένα πακέτα", text: "Για τη δραστηριότητά σας." },
  { icon: Layers, title: "Πολλοί ασφαλιστές", text: "Συγκρίνουμε προτάσεις από διαφορετικές εταιρείες." },
  { icon: ShieldCheck, title: "Άνθρωποι και περιουσία", text: "Προστασία για ό,τι κρατά την επιχείρηση όρθια." },
  { icon: LifeBuoy, title: "Υποστήριξη αποζημιώσεων", text: "Αφοσιωμένη καθοδήγηση όταν τη χρειάζεστε." },
];

function ProductCard({ item }) {
  const Icon = ICONS[item.icon] ?? ShieldCheck;
  const known = Boolean(insurancePath(item.slug));
  return (
    <Link to={insurancePath(item.slug, "/contact")} className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-soft-lg">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-[0.2] bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100" />
      <Icon aria-hidden="true" className="pointer-events-none absolute -bottom-6 -right-6 h-36 w-36 text-navy/[0.05] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" strokeWidth={1.2} />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-light text-navy transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-gold"><Icon className="h-7 w-7" strokeWidth={1.75} /></span>
      <h3 className="relative mt-6 text-xl text-navy">{item.title}</h3>
      <p className="relative mt-2 flex-1 text-[0.95rem] text-steel">{item.desc}</p>
      <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy">{known ? "Μάθετε περισσότερα" : "Ζητήστε προσφορά"} <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" /></span>
    </Link>
  );
}

export default function BusinessInsurance() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy to-[#14305f] pt-14 pb-14 text-white lg:pt-36 lg:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-10 h-72 w-72 rounded-full border border-gold/15" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-44 top-10 h-96 w-96 rounded-full border border-gold/10" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionLabel>Ασφάλιση Επιχειρήσεων</SectionLabel>
            <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">Προστατεύστε την <span className="italic text-gold">επιχείρηση</span> που χτίσατε.</h1>
            <p className="mt-5 max-w-xl text-lg text-white/75">Ολοκληρωμένες επιχειρηματικές λύσεις σχεδιασμένες γύρω από τη δραστηριότητά σας, τους ανθρώπους, την περιουσία και τους επαγγελματικούς κινδύνους.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark">Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
              <a href="#lyseis" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">Δείτε τις λύσεις</a>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
              {[
                { n: BUSINESS_INSURANCE.length, t: "λύσεις για επιχειρήσεις" },
                { n: "Πολλές", t: "ασφαλιστικές εταιρείες" },
              ].map((s) => (
                <li key={s.t}><span className="block font-heading text-3xl text-gold">{s.n}</span><span className="text-sm text-white/65">{s.t}</span></li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-white/15 shadow-soft-lg">
              <Image src={IMG} alt="Ασφαλιστικό πρακτορείο Ελευσίνα Omnisure – ασφάλειες επιχειρήσεων, σύγχρονο εταιρικό κτίριο" className="aspect-[4/3] w-full" fittingType="fill" />
            </div>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-navy shadow-soft-lg sm:left-8">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-navy"><Building2 className="h-5 w-5" strokeWidth={1.9} /></span>
              <span className="leading-tight"><span className="block font-heading text-base">Λύσεις στα μέτρα σας</span><span className="text-xs text-steel">για κάθε δραστηριότητα</span></span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Λύσεις */}
      <section id="lyseis" className="scroll-mt-24 bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="max-w-2xl">
            <SectionLabel>Οι Λύσεις μας</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">Επιχειρηματικές ασφαλιστικές λύσεις</h2>
          </Reveal>
          <div className="mt-10 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BUSINESS_INSURANCE.map((item, i) => (
              <Reveal key={item.slug} delay={Math.min(i, 5) * 0.05} className="h-full">
                <ProductCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Επιχειρηματική προστασία */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="max-w-2xl">
            <SectionLabel>Επιχειρηματική Προστασία</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl">Κάλυψη χτισμένη γύρω από την επιχείρησή σας.</h2>
            <p className="mt-4 text-white/75">Κάθε επιχείρηση είναι διαφορετική. Επενδύουμε χρόνο να κατανοήσουμε τη λειτουργία, τους ανθρώπους και τους κινδύνους σας, και χτίζουμε ένα προσαρμοσμένο ασφαλιστικό πρόγραμμα από αξιόπιστους ασφαλιστές, ώστε η προστασία σας να ταιριάζει στον τρόπο που πραγματικά δουλεύετε.</p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-3xl border border-white/15 bg-white/5 p-6 transition-colors hover:border-gold/60 hover:bg-white/10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-navy"><w.icon className="h-6 w-6" strokeWidth={1.8} /></span>
                  <h3 className="mt-5 text-lg text-white">{w.title}</h3>
                  <p className="mt-2 text-sm text-white/70">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Κάλεσμα */}
      <section className="bg-white py-16 lg:py-20">
        <Reveal className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <h2 className="text-3xl text-navy sm:text-4xl">Δεν ξέρετε ποια κάλυψη χρειάζεται η επιχείρησή σας;</h2>
          <p className="mt-4 text-steel">Πείτε μας τι κάνετε και θα σας προτείνουμε προσωπικά τις κατάλληλες καλύψεις.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark">Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href={CONTACT.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/25 px-7 py-3.5 font-semibold text-navy transition-colors hover:border-gold hover:bg-gold-light"><Phone className="h-4 w-4" />{CONTACT.phone}</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
