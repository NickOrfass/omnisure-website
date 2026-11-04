import { motion } from "framer-motion";
import { AlertCircle, Stethoscope } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { upperNoTones } from "@/lib/utils";

const ZIGZAG = "polygon(0 0, 100% 0, 100% calc(100% - 14px), 96% 100%, 92% calc(100% - 14px), 88% 100%, 84% calc(100% - 14px), 80% 100%, 76% calc(100% - 14px), 72% 100%, 68% calc(100% - 14px), 64% 100%, 60% calc(100% - 14px), 56% 100%, 52% calc(100% - 14px), 48% 100%, 44% calc(100% - 14px), 40% 100%, 36% calc(100% - 14px), 32% 100%, 28% calc(100% - 14px), 24% 100%, 20% calc(100% - 14px), 16% 100%, 12% calc(100% - 14px), 8% 100%, 4% calc(100% - 14px), 0 100%)";

// «Απόδειξη» που τυπώνεται γραμμή-γραμμή, δίπλα σε κουτί με τις παροχές που θέλουν ξεχωριστό έλεγχο.
// Τα δύο κουτιά τεντώνονται στο ίδιο ύψος.
export default function BillReceipt({ bill }) {
  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="relative w-full">
        <div className="absolute -inset-3 rounded-[28px] bg-gold/10 blur-xl" />
        <div className="relative h-full overflow-hidden rounded-t-3xl bg-white shadow-soft-lg" style={{ clipPath: ZIGZAG }}>
          <div className="border-b border-dashed border-navy/20 px-6 pb-4 pt-6 sm:px-8">
            <p className="font-heading text-2xl text-navy">{bill.receiptTitle}</p>
            <p className="mt-1 text-xs tracking-[0.16em] text-gold-dark">ΝΟΣΟΚΟΜΕΙΑΚΟ ΠΡΟΓΡΑΜΜΑ</p>
          </div>
          <ul className="px-6 py-3 sm:px-8">
            {bill.lines.map((l, i) => {
              const Icon = iconFor(l.icon);
              return (
                <motion.li key={l.title} initial={{ opacity: 0, y: -10, clipPath: "inset(0 0 100% 0)" }} whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: i * 0.22 }} className="flex items-start gap-3 border-b border-navy/10 py-3.5 last:border-0">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-light text-navy"><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-navy">{l.title}</span>
                    <span className="block text-sm text-steel">{l.text}</span>
                  </span>
                </motion.li>
              );
            })}
          </ul>
          <div className="px-6 pb-10 pt-2 sm:px-8">
            <motion.span initial={{ opacity: 0, rotate: -12, scale: 1.4 }} whileInView={{ opacity: 1, rotate: -6, scale: 1 }} viewport={{ once: true }} transition={{ delay: bill.lines.length * 0.22 + 0.2, type: "spring", stiffness: 260, damping: 14 }} className="inline-block rounded-md border-2 border-gold px-3 py-1 text-xs font-bold tracking-[0.18em] text-gold-dark">
              {upperNoTones(bill.receiptTag)}
            </motion.span>
          </div>
        </div>
      </div>

      <div className="relative flex flex-col overflow-hidden rounded-3xl bg-navy p-6 text-white shadow-soft-lg sm:p-9">
        <Stethoscope aria-hidden="true" className="pointer-events-none absolute -bottom-8 -right-6 h-56 w-56 text-white/[0.05]" strokeWidth={1} />
        <p className="relative flex items-center gap-2 font-heading text-2xl"><AlertCircle className="h-6 w-6 text-gold" /> {bill.checkTitle}</p>
        <p className="relative mt-3 text-white/75">{bill.checkText}</p>

        <div className="relative mt-7 space-y-7">
          {bill.checkGroups.map((g, gi) => (
            <div key={g.title}>
              <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-gold">{upperNoTones(g.title)}<span className="h-px flex-1 bg-white/15" /></p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {g.items.map((c, i) => (
                  <motion.li key={c} initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: gi * 0.2 + i * 0.07, type: "spring", stiffness: 320, damping: 18 }} className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">{c}</motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="relative mt-auto border-t border-white/15 pt-6 text-sm text-white/75">{bill.checkNote}</p>
      </div>
    </div>
  );
}
