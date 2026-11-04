import { useState } from "react";
import { motion } from "framer-motion";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

const eur = (n) => `${Math.round(n).toLocaleString("el-GR")} €`;
const PCTS = [0, 10, 20];

// Εκπαιδευτικό παράδειγμα με φανταστικά ποσά. Δεν αποτελεί υπολογισμό αποζημίωσης.
export default function CostSplitDemo({ split }) {
  const [deductible, setDeductible] = useState(500);
  const [pct, setPct] = useState(10);
  const bill = split.bill;
  const afterDed = Math.max(0, bill - deductible);
  const youPay = Math.min(bill, deductible) + (afterDed * pct) / 100;
  const insurerPays = bill - youPay;
  const youShare = (youPay / bill) * 100;

  return (
    <div className="rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-9">
      <p className="font-heading text-2xl text-navy">{split.demoTitle}</p>

      <div className="mt-6 flex items-end justify-between">
        <div><p className="text-xs text-steel">Λογαριασμός νοσηλείας (παράδειγμα)</p><p className="font-heading text-3xl text-navy">{eur(bill)}</p></div>
      </div>

      <div className="mt-4 flex h-9 overflow-hidden rounded-full bg-navy/10" role="img" aria-label={`Εσείς ${eur(youPay)}, ασφαλιστική ${eur(insurerPays)}`}>
        <motion.div className="flex items-center justify-center bg-gold text-xs font-bold text-navy" initial={false} animate={{ width: `${youShare}%` }} transition={{ type: "spring", stiffness: 160, damping: 24 }}>{youShare > 12 ? "Εσείς" : ""}</motion.div>
        <motion.div className="flex flex-1 items-center justify-center bg-navy text-xs font-bold text-white" layout>{youShare < 88 ? "Ασφαλιστική" : ""}</motion.div>
      </div>

      <label htmlFor="deductible" className="mt-7 block text-sm font-semibold text-navy">Απαλλαγή: <span className="text-gold-dark">{eur(deductible)}</span></label>
      <input id="deductible" type="range" min="0" max="2000" step="100" value={deductible} onChange={(e) => setDeductible(Number(e.target.value))} className="mt-3 h-2 w-full cursor-pointer accent-[#E8A020]" />

      <p className="mt-6 text-sm font-semibold text-navy">Ποσοστιαία συμμετοχή μετά την απαλλαγή</p>
      <div className="mt-3 flex gap-2" role="radiogroup" aria-label="Ποσοστιαία συμμετοχή">
        {PCTS.map((p) => (
          <button key={p} type="button" role="radio" aria-checked={pct === p} onClick={() => setPct(p)} className={cn("flex-1 rounded-full border px-4 py-2 text-sm font-semibold transition-colors", pct === p ? "border-navy bg-navy text-white" : "border-border bg-white text-navy hover:border-gold")}>{p === 0 ? "Καμία" : `${p}%`}</button>
        ))}
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border-2 border-gold bg-white p-4"><p className="text-xs text-steel">Αναλαμβάνετε εσείς</p><motion.p key={youPay} initial={{ scale: 0.92 }} animate={{ scale: 1 }} className="mt-1 font-heading text-2xl text-navy">{eur(youPay)}</motion.p></div>
        <div className="rounded-2xl bg-navy p-4 text-white"><p className="text-xs text-white/70">Καλύπτει η ασφαλιστική</p><motion.p key={insurerPays} initial={{ scale: 0.92 }} animate={{ scale: 1 }} className="mt-1 font-heading text-2xl">{eur(insurerPays)}</motion.p></div>
      </div>

      <p className="mt-5 flex items-start gap-2 text-xs text-steel"><Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />{split.demoNote}</p>
    </div>
  );
}
