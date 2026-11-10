import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Info } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Δύο ίσα «ρηχά» και «βαθιά» πάνελ: ευθύνη προς τρίτους και ζημιές στο ίδιο το σκάφος. Κάθε σημείο μπαίνει
// σαν να «ανεβαίνει» από το νερό (clip από κάτω προς τα πάνω). Και τα δύο πάνελ έχουν το ίδιο ύψος.
function Panel({ data, dark, delay }) {
  const Icon = iconFor(data.icon);
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay }}
      className={cn("flex h-full min-w-0 flex-col rounded-3xl border p-6 shadow-soft sm:p-7", dark ? "border-navy bg-navy text-white" : "border-border bg-white text-navy")}
    >
      <div className="flex items-center gap-3">
        <span className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl", dark ? "bg-gold text-navy" : "bg-navy text-gold")}><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
        <h3 className="text-xl leading-tight">{data.title}</h3>
      </div>
      <p className={cn("mt-5 text-sm", dark ? "text-white/70" : "text-steel")}>{data.lead}</p>
      <ul className="mt-3 space-y-2.5">
        {data.points.map((p, i) => (
          <motion.li key={p} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: delay + 0.15 + i * 0.08 }} className="flex items-start gap-3">
            <span className={cn("mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full", dark ? "bg-gold text-navy" : "bg-gold text-navy")}><Check className="h-3 w-3" strokeWidth={3.5} /></span>
            <span className="text-[0.95rem] font-medium leading-snug">{p}</span>
          </motion.li>
        ))}
      </ul>
      <p className={cn("mt-auto border-t pt-4 text-sm", dark ? "mt-5 border-white/15 text-gold" : "mt-5 border-border text-steel")}>{data.foot}</p>
    </motion.div>
  );
}

export default function NeedsSplit({ needs }) {
  return (
    <div>
      <div className="grid items-stretch gap-5 md:grid-cols-2">
        <Panel data={needs.liability} delay={0} />
        <Panel data={needs.own} dark delay={0.12} />
      </div>
      <p className="mt-5 flex items-start gap-3 rounded-2xl border border-gold/40 bg-white p-4 text-sm text-steel shadow-soft"><Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />{needs.legal}</p>

      <div className="mt-8 rounded-3xl border border-border bg-white p-5 shadow-soft sm:p-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold-dark">{needs.extrasLabel.toUpperCase()}</p>
        <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
          {needs.extras.map((e) => (
            <li key={e} className="flex items-center gap-3 rounded-xl bg-canvas px-4 py-3 text-sm font-semibold text-navy"><span className="h-2 w-2 shrink-0 rounded-full bg-gold" />{e}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-steel">{needs.extrasNote} {needs.accident.before} <Link to="/personal-accident-insurance" className="font-semibold text-navy underline decoration-gold underline-offset-4">{needs.accident.text}</Link>{needs.accident.after}</p>
      </div>
    </div>
  );
}
