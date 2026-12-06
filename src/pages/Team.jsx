import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Activity, ArrowRight, Briefcase, Building2, Car, Check, HeartPulse, Home, Plane, Sailboat, PawPrint, Baby, Coins, Globe, Scale, ShieldAlert, ShieldCheck, Truck, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionLabel from "@/components/SectionLabel";
import PhotoCarousel from "@/components/PhotoCarousel";
import { TEAM, TEAM_DUO, TEAM_MOMENTS, PERSONAL_INSURANCE, BUSINESS_INSURANCE } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { insurancePath } from "@/lib/insurance";

const EASE = [0.22, 1, 0.36, 1];

const ICONS = { Activity, Briefcase, Building2, Car, HeartPulse, Home, Plane, Sailboat, PawPrint, Baby, Coins, Globe, Scale, ShieldAlert, ShieldCheck, Truck, Users };

const GROUPS = {
  personal: { label: "Ιδιώτες και οικογένειες", short: "Ιδιώτες", items: PERSONAL_INSURANCE, to: "/individual-insurance" },
  business: { label: "Επιχειρήσεις και επαγγελματίες", short: "Επιχειρήσεις", items: BUSINESS_INSURANCE, to: "/business-insurance" },
};

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.7, delay, ease: EASE },
});

function PhotoFrame({ src, alt, ratio = "aspect-[4/5]", flip = false, fill = false }) {
  return (
    <div className={cn("relative mx-auto w-full max-w-sm lg:max-w-none", fill && "lg:h-full")}>
      <motion.div aria-hidden initial={{ x: 0, y: 0 }} whileInView={{ x: flip ? -12 : 12, y: 12 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3, ease: EASE }} className="absolute inset-0 rounded-[28px] border-2 border-gold/60" />
      <div className={cn("relative overflow-hidden rounded-[28px] bg-white shadow-soft-lg", ratio, fill && "lg:aspect-auto lg:h-full")}>
        <motion.img initial={{ scale: 1.08 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: EASE }} src={src} alt={alt} className="h-full w-full object-cover" />
      </div>
    </div>
  );
}

function ServiceCard({ item, index, icon: Icon, to }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Link to={to} onMouseMove={onMove} className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-canvas p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-navy hover:bg-navy hover:shadow-soft-lg">
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(260px circle at var(--mx, 50%) var(--my, 0%), rgba(215,152,41,0.28), transparent 70%)" }} />
      <Icon aria-hidden="true" className="pointer-events-none absolute -bottom-6 -right-6 h-36 w-36 text-navy/[0.05] transition-all duration-700 group-hover:-rotate-12 group-hover:scale-125 group-hover:text-gold/20" strokeWidth={1.2} />
      <div className="relative flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-light text-navy transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-gold"><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
        <span className="font-heading text-2xl text-navy/20 transition-colors duration-500 group-hover:text-gold">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="relative mt-6 text-lg font-semibold leading-snug text-navy transition-colors duration-500 group-hover:text-white">{item.title}</h3>
      <p className="relative mt-2 flex-1 text-sm leading-relaxed text-steel transition-colors duration-500 group-hover:text-white/75">{item.desc}</p>
      <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors duration-500 group-hover:text-gold">
        Μάθετε περισσότερα
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-navy/20 transition-all duration-500 group-hover:translate-x-1 group-hover:border-gold group-hover:bg-gold group-hover:text-navy"><ArrowRight className="h-3.5 w-3.5" /></span>
      </span>
    </Link>
  );
}

