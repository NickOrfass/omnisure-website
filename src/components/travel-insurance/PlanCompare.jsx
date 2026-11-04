import { motion } from "framer-motion";
import { AlertTriangle, Info } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";

// Φανταστικό παράδειγμα: δύο προγράμματα με παρόμοιο όνομα. Δεν αποτελεί υπολογισμό αποζημίωσης.
export default function PlanCompare({ cost }) {
  const [a, b] = cost.plans;
  return (
    <div className="flex h-full flex-col rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-9">
      <p className="font-heading text-2xl text-navy">{cost.compareTitle}</p>
      <p className="mt-1 flex items-center gap-2 text-sm text-steel"><Info className="h-4 w-4 text-gold-dark" />{cost.compareSub}</p>
      <div className="mt-6 flex flex-1 flex-col overflow-hidden rounded-2xl border border-border">
        <div className="hidden grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)] bg-navy px-4 py-3 text-xs font-semibold text-white sm:grid"><span /><span>{a.name}</span><span>{b.name}</span></div>
        {a.rows.map((r, i) => (
          <motion.div key={r.k} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.15 }} className="grid flex-1 grid-cols-2 items-center gap-x-3 gap-y-2 border-t border-border bg-gold-light/40 px-4 py-3.5 text-sm first:border-t-0 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)] sm:first:border-t">
            <span className="col-span-2 flex items-center gap-2 font-semibold text-navy sm:col-span-1"><AlertTriangle className="h-4 w-4 shrink-0 text-gold-dark" />{r.k}</span>
            <span className="rounded-xl bg-white/70 px-3 py-2 text-navy sm:bg-transparent sm:p-0"><span className="block text-[0.65rem] font-semibold tracking-wide text-steel sm:hidden">{a.name}</span>{r.v}</span>
            <span className="rounded-xl bg-white/70 px-3 py-2 text-navy sm:bg-transparent sm:p-0"><span className="block text-[0.65rem] font-semibold tracking-wide text-steel sm:hidden">{b.name}</span>{b.rows[i].v}</span>
          </motion.div>
        ))}
        <div className="grid flex-1 grid-cols-2 items-center gap-x-3 gap-y-1 border-t border-border bg-white px-4 py-3.5 text-sm sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)] sm:gap-y-0">
          <span className="col-span-2 font-semibold text-navy sm:col-span-1">Όνομα προγράμματος</span>
          <span className="text-steel"><span className="sm:hidden">{a.name}: </span>Παρόμοιο</span>
          <span className="text-steel"><span className="sm:hidden">{b.name}: </span>Παρόμοιο</span>
        </div>
      </div>
      <p className="mt-auto pt-5 text-steel">{cost.compareResult}</p>
    </div>
  );
}

export function NeedsList({ cost }) {
  return (
    <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {cost.needs.map((n, i) => {
        const Icon = iconFor(n.icon);
        return (
          <motion.li key={n.title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex items-center gap-3 rounded-2xl border border-border bg-canvas p-3 transition-colors hover:border-gold">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
            <span className="text-sm font-semibold leading-tight text-navy">{n.title}</span>
          </motion.li>
        );
      })}
    </ul>
  );
}
