import { useState } from "react";
import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";
import { iconFor } from "@/components/insurance/icons";
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";

const FACE = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };

function RiskCard({ item, delay }) {
  const [flipped, setFlipped] = useState(false);
  const Icon = iconFor(item.icon);

  return (
    <Reveal delay={delay}>
      <button type="button" aria-pressed={flipped} onClick={() => setFlipped((f) => !f)} className="block h-64 w-full text-left [perspective:1000px]">
        <motion.div animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} style={{ transformStyle: "preserve-3d" }} className="relative h-full w-full">
          <div style={FACE} className="absolute inset-0 flex flex-col rounded-3xl border border-border bg-white p-6 shadow-soft transition-colors hover:border-gold/60">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
            <h3 className="mt-4 text-xl leading-snug text-navy">{item.title}</h3>
            <p className="mt-2 flex-1 text-sm text-steel">{item.front}</p>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-dark"><RotateCw className="h-3.5 w-3.5" /> Τι να ελέγξετε</span>
          </div>
          <div style={{ ...FACE, transform: "rotateY(180deg)" }} className={cn("absolute inset-0 flex flex-col justify-center rounded-3xl bg-navy p-6 text-white shadow-soft-lg")}>
            <p className="text-xs font-semibold tracking-[0.16em] text-gold">ΝΑ ΠΡΟΣΕΞΕΤΕ</p>
            <p className="mt-3 text-lg leading-snug">{item.back}</p>
          </div>
        </motion.div>
      </button>
    </Reveal>
  );
}

export default function RiskFlipGrid({ risks }) {
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {risks.items.map((r, i) => <RiskCard key={r.id} item={r} delay={i * 0.06} />)}
      </div>
      <Reveal delay={0.1}>
        <div className="mt-8 rounded-3xl bg-navy p-6 text-white shadow-soft-lg sm:p-8">
          <p className="font-heading text-xl">{risks.extrasTitle}</p>
          <ul className="mt-4 grid gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
            {risks.extras.map((e) => <li key={e} className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-center text-sm font-semibold sm:text-left">{e}</li>)}
          </ul>
          <p className="mt-3 text-sm text-white/70">{risks.extrasNote}</p>
        </div>
      </Reveal>
    </>
  );
}
