import { motion } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";

export default function PageHero({ label, title, subtitle }) {
  return (
    <section className="relative overflow-hidden bg-navy pt-14 pb-16 text-white lg:pt-36 lg:pb-20">
      <div className="pointer-events-none absolute -right-32 -top-10 h-72 w-72 rounded-full border border-gold/15" />
      <div className="pointer-events-none absolute -right-44 top-10 h-96 w-96 rounded-full border border-gold/10" />
      <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
          <SectionLabel>{label}</SectionLabel>
          <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">{title}</h1>
          {subtitle && <p className="mt-5 max-w-2xl text-lg text-white/75">{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}