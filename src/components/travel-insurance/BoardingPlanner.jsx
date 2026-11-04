import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Plane } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { cn, upperNoTones } from "@/lib/utils";

// «Κάρτα επιβίβασης» με επιλογές. Κάθε επιλογή προσθέτει σημεία στον οδηγό. Δεν αποθηκεύει ούτε στέλνει τίποτα.
export default function BoardingPlanner({ planner }) {
  const [sel, setSel] = useState({});
  const done = planner.groups.every((g) => sel[g.id]);
  const items = [...planner.base];
  for (const rule of planner.rules) if (sel[rule.group] === rule.value) for (const a of rule.add) if (!items.includes(a)) items.push(a);
  const picked = planner.groups.filter((g) => sel[g.id]).length;

  return (
    <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-white shadow-soft-lg lg:grid lg:grid-cols-[1.35fr_1fr]">
      <div className="p-6 sm:p-9">
        <div className="flex items-center justify-between border-b border-dashed border-navy/20 pb-4">
          <p className="flex items-center gap-2 font-heading text-xl text-navy"><Plane className="h-5 w-5 text-gold-dark" /> Omnisure Air</p>
          <p className="text-xs font-semibold tracking-[0.2em] text-steel">BOARDING PASS</p>
        </div>

        <div className="mt-6 space-y-6">
          {planner.groups.map((g) => (
            <fieldset key={g.id}>
              <legend className="text-xs font-semibold tracking-[0.16em] text-gold-dark">{upperNoTones(g.title)}</legend>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {g.options.map((o) => {
                  const Icon = iconFor(o.icon);
                  const on = sel[g.id] === o.id;
                  return (
                    <button key={o.id} type="button" role="radio" aria-checked={on} onClick={() => setSel((s) => ({ ...s, [g.id]: o.id }))} className={cn("flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300", on ? "border-navy bg-navy text-white shadow-soft-lg" : "border-border bg-canvas text-navy hover:-translate-y-0.5 hover:border-gold")}>
                      <Icon className={cn("h-4 w-4", on ? "text-gold" : "text-gold-dark")} strokeWidth={2} />{o.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="mt-7 flex items-center gap-3" aria-hidden="true">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-navy/10"><motion.div className="h-full bg-gold" initial={false} animate={{ width: `${(picked / planner.groups.length) * 100}%` }} transition={{ duration: 0.4 }} /></div>
          <span className="text-xs font-semibold text-navy">{picked}/{planner.groups.length}</span>
        </div>
        <p className="mt-4 text-xs text-steel">{planner.note}</p>
      </div>

      {/* αποκομμένο τμήμα της κάρτας */}
      <div className="relative border-t-2 border-dashed border-navy/25 bg-navy p-6 text-white sm:p-9 lg:border-l-2 lg:border-t-0">
        <span aria-hidden="true" className="absolute -top-3 left-6 hidden h-6 w-6 rounded-full bg-canvas lg:-left-3 lg:top-6 lg:block" />
        <span aria-hidden="true" className="absolute -bottom-3 left-6 hidden h-6 w-6 rounded-full bg-canvas lg:-left-3 lg:bottom-6 lg:block" />
        <p className="font-heading text-xl">{planner.resultTitle}</p>
        <AnimatePresence mode="wait">
          {picked === 0 ? (
            <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 text-white/70">{planner.emptyHint}</motion.p>
          ) : (
            <motion.ul key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 space-y-3">
              <AnimatePresence initial={false}>
                {items.map((it) => (
                  <motion.li key={it} layout initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 14 }} transition={{ duration: 0.25 }} className="flex items-start gap-3 text-sm text-white/90">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold text-navy"><Check className="h-3 w-3" strokeWidth={3} /></span>{it}
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </AnimatePresence>
        {done && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-7">
            <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-navy transition-all hover:bg-gold-dark">Ζητήστε προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
