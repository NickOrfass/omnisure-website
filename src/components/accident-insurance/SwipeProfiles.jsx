import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Target } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Μέθοδος: τράπουλα που σέρνεται (drag). Τραβήξτε την πάνω κάρτα στο πλάι ή χρησιμοποιήστε τα βελάκια.
export default function SwipeProfiles({ choose }) {
  const n = choose.profiles.length;
  const [top, setTop] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (d) => { setDir(d); setTop((t) => (t + d + n) % n); };
  const order = [0, 1, 2].map((k) => (top + k) % n);

  return (
    <div>
      <p className="mb-5 text-xs font-semibold tracking-[0.18em] text-steel">{choose.pick.toUpperCase()}</p>
      <div className="relative mx-auto h-[340px] max-w-md sm:h-[320px]">
        {[...order].reverse().map((idx) => {
          const p = choose.profiles[idx];
          const depth = order.indexOf(idx);
          const Icon = iconFor(p.icon);
          const isTop = depth === 0;
          return (
            <motion.div
              key={p.id}
              drag={isTop ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.7}
              onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 90) go(info.offset.x < 0 ? 1 : -1); }}
              initial={false}
              animate={{ y: depth * 16, scale: 1 - depth * 0.05, opacity: depth > 2 ? 0 : 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              style={{ zIndex: n - depth, touchAction: "pan-y" }}
              className={cn("absolute inset-0 flex cursor-grab flex-col rounded-[1.75rem] p-6 shadow-soft-lg active:cursor-grabbing", isTop ? "bg-gold text-navy" : "bg-navy text-white")}
            >
              <span className="flex items-center gap-3">
                <span className={cn("flex h-12 w-12 items-center justify-center rounded-2xl", isTop ? "bg-navy text-gold" : "bg-white/10 text-gold")}><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
                <span className="font-heading text-xl leading-tight">{p.label}</span>
              </span>
              {isTop && (
                <motion.span key={p.id + "t"} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="mt-4 flex flex-1 flex-col">
                  <span className="text-[0.95rem] leading-snug">{p.text}</span>
                  <span className="mt-auto flex flex-wrap items-center gap-2 pt-3 text-xs font-semibold"><Target className="h-4 w-4" />{choose.focusLabel}:
                    {p.focus.map((f) => <span key={f} className="rounded-full bg-navy px-3 py-1 text-gold">{f}</span>)}
                  </span>
                </motion.span>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-10 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(-1)} aria-label="Προηγούμενο προφίλ" className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/20 text-navy transition-colors hover:border-gold hover:bg-gold-light"><ChevronLeft className="h-5 w-5" /></button>
        <div className="flex gap-1.5" aria-hidden="true">{choose.profiles.map((_, i) => <span key={i} className={cn("h-1.5 rounded-full transition-all", i === top ? "w-6 bg-gold" : "w-1.5 bg-navy/20")} />)}</div>
        <button type="button" onClick={() => go(1)} aria-label="Επόμενο προφίλ" className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/20 text-navy transition-colors hover:border-gold hover:bg-gold-light"><ChevronRight className="h-5 w-5" /></button>
      </div>
      <p className="mt-6 text-center text-sm text-steel">{choose.caution}</p>
    </div>
  );
}
