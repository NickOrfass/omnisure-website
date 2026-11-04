import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

// Ενδεικτική συζήτηση που εμφανίζεται μήνυμα-μήνυμα, με «πληκτρολογεί…» και επανάληψη. Δεν είναι πραγματικό chat.
export default function ChatDemo({ chat }) {
  const reduce = useReducedMotion();
  const total = chat.script.length;
  const [shown, setShown] = useState(reduce ? total : 0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (reduce) return;
    let t1, t2;
    if (shown >= total) {
      t1 = setTimeout(() => setShown(0), 4500);
    } else {
      setTyping(true);
      t1 = setTimeout(() => { setTyping(false); setShown((s) => s + 1); }, shown === 0 ? 900 : 1500);
    }
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [shown, total, reduce]);

  const next = chat.script[shown];

  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-border bg-white shadow-soft-lg" role="img" aria-label={`${chat.demoLabel}: ${chat.script.map((m) => m.text).join(" ")}`}>
      <div className="flex items-center gap-3 bg-navy px-5 py-4 text-white">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-heading text-lg text-navy">O</span>
        <div><p className="font-semibold leading-tight">Omnisure</p><p className="text-xs text-white/65">{chat.demoLabel}</p></div>
      </div>
      <div aria-hidden="true" className="flex h-[360px] flex-col justify-end gap-3 overflow-hidden bg-canvas p-5">
        <AnimatePresence initial={false}>
          {chat.script.slice(0, shown).map((m, i) => (
            <motion.div key={i} layout initial={{ opacity: 0, y: 16, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 24 }} className={cn("max-w-[85%] rounded-2xl px-4 py-2.5 text-sm", m.from === "us" ? "self-start rounded-bl-md bg-white text-navy shadow-soft" : "self-end rounded-br-md bg-navy text-white")}>{m.text}</motion.div>
          ))}
          {typing && next && (
            <motion.div key="typing" layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={cn("flex gap-1 rounded-2xl px-4 py-3", next.from === "us" ? "self-start rounded-bl-md bg-white shadow-soft" : "self-end rounded-br-md bg-navy")}>
              {[0, 1, 2].map((d) => <motion.span key={d} className={cn("h-2 w-2 rounded-full", next.from === "us" ? "bg-navy/40" : "bg-white/60")} animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }} />)}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