export default function Team() {

  const [aud, setAud] = useState("personal");
  const group = GROUPS[aud];
  const member = TEAM[0];

  return (
    <>
      <PageHero label="Η Ομάδα Μας" title="Εξειδικευμένοι σύμβουλοι, στο πλευρό σας." subtitle="Πίσω από κάθε ασφαλιστήριο βρίσκεται μια ομάδα ανθρώπων που γνωρίζει προσωπικά κάθε πελάτη και τον καθοδηγεί με ειλικρίνεια, σε κάθε βήμα." />

      <section className="bg-canvas py-14 lg:py-24">
        <div className="mx-auto grid max-w-[1160px] items-stretch gap-12 px-5 lg:grid-cols-[minmax(0,27rem)_1fr] lg:gap-16 lg:px-8">
          <PhotoFrame src={member.photo} alt={`${member.name}, ${member.role}`} ratio="aspect-[3/4]" fill />
          <div>
            <motion.div {...rise()}><SectionLabel>Ασφαλιστικός Πράκτορας</SectionLabel></motion.div>
            <motion.h2 {...rise(0.05)} className="mt-5 text-3xl text-navy sm:text-4xl lg:text-5xl">{member.name}</motion.h2>
            <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2, ease: EASE }} style={{ originX: 0 }} className="mt-5 h-px w-16 bg-gold" />
            {member.greeting && <motion.p {...rise(0.1)} className="mt-6 max-w-[38rem] font-heading text-2xl leading-snug text-navy sm:text-[1.7rem]">{member.greeting}</motion.p>}
            <div className="mt-3 max-w-[38rem] space-y-4 text-[0.97rem] leading-[1.75] text-ink/80">
              {member.bio.map((p, i) => <motion.p key={i} {...rise(0.12 + i * 0.07)}>{p}</motion.p>)}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-dashed border-gold/30" />
        <div className="relative mx-auto grid max-w-[1160px] items-center gap-12 px-5 lg:grid-cols-[1fr_minmax(0,27rem)] lg:gap-16 lg:px-8">
          <div className="lg:order-1">
            <motion.div {...rise()}><SectionLabel>Μαζί, δίπλα σας</SectionLabel></motion.div>
            <motion.h2 {...rise(0.05)} className="mt-5 text-balance text-3xl sm:text-4xl lg:text-5xl">{TEAM_DUO.names}</motion.h2>
            <motion.p {...rise(0.1)} className="mt-3 font-medium text-gold">{TEAM_DUO.role}</motion.p>
            <ul className="mt-8 max-w-[34rem] space-y-4">
              {TEAM_DUO.points.map((point, i) => (
                <motion.li key={point} {...rise(0.15 + i * 0.1)} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-navy"><Check className="h-4 w-4" strokeWidth={3} aria-hidden /></span>
                  <span className="text-lg text-white/90">{point}</span>
                </motion.li>
              ))}
            </ul>
            <motion.div {...rise(0.5)} whileHover={{ scale: 1.03 }} className="mt-9 inline-block">
              <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-colors hover:bg-gold-dark">Επικοινωνήστε μαζί μας <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            </motion.div>
          </div>
          <div className="lg:order-2"><PhotoFrame src={TEAM_DUO.photo} alt={TEAM_DUO.alt} ratio="aspect-square" flip /></div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-24">
        <div className="mx-auto max-w-[1160px] px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <motion.div {...rise()} className="max-w-2xl">
              <SectionLabel>Πώς μπορούμε να βοηθήσουμε</SectionLabel>
              <h2 className="mt-5 text-3xl text-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">Μια ανάγκη, ένας σύμβουλος να τη <span className="italic text-gold-dark">λύσει.</span></h2>
              <p className="mt-4 text-lg text-steel">Από την ασφάλιση του αυτοκινήτου και του σπιτιού σας έως την προστασία μιας ολόκληρης επιχείρησης, θα βρείτε στο γραφείο μας κάποιον να σας καθοδηγήσει.</p>
            </motion.div>

            <motion.div {...rise(0.1)} role="group" aria-label="Επιλέξτε κατηγορία" className="relative grid w-full grid-cols-2 rounded-full border border-navy/15 bg-canvas p-1 sm:inline-flex sm:w-auto">
              {Object.entries(GROUPS).map(([key, g]) => (
                <button key={key} type="button" aria-pressed={aud === key} onClick={() => setAud(key)} className={cn("relative whitespace-nowrap rounded-full px-3 py-2.5 text-sm font-semibold transition-colors sm:px-5", aud === key ? "text-white" : "text-navy hover:text-gold-dark")}>
                  {aud === key && <motion.span layoutId="team-aud" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-navy" />}
                  <span className="relative"><span className="sm:hidden">{g.short}</span><span className="hidden sm:inline">{g.label}</span></span>
                </button>
              ))}
            </motion.div>
          </div>

          <AnimatePresence mode="wait">
            <motion.ul key={aud} initial="hide" animate="show" exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }} variants={{ show: { transition: { staggerChildren: 0.05 } } }} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {group.items.map((item, i) => {
                const Icon = ICONS[item.icon] ?? ShieldCheck;
                return (
                  <motion.li key={item.slug} className="h-full" variants={{ hide: { opacity: 0, y: 24, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: EASE } } }}>
                    <ServiceCard item={item} index={i} icon={Icon} to={insurancePath(item.slug, group.to)} />
                  </motion.li>
                );
              })}
              <motion.li variants={{ hide: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}>
                <Link to="/contact" className="group relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl bg-navy p-6 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
                  <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border border-dashed border-gold/40" />
                  <p className="relative font-heading text-2xl leading-snug">Δεν βρίσκετε αυτό που ψάχνετε;</p>
                  <span className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy transition-colors group-hover:bg-gold-dark">Μιλήστε με σύμβουλο <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              </motion.li>
            </motion.ul>
          </AnimatePresence>
        </div>
      </section>

      <section id="moments" className="bg-canvas py-14 lg:py-24">
        <div className="mx-auto max-w-[1160px] px-5 lg:px-8">
          <motion.div {...rise()}>
            <PhotoCarousel items={TEAM_MOMENTS}>
              <SectionLabel>Στιγμές</SectionLabel>
              <h2 className="mt-5 text-3xl text-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">Στιγμές με συνεργάτες και <span className="italic text-gold-dark">φίλους.</span></h2>
              <p className="mt-4 max-w-xl text-lg text-steel">Η ασφάλιση στηρίζεται στην εμπιστοσύνη, και η εμπιστοσύνη χτίζεται με ανθρώπους. Δείτε στιγμές από εκδηλώσεις του κλάδου και από επισκέψεις σε συνεργάτες και φίλους.</p>
            </PhotoCarousel>
          </motion.div>
        </div>
      </section>
    </>
  );
}
