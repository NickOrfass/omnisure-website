import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { PROCESS_STEPS } from "@/lib/brand";

const STEPS = [
  ...PROCESS_STEPS,
  { num: "04", title: "Δίπλα σας στην αποζημίωση", desc: "Σας καθοδηγούμε σε κάθε βήμα της διαδικασίας, ώστε να μην μείνετε ποτέ μόνοι." },
];

export default function ProcessPinned() {
  return (
    <section className="bg-canvas py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <SectionLabel>Πώς λειτουργεί</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl lg:text-[2.75rem]">Η ασφάλιση δεν χρειάζεται να είναι <span className="italic text-gold-dark">περίπλοκη.</span></h2>
          </div>
          <Link to="/claims-support" className="group inline-flex items-center gap-2 rounded-full border border-navy/20 px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white">
            Υποστήριξη Αποζημιώσεων <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="relative mt-12">
          <div aria-hidden="true" className="absolute left-7 right-[calc(25%-52px)] top-[27px] hidden h-0.5 rounded-full bg-gold lg:block" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.num} delay={i * 0.1} className="relative">
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-canvas text-lg font-semibold text-navy">{s.num}</span>
                <h3 className="mt-5 text-xl text-navy">{s.title}</h3>
                <p className="mt-2 text-steel">{s.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
