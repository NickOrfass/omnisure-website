import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Κάτοψη χώρου με δύο επαγγελματικούς χώρους και κοινόχρηστο διάδρομο. Ανάλογα με τον ρόλο (ιδιοκτήτης, ενοικιαστής,
// συστεγαζόμενος) φωτίζεται το κομμάτι που σας αφορά. Από κάτω εξηγούμε τι εξετάζουμε.
const GOLD = "#E8A020";
const t = { transition: "fill .35s, stroke .35s, opacity .35s, stroke-width .35s" };

export default function FloorPlan({ spaces }) {
  const [id, setId] = useState("owner");
  const cur = spaces.roles.find((r) => r.id === id);
  const owner = id === "owner";
  const tenant = id === "tenant";
  const shared = id === "shared";

  return (
    <div className="flex h-full flex-col rounded-3xl border border-border bg-white p-4 shadow-soft sm:p-6">
      <p className="text-xs font-semibold tracking-[0.18em] text-steel">{spaces.pick.toUpperCase()}</p>
      <div role="tablist" className="mt-3 grid grid-cols-3 gap-1 rounded-2xl bg-canvas p-1">
        {spaces.roles.map((r) => {
          const Icon = iconFor(r.icon);
          const on = r.id === id;
          return (
            <button key={r.id} role="tab" aria-selected={on} onClick={() => setId(r.id)} className={cn("relative flex min-w-0 items-center justify-center gap-2 rounded-xl px-1 py-2.5 text-[0.75rem] font-semibold transition-colors sm:text-sm", on ? "text-white" : "text-navy hover:text-gold-dark")}>
              {on && <motion.span layoutId="role-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-xl bg-navy" />}
              <Icon className={cn("relative hidden h-4 w-4 sm:block", on && "text-gold")} />
              <span className="relative truncate">{r.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-1 items-center overflow-hidden rounded-2xl bg-navy p-3">
        <svg viewBox="0 0 360 190" className="mx-auto block w-full max-w-[460px]" aria-hidden="true">
          <defs><pattern id="planGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#fff" strokeOpacity="0.07" /></pattern></defs>
          <rect width="360" height="190" fill="url(#planGrid)" />
          {/* outer walls */}
          <rect x="30" y="20" width="300" height="150" rx="4" fill={owner ? GOLD : "#ffffff"} fillOpacity={owner ? 0.2 : 0.06} stroke={owner ? GOLD : "#ffffff"} strokeOpacity={owner ? 1 : 0.5} strokeWidth={owner ? 5 : 3} style={t} />
          {/* room A */}
          <rect x="44" y="34" width="132" height="86" rx="3" fill={tenant || shared ? GOLD : "#ffffff"} fillOpacity={tenant || shared ? 0.3 : 0.08} stroke={tenant || shared ? GOLD : "#ffffff"} strokeOpacity={tenant || shared ? 1 : 0.35} strokeWidth="2.5" style={t} />
          {/* room B */}
          <rect x="184" y="34" width="132" height="86" rx="3" fill={shared ? "#6fa0e0" : "#ffffff"} fillOpacity={shared ? 0.32 : 0.08} stroke={shared ? "#6fa0e0" : "#ffffff"} strokeOpacity={shared ? 1 : 0.35} strokeWidth="2.5" style={t} />
          {/* corridor */}
          <rect x="44" y="128" width="272" height="30" rx="3" fill="none" stroke={shared ? "#ffffff" : "#ffffff"} strokeOpacity={shared ? 0.9 : 0.25} strokeWidth="2" strokeDasharray="7 6" style={t} />
          {/* contents */}
          {[[58, 50, 26, 18], [90, 50, 26, 18], [58, 76, 40, 22]].map(([x, y, w, h], i) => <rect key={`a${i}`} x={x} y={y} width={w} height={h} rx="2" fill={tenant || shared ? GOLD : "#ffffff"} fillOpacity={tenant || shared ? 1 : 0.3} style={t} />)}
          {[[200, 50, 30, 18], [240, 50, 26, 18], [200, 76, 44, 22]].map(([x, y, w, h], i) => <rect key={`b${i}`} x={x} y={y} width={w} height={h} rx="2" fill={shared ? "#6fa0e0" : "#ffffff"} fillOpacity={shared ? 1 : 0.3} style={t} />)}
          <text x="110" y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff" fillOpacity="0.75">A</text>
          <text x="250" y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff" fillOpacity="0.75">B</text>
          {/* door */}
          <rect x="164" y="165" width="32" height="8" rx="2" fill="#14305f" stroke="#ffffff" strokeOpacity="0.6" />
        </svg>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={cur.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mt-4">
          <p className="text-xs font-bold tracking-[0.14em] text-gold-dark">{cur.legend.toUpperCase()}</p>
          <p className="mt-2 text-sm text-steel">{cur.text}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
