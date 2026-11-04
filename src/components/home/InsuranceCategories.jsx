import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, TrendingUp, HeartPulse, Briefcase } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import TiltCard from "@/components/TiltCard";
import { SERVICE_CARDS } from "@/lib/brand";

const ICONS = { ShieldCheck, TrendingUp, HeartPulse, Briefcase };

export default function InsuranceCategories() {
  return (
    <section className="bg-canvas py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <SectionLabel>Οι Υπηρεσίες μας</SectionLabel>
          <h2 className="mt-5 text-3xl text-navy sm:text-4xl lg:text-[2.75rem]">Ασφαλιστικές λύσεις για κάθε ανάγκη</h2>
          <p className="mt-4 text-lg text-steel">Από το σπίτι και το αυτοκίνητο έως την υγεία και την επιχείρησή σας, σας βοηθάμε να προστατεύσετε ό,τι μετράει περισσότερο.</p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_CARDS.map((card, i) => {
            const Icon = ICONS[card.icon];
            return (
              <Reveal key={card.title} delay={i * 0.06} className="h-full">
                <TiltCard className="h-full">
                  <Link to="/insurance-solutions" className="group flex h-full flex-col rounded-2xl border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-soft-lg">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-light text-navy transition-colors group-hover:bg-gold">
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-5 text-xl text-navy">{card.title}</h3>
                    <p className="mt-2 flex-1 text-steel">{card.desc}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors group-hover:text-gold">Μάθετε περισσότερα <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                  </Link>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}