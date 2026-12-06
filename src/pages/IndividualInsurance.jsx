import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Car, Home, HeartPulse, ShieldCheck, Plane, Activity, Sailboat, PawPrint, Baby, Coins, Globe, Handshake, Layers, MessagesSquare, Phone, RefreshCw } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { Image } from "@/components/ui/image";
import { CONTACT, PERSONAL_INSURANCE } from "@/lib/brand";
import { insurancePath } from "@/lib/insurance";
import { cn } from "@/lib/utils";

const ICONS = { Car, Home, HeartPulse, ShieldCheck, Plane, Activity, Sailboat, PawPrint, Baby, Coins, Globe };
const IMG = "/images/home/family-living-room.webp";

// Κάθε λύση ανήκει σε μία ομάδα, για το φίλτρο πάνω από τις κάρτες.
const CATEGORY = {
  "car-insurance": "Περιουσία",
  "home-insurance": "Περιουσία",
  "health-insurance": "Υγεία",
  "child-health-insurance": "Υγεία",
  "personal-accident-insurance": "Υγεία",
  "foreigners-insurance": "Υγεία",
  "life-insurance": "Μέλλον",
  "savings-plan": "Μέλλον",
  "travel-insurance": "Ελεύθερος χρόνος",
  "pet-insurance": "Ελεύθερος χρόνος",
  "boat-insurance": "Ελεύθερος χρόνος",
};
const FILTERS = ["Όλες", "Περιουσία", "Υγεία", "Μέλλον", "Ελεύθερος χρόνος"];

const WHY = [
  { icon: MessagesSquare, title: "Ξεκάθαρη συμβουλευτική", text: "Εξηγούμε κάθε όρο χωρίς ορολογία." },
  { icon: Layers, title: "Πολλές εταιρείες", text: "Συγκρίνουμε προτάσεις από διαφορετικούς ασφαλιστές." },
  { icon: Handshake, title: "Κάλυψη στα μέτρα σας", text: "Ξεκινάμε από τις δικές σας ανάγκες." },
  { icon: RefreshCw, title: "Συνεχής αναθεώρηση", text: "Δίπλα σας όταν αλλάζουν οι ανάγκες σας." },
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

export default function IndividualInsurance() {
  const [filter, setFilter] = useState("Όλες");
  const items = PERSONAL_INSURANCE.filter((p) => filter === "Όλες" || CATEGORY[p.slug] === filter);
  const count = (f) => (f === "Όλες" ? PERSONAL_INSURANCE.length : PERSONAL_INSURANCE.filter((p) => CATEGORY[p.slug] === f).length);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy to-[#14305f] pt-14 pb-14 text-white lg:pt-36 lg:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-10 h-72 w-72 rounded-full border border-gold/15" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-44 top-10 h-96 w-96 rounded-full border border-gold/10" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionLabel>Ασφάλιση Ιδιωτών</SectionLabel>
            <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">Προστατεύστε την <span className="italic text-gold">καθημερινότητά</span> σας.</h1>
            <p className="mt-5 max-w-xl text-lg text-white/75">Ευέλικτες ασφαλιστικές λύσεις σχεδιασμένες να προστατεύσουν εσάς, την οικογένειά σας, την περιουσία και το μέλλον σας, με προσωπική καθοδήγηση σε κάθε βήμα.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark">Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
              <a href="#lyseis" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">Δείτε τις λύσεις</a>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
              {[
                { n: PERSONAL_INSURANCE.length, t: "λύσεις για ιδιώτες" },
                { n: "Πολλές", t: "ασφαλιστικές εταιρείες" },
              ].map((s) => (
                <li key={s.t}><span className="block font-heading text-3xl text-gold">{s.n}</span><span className="text-sm text-white/65">{s.t}</span></li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-white/15 shadow-soft-lg">
              <Image src={IMG} alt="Ασφαλιστικό πρακτορείο Ελευσίνα Omnisure – χαρούμενη οικογένεια στο σπίτι της, ασφάλειες ιδιωτών" className="aspect-[4/3] w-full" fittingType="fill" />
            </div>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-navy shadow-soft-lg sm:left-8">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-navy"><ShieldCheck className="h-5 w-5" strokeWidth={1.9} /></span>
              <span className="leading-tight"><span className="block font-heading text-base">Προσωπική καθοδήγηση</span><span className="text-xs text-steel">σε κάθε βήμα</span></span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Λύσεις με φίλτρο */}
      <section id="lyseis" className="scroll-mt-24 bg-canvas py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="max-w-2xl">
            <SectionLabel>Οι Λύσεις μας</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">Ασφαλιστικές λύσεις ιδιωτών</h2>
            <p className="mt-4 text-steel">Διαλέξτε μια κατηγορία ή δείτε όλες τις λύσεις μαζί.</p>
          </Reveal>

          <div role="group" aria-label="Κατηγορίες" className="mt-8 flex flex-wrap gap-2.5">
            {FILTERS.map((f) => {
              const on = filter === f;
              return (
                <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={on} className={cn("flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors", on ? "border-navy bg-navy text-white" : "border-border bg-white text-navy hover:border-gold/60")}>
                  {f}
                  <span className={cn("rounded-full px-2 py-0.5 text-xs", on ? "bg-gold text-navy" : "bg-canvas text-steel")}>{count(f)}</span>
                </button>
              );
            })}
          </div>

          <motion.div layout className="mt-8 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {items.map((item, i) => (
                <motion.div key={item.slug} layout initial={{ opacity: 0, y: 18, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.35, delay: Math.min(i, 5) * 0.04 }} className="h-full">
                  <ProductCard item={item} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Γιατί Omnisure */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-[90px]" />
        <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="max-w-2xl">
            <SectionLabel>Ατομική Προστασία</SectionLabel>
            <h2 className="mt-5 text-3xl sm:text-4xl">Κάλυψη που ταιριάζει στη ζωή σας.</h2>
            <p className="mt-4 text-white/75">Από το πρώτο σας αυτοκίνητο έως το σπίτι της οικογένειας, την υγεία και τους ανθρώπους που αγαπάτε, σας βοηθάμε να χτίσετε προστασία που εξελίσσεται μαζί σας.</p>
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
          <h2 className="text-3xl text-navy sm:text-4xl">Δεν ξέρετε από πού να ξεκινήσετε;</h2>
          <p className="mt-4 text-steel">Πείτε μας τι χρειάζεστε και θα σας προτείνουμε προσωπικά τις κατάλληλες καλύψεις.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark">Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href={CONTACT.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/25 px-7 py-3.5 font-semibold text-navy transition-colors hover:border-gold hover:bg-gold-light"><Phone className="h-4 w-4" />{CONTACT.phone}</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
