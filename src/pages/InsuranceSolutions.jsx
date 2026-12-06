import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Car, Home, HeartPulse, ShieldCheck, Plane, Activity, Sailboat, PawPrint, Baby, Coins, Globe, Building2, Briefcase, Scale, Users, ShieldAlert, Truck, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { PERSONAL_INSURANCE, BUSINESS_INSURANCE, CONTACT } from "@/lib/brand";
import { insurancePath } from "@/lib/insurance";
import { cn } from "@/lib/utils";

const ICONS = { Car, Home, HeartPulse, ShieldCheck, Plane, Activity, Sailboat, PawPrint, Baby, Coins, Globe, Building2, Briefcase, Scale, Users, ShieldAlert, Truck };

// Μεγάλη κάρτα για τις βασικές λύσεις. Ολόκληρη η κάρτα είναι σύνδεσμος. Στο hover η χρυσή λωρίδα γεμίζει και το εικονίδιο γέρνει.
function FeaturedCard({ item, to, cta, dark, i }) {
  const Icon = ICONS[item.icon];
  return (
    <Reveal delay={i * 0.07} className="h-full">
      <Link
        to={to}
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1.5",
          dark ? "border-white/15 bg-white/5 hover:border-gold/60 hover:bg-white/10" : "border-border bg-white shadow-soft hover:border-gold/50 hover:shadow-soft-lg"
        )}
      >
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-[0.2] bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100" />
        <Icon aria-hidden="true" className={cn("pointer-events-none absolute -bottom-6 -right-6 h-36 w-36 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110", dark ? "text-white/[0.05]" : "text-navy/[0.05]")} strokeWidth={1.2} />
        <span className={cn("relative flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110", dark ? "bg-gold/15 text-gold group-hover:bg-gold group-hover:text-navy" : "bg-gold-light text-navy group-hover:bg-gold")}><Icon className="h-7 w-7" strokeWidth={1.75} /></span>
        <h3 className={cn("relative mt-6 text-xl", dark ? "text-white" : "text-navy")}>{item.title}</h3>
        <p className={cn("relative mt-2 flex-1 text-[0.95rem]", dark ? "text-white/70" : "text-steel")}>{item.desc}</p>
        <span className={cn("relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold", dark ? "text-gold" : "text-navy")}>{cta} <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" /></span>
      </Link>
    </Reveal>
  );
}

// Οριζόντια, πιο συμπαγής κάρτα για τις υπόλοιπες λύσεις.
function CompactCard({ item, to, dark, i }) {
  const Icon = ICONS[item.icon];
  return (
    <Reveal delay={i * 0.07} className="h-full">
      <Link
        to={to}
        className={cn(
          "group flex h-full items-center gap-4 rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1",
          dark ? "border-white/15 bg-white/5 hover:border-gold/60 hover:bg-white/10" : "border-border bg-white shadow-soft hover:border-gold/50 hover:shadow-soft-lg"
        )}
      >
        <span className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300", dark ? "bg-gold/15 text-gold group-hover:bg-gold group-hover:text-navy" : "bg-gold-light text-navy group-hover:bg-gold")}><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
        <span className="min-w-0 flex-1">
          <span className={cn("block font-heading text-lg leading-tight", dark ? "text-white" : "text-navy")}>{item.title}</span>
          <span className={cn("mt-1 block text-sm leading-snug", dark ? "text-white/65" : "text-steel")}>{item.desc}</span>
        </span>
        <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-navy", dark ? "border-white/25 text-white" : "border-navy/20 text-navy")}><ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
      </Link>
    </Reveal>
  );
}

function Group({ id, label, title, text, items, dark, personal }) {
  const to = (it) => insurancePath(it.slug, "/contact");
  const cta = (it) => (insurancePath(it.slug) ? "Μάθετε περισσότερα" : "Ζητήστε προσφορά");
  const main = items.slice(0, 4);
  const rest = items.slice(4);
  return (
    <section id={id} className={cn("scroll-mt-24 py-16 lg:py-24", dark ? "relative overflow-hidden bg-navy text-white" : "bg-canvas")}>
      {dark && <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-gold/10 blur-[100px]" />}
      <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <SectionLabel>{label}</SectionLabel>
            <h2 className={cn("mt-5 text-3xl sm:text-4xl", dark ? "text-white" : "text-navy")}>{title}</h2>
            <p className={cn("mt-4", dark ? "text-white/75" : "text-steel")}>{text}</p>
          </div>
          <span className={cn("rounded-full border px-4 py-2 text-sm font-semibold", dark ? "border-white/25 text-white" : "border-navy/20 text-navy")}>{items.length} λύσεις</span>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {main.map((it, i) => <FeaturedCard key={it.slug} item={it} to={to(it)} cta={cta(it)} dark={dark} i={i} />)}
        </div>
        <div className="mt-5 grid items-stretch gap-5 md:grid-cols-3">
          {rest.map((it, i) => <CompactCard key={it.slug} item={it} to={to(it)} dark={dark} i={i} />)}
        </div>
      </div>
    </section>
  );
}

export default function InsuranceSolutions() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy pt-14 pb-14 text-white lg:pt-36 lg:pb-20">
        <div className="pointer-events-none absolute -right-32 -top-10 h-72 w-72 rounded-full border border-gold/15" />
        <div className="pointer-events-none absolute -right-44 top-10 h-96 w-96 rounded-full border border-gold/10" />
        <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <SectionLabel>Ασφαλιστικές Λύσεις</SectionLabel>
            <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">Ολοκληρωμένη κάλυψη, προσωπικά επιλεγμένη.</h1>
            <p className="mt-5 max-w-2xl text-lg text-white/75">Εξερευνήστε τις λύσεις για ιδιώτες και επιχειρήσεις και αφήστε μας να σας βοηθήσουμε να βρείτε τον συνδυασμό που σας ταιριάζει.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="mt-9 grid max-w-xl gap-3 sm:grid-cols-2">
            {[
              { href: "#idiotes", label: "Ιδιώτες", n: PERSONAL_INSURANCE.length, icon: Users },
              { href: "#epixeirisis", label: "Επιχειρήσεις", n: BUSINESS_INSURANCE.length, icon: Building2 },
            ].map((b) => (
              <a key={b.href} href={b.href} className="group flex items-center gap-4 rounded-2xl border border-white/20 bg-white/5 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-white/10">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold text-navy"><b.icon className="h-5 w-5" strokeWidth={1.75} /></span>
                <span className="flex-1"><span className="block font-heading text-lg">{b.label}</span><span className="text-sm text-white/65">{b.n} λύσεις</span></span>
                <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-y-1 group-hover:rotate-90" />
              </a>
            ))}
          </motion.div>
        </div>
      </section>

      <Group id="idiotes" personal label="Ασφάλιση Ιδιωτών" title="Προστατεύστε την καθημερινότητά σας" text="Ευέλικτες λύσεις για εσάς, την οικογένειά σας, την περιουσία και το μέλλον σας." items={PERSONAL_INSURANCE} />
      <Group id="epixeirisis" dark label="Ασφάλιση Επιχειρήσεων" title="Προστατεύστε την επιχείρηση που χτίσατε" text="Λύσεις γύρω από τη δραστηριότητά σας, τους ανθρώπους, την περιουσία και τους επαγγελματικούς κινδύνους." items={BUSINESS_INSURANCE} />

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
