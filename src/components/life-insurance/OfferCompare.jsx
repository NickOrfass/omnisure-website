import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Check } from "lucide-react";
import { cn, upperNoTones } from "@/lib/utils";

// Φανταστικό παράδειγμα: δύο προσφορές με διαφορετική τιμή. Όποια κι αν επιλέξετε, δείχνει ότι η τιμή από μόνη της δεν αρκεί.
export default function OfferCompare({ cost }) {
  const [pick, setPick] = useState(null);
  const [a, b] = cost.offers;
  const rows = a.rows.map((r, i) => ({ k: r.k, a: r.v, b: b.rows[i].v, same: r.v === b.rows[i].v }));

  return (
    <div className="rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-9">
      <p className="font-heading text-2xl text-navy">{cost.compareTitle}</p>
      <p className="mt-1 text-sm text-steel">{cost.compareSub}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {cost.offers.map((o) => {
          const on = pick === o.id;
          return (
            <button key={o.id} type="button" aria-pressed={on} onClick={() => setPick(o.id)} className={cn("rounded-2xl border p-5 text-left transition-all duration-300", on ? "border-navy bg-navy text-white shadow-soft-lg" : "border-border bg-canvas text-navy hover:-translate-y-0.5 hover:border-gold/60")}>
              <p className="text-xs font-semibold tracking-[0.16em] text-gold">{upperNoTones(o.title)}</p>
              <p className="mt-2 font-heading text-xl">{o.price}</p>
            </button>
          );
        })}
      </div>

      <AnimatePresence initial={false}>
        {pick && (
          <motion.div key="res" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.4 }} className="overflow-hidden">
            <div className="mt-6 overflow-hidden rounded-2xl border border-border">
              <div className="grid grid-cols-[1.2fr_1fr_1fr] bg-canvas px-4 py-2.5 text-xs font-semibold text-steel"><span /><span>{a.title}</span><span>{b.title}</span></div>
              {rows.map((r, i) => (
                <motion.div key={r.k} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.12 }} className={cn("grid grid-cols-[1.2fr_1fr_1fr] items-center gap-2 border-t border-border px-4 py-3 text-sm", !r.same && "bg-gold-light/50")}>
                  <span className="flex items-center gap-2 font-semibold text-navy">
                    {r.same ? <Check className="h-4 w-4 shrink-0 text-gold-dark" /> : <AlertTriangle className="h-4 w-4 shrink-0 text-gold-dark" />}{r.k}
                  </span>
                  <span className="text-navy">{r.a}</span><span className="text-navy">{r.b}</span>
                </motion.div>
              ))}
            </div>
            <p className="mt-4 text-steel">{cost.compareResult}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
