import { useState } from "react";
import { motion } from "framer-motion";
import { Info } from "lucide-react";

const eur = (n) => `${Math.round(n).toLocaleString("el-GR")} €`;

// Εκπαιδευτικό παράδειγμα υπασφάλισης με φανταστικά ποσά. Δεν αποτελεί υπολογισμό αποζημίωσης.
export default function UnderinsuranceDemo({ under }) {
  const [pct, setPct] = useState(70);
  const insured = (under.rebuild * pct) / 100;
  const ratio = Math.min(1, insured / under.rebuild);
  const payout = under.damage * ratio;
  const gap = under.damage - payout;

  return (
    <div className="rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-9">
      <p className="font-heading text-2xl text-navy">{under.demoTitle}</p>

      <div className="mt-6 space-y-4">
        <div>
          <div className="flex justify-between text-sm text-steel"><span>Αξία ανακατασκευής</span><span className="font-semibold text-navy">{eur(under.rebuild)}</span></div>
          <div className="mt-1.5 h-3 rounded-full bg-navy/10"><div className="h-full w-full rounded-full bg-navy" /></div>
        </div>
        <div>
          <div className="flex justify-between text-sm text-steel"><span>Ασφαλισμένο κεφάλαιο</span><span className="font-semibold text-navy">{eur(insured)}</span></div>
          <div className="mt-1.5 h-3 rounded-full bg-navy/10"><motion.div className="h-full rounded-full bg-gold" initial={false} animate={{ width: `${Math.min(100, pct)}%` }} transition={{ type: "spring", stiffness: 200, damping: 26 }} /></div>
        </div>
      </div>

      <label className="mt-7 block text-sm font-semibold text-navy" htmlFor="insured-slider">
        Ασφαλισμένο κεφάλαιο: <span className="text-gold-dark">{pct}% της αξίας ανακατασκευής</span>
      </label>
      <input id="insured-slider" type="range" min="40" max="100" step="5" value={pct} onChange={(e) => setPct(Number(e.target.value))} className="mt-3 h-2 w-full cursor-pointer accent-[#E8A020]" />

      <div className="mt-7 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-canvas p-4"><p className="text-xs text-steel">Ζημιά (παράδειγμα)</p><p className="mt-1 font-heading text-2xl text-navy">{eur(under.damage)}</p></div>
        <div className="rounded-2xl border-2 border-gold bg-white p-4"><p className="text-xs text-steel">Αποζημίωση με αναλογική μείωση</p><motion.p key={payout} initial={{ scale: 0.92 }} animate={{ scale: 1 }} className="mt-1 font-heading text-2xl text-navy">{eur(payout)}</motion.p></div>
        <div className="rounded-2xl bg-navy p-4 text-white"><p className="text-xs text-white/70">Διαφορά που επιβαρύνει εσάς</p><p className="mt-1 font-heading text-2xl">{eur(gap)}</p></div>
      </div>

      <p className="mt-5 flex items-start gap-2 text-xs text-steel"><Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />{under.demoNote}</p>
    </div>
  );
}
