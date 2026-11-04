import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { TEAM } from "@/lib/brand";
import { cn } from "@/lib/utils";

export default function Team() {
  return (
    <section className="bg-canvas py-14 lg:py-20">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <Reveal className="lg:col-span-5">
          <SectionLabel>Η Ομάδα μας</SectionLabel>
          <h2 className="mt-5 text-3xl text-navy sm:text-4xl lg:text-[2.75rem]">Οι άνθρωποι πίσω από την Omnisure</h2>
          <p className="mt-4 max-w-md text-lg text-steel">Στην Omnisure μιλάτε με ανθρώπους που γνωρίζουν την περίπτωσή σας και σας εξηγούν απλά τι καλύπτει το ασφαλιστήριό σας.</p>
          <Link to="/team" className="group mt-8 inline-flex items-center gap-2 font-semibold text-navy transition-colors hover:text-gold">
            Γνωρίστε την ομάδα <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <ul className="mx-auto grid max-w-xl grid-cols-2 gap-4 sm:gap-6 lg:max-w-none">
            {TEAM.map((member, i) => (
              <li key={member.name} className={cn("group", i % 2 === 1 && "mt-10 sm:mt-14")}>
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-white shadow-soft">
                  <img
                    src={member.photo}
                    alt={`${member.name}, ${member.role}`}
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="relative -mt-8 mx-2 rounded-xl border border-border bg-white px-4 py-3 shadow-soft sm:-mt-10 sm:mx-4 sm:px-5 sm:py-4">
                  <h3 className="font-heading text-base leading-snug text-navy sm:text-xl">{member.name}</h3>
                  <p className="mt-0.5 text-xs font-medium text-gold-dark sm:text-sm">{member.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
