import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Τρία ομόκεντρα όρια, σαν στόχος: ανά πρόσωπο (μέσα), ανά περιστατικό (μέση) και συνολικά για την περίοδο (έξω). Πατάτε
// έναν δακτύλιο ή μια ετικέτα και ο δακτύλιος γεμίζει χρυσός, με την αντίστοιχη εξήγηση από κάτω. Χωρίς ποσά.
const R = { person: 44, event: 82, period: 120 };

export default function NestedLimits({ limits }) {
  const [id, setId] = useState("period");
  const order = ["period", "event", "person"];

  return (
    <div className="rounded-3xl border border-border bg-white p-5 shadow-soft sm:p-7">
      <p className="mb-3 text-sm font-semibold text-steel">{limits.hint}</p>
      <div className="grid items-center gap-5 sm:grid-cols-[15rem_1fr]">
        <svg viewBox="0 0 260 260" className="mx-auto h-60 w-60" role="group">
          {order.map((k, n) => {
            const on = id === k;
            return (
              <motion.circle
                key={k}
                cx="130" cy="130" r={R[k]}
                initial={false}
                animate={{ fill: on ? "rgba(232,160,32,0.4)" : ["rgba(20,48,95,0.06)", "rgba(20,48,95,0.12)", "rgba(20,48,95,0.18)"][n], stroke: on ? "#E8A020" : "rgba(20,48,95,0.35)", strokeWidth: on ? 4 : 2 }}
                transition={{ duration: 0.3 }}
                className="cursor-pointer"
                onClick={() => setId(k)}
                onMouseEnter={() => setId(k)}
              />
            );
          })}
          <motion.circle cx="130" cy="130" r="8" fill="#14305f" animate={{ scale: [1, 1.25, 1] }} transition={{ repeat: Infinity, duration: 2.2 }} style={{ transformBox: "fill-box", transformOrigin: "center" }} />
        </svg>

        <div className="space-y-2">
          {limits.rings.slice().reverse().map((r) => (
            <button key={r.id} type="button" onClick={() => setId(r.id)} aria-pressed={id === r.id} className={cn("flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors", id === r.id ? "border-gold bg-gold-light text-navy" : "border-border bg-canvas text-navy hover:border-gold/60")}>
              <span className={cn("h-3 w-3 shrink-0 rounded-full", id === r.id ? "bg-gold" : "bg-navy/25")} />{r.label}
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.p key={id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mt-5 min-h-[3.5rem] rounded-2xl bg-navy px-4 py-3 text-sm text-white">{limits.ringText[id]}</motion.p>
      </AnimatePresence>
    </div>
  );
}
