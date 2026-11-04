import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Info, ShieldCheck } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Διαδραστικός «πύργος προστασίας»: κάθε ανάγκη που επιλέγετε προσθέτει ένα τούβλο. Δεν υπολογίζει ποσά.
export default function NeedsBuilder({ builder }) {
  const [picked, setPicked] = useState(["household"]);
  const [years, setYears] = useState(15);
  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const chosen = builder.needs.filter((n) => picked.includes(n.id));
  const width = 62 + (years / 30) * 38;

  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="flex flex-col">
        <ul className="grid gap-3 sm:grid-cols-2">
          {builder.needs.map((n, i) => {
            const Icon = iconFor(n.icon);
            const on = picked.includes(n.id);
            return (
              <li key={n.id} className={cn(i === builder.needs.length - 1 && builder.needs.length % 2 === 1 && "sm:col-span-2")}>
                <button type="button" role="checkbox" aria-checked={on} onClick={() => toggle(n.id)} className={cn("flex h-full w-full items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-300", on ? "border-navy bg-navy text-white shadow-soft-lg" : "border-border bg-white text-navy hover:-translate-y-0.5 hover:border-gold/60")}>
                  <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors", on ? "bg-gold text-navy" : "bg-gold-light text-navy")}><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
                  <span className="font-semibold leading-snug">{n.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 rounded-2xl border border-border bg-white p-5">
          <label htmlFor="years" className="block text-sm font-semibold text-navy">{builder.yearsLabel} <span className="text-gold-dark">{years} έτη</span></label>
          <input id="years" type="range" min="5" max="30" step="5" value={years} onChange={(e) => setYears(Number(e.target.value))} className="mt-3 h-2 w-full cursor-pointer accent-[#E8A020]" />
          <div className="mt-1 flex justify-between text-xs text-steel"><span>5</span><span>30</span></div>
        </div>
        <p className="mt-5 flex items-start gap-2 text-sm text-steel"><Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />{builder.note}</p>
      </div>

      <div className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl bg-navy p-6 shadow-soft-lg sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-gold/20" />
        <div className="relative flex flex-1 flex-col justify-end gap-2.5">
          <div className="mx-auto flex w-[62%] items-center justify-center gap-2 rounded-xl border border-dashed border-white/30 px-3 py-2 text-center text-xs text-white/60">Συνυπολογίστε αποταμιεύσεις και υπάρχουσες ασφαλίσεις</div>
          <AnimatePresence initial={false}>
            {chosen.length === 0 && <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-10 text-center text-white/70">{builder.emptyText}</motion.p>}
            {[...chosen].reverse().map((n) => {
              const Icon = iconFor(n.icon);
              return (
                <motion.div key={n.id} layout initial={{ opacity: 0, y: -24, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1, width: `${width}%` }} exit={{ opacity: 0, scale: 0.85 }} transition={{ type: "spring", stiffness: 260, damping: 24 }} className="mx-auto flex items-center gap-3 rounded-xl bg-gold px-4 py-3 text-navy shadow-soft">
                  <Icon className="h-5 w-5 shrink-0" strokeWidth={2} /><span className="truncate text-sm font-semibold">{n.label}</span>
                </motion.div>
              );
            })}
          </AnimatePresence>
          <motion.div layout className="mx-auto flex w-full items-center justify-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white"><ShieldCheck className="h-5 w-5 text-gold" /> Οι άνθρωποί σας, προστατευμένοι για {years} έτη</motion.div>
        </div>
      </div>
    </div>
  );
}
