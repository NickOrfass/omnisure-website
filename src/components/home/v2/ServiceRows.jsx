import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, ArrowRight, ArrowUpRight, Briefcase, Building2, Car, Home, HeartPulse, Plane, Sailboat, PawPrint, Globe, Scale, ShieldAlert, ShieldCheck, Truck, Users } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { cn } from "@/lib/utils";
import { AUDIENCES, PHOTOS } from "./audience";
import { insurancePath } from "@/lib/insurance";

const ICONS = { Activity, Briefcase, Building2, Car, Home, HeartPulse, Plane, Sailboat, PawPrint, Globe, Scale, ShieldAlert, ShieldCheck, Truck, Users };

export default function ServiceRows({ audience }) {
  const { services, path, label } = AUDIENCES[audience];
  const [active, setActive] = useState(0);
  const activeIndex = Math.min(active, services.length - 1);
  const current = services[activeIndex];
  const CurrentIcon = ICONS[current.icon] ?? ShieldCheck;

  return (
    <section className="bg-canvas py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <SectionLabel>Οι Υπηρεσίες μας</SectionLabel>
            <h2 className="mt-5 text-balance text-3xl text-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Ασφαλιστικές λύσεις για <span className="italic text-gold-dark">κάθε ανάγκη</span>
            </h2>
            <p className="mt-4 max-w-xl text-lg text-steel">Επιλέξτε κατηγορία και δείτε πώς μπορούμε να σας βοηθήσουμε.</p>
          </div>
          <Link to={path} className="group inline-flex items-center gap-2 rounded-full border border-navy/20 px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white">
            Όλες οι λύσεις για {label} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <ul className="space-y-3 lg:col-span-7">
            {services.map((s, i) => {
              const Icon = ICONS[s.icon] ?? ShieldCheck;
              const on = activeIndex === i;
              return (
                <li key={s.slug}>
                  <Link
                    to={insurancePath(s.slug, path)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className={cn(
                      "group flex items-center gap-4 rounded-2xl border px-4 py-3.5 transition-all duration-300 sm:gap-5 sm:px-5",
                      on ? "border-navy bg-navy text-white shadow-soft-lg lg:translate-x-1.5" : "border-border bg-white text-navy hover:border-navy/30"
                    )}
                  >
                    <span className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors", on ? "bg-gold text-navy" : "bg-gold-light text-navy")}>
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-heading text-xl sm:text-2xl">{s.title}</span>
                      <span className={cn("mt-0.5 block text-sm lg:hidden", on ? "text-white/75" : "text-steel")}>{s.desc}</span>
                    </span>
                    <span className={cn("hidden text-xs font-semibold tracking-widest sm:block", on ? "text-gold" : "text-navy/30")}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all", on ? "border-gold bg-gold text-navy" : "border-navy/15 text-navy/40")}>
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="relative h-full overflow-hidden rounded-[28px] bg-navy text-white shadow-soft-lg">
              <Image src={PHOTOS[2]} alt="Ασφαλιστικό πρακτορείο Ελευσίνα Omnisure – ασφάλειες επιχειρήσεων, σύγχρονο εταιρικό κτίριο" className="absolute inset-0 h-full w-full opacity-25" fittingType="fill" />
              <div className="absolute inset-0 bg-navy/80" />
              <div className="relative flex h-full min-h-[460px] flex-col justify-between p-9">
                <AnimatePresence mode="wait">
                  <motion.div key={`${audience}-${activeIndex}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                    <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gold text-navy"><CurrentIcon className="h-10 w-10" strokeWidth={1.5} /></span>
                    <p className="mt-8 text-xs font-semibold tracking-[0.2em] text-gold">{String(activeIndex + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</p>
                    <h3 className="mt-3 text-balance text-3xl leading-tight sm:text-4xl">{current.title}</h3>
                    <p className="mt-4 max-w-sm text-lg text-white/75">{current.desc}</p>
                  </motion.div>
                </AnimatePresence>
                <Link to="/contact" className="group mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark">
                  Ζητήστε Προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
