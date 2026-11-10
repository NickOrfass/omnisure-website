import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ChevronsLeftRight, CircleCheck, CircleHelp } from "lucide-react";

// Μέθοδος: συγκριτής με λαβή. Δύο ενδεικτικές προσφορές η μία πάνω στην άλλη και μια λαβή που τη σέρνετε για να
// δείτε πού διαφέρουν οι όροι, ακόμη κι αν η τιμή θυμίζει την ίδια. Χωρίς πραγματικά ποσά.
function Layer({ offer, label, texts, price, dark, right }) {
  return (
    <div className={`absolute inset-0 flex flex-col p-5 sm:p-7 ${dark ? "bg-navy text-white" : "bg-gold-light text-navy"} ${right ? "items-end text-right" : "items-start text-left"}`}>
      <div className={`flex items-center gap-3 ${right ? "flex-row-reverse" : ""}`}>
        <p className="font-heading text-xl">{label}</p>
        <span className={`rounded-lg px-3 py-1.5 text-xs font-bold tracking-[0.14em] ${dark ? "bg-white/10 text-gold" : "bg-navy text-gold"}`}>{price.toUpperCase()}</span>
      </div>
      <ul className="mt-5 flex w-full flex-1 flex-col justify-between gap-2.5">
        {offer.rows.map((r) => {
          const ok = r.v === "ok";
          const Icon = ok ? CircleCheck : CircleHelp;
          return (
            <li key={r.k} className={`flex flex-col gap-0.5 rounded-xl px-4 py-2.5 ${right ? "items-end" : "items-start"} ${dark ? "bg-white/10" : "bg-white/70"}`}>
              <span className="text-sm font-semibold sm:text-[0.95rem]">{r.k}</span>
              <span className={`flex items-center gap-1.5 text-xs font-semibold ${right ? "flex-row-reverse" : ""} ${ok ? (dark ? "text-gold" : "text-navy") : dark ? "text-white/60" : "text-gold-dark"}`}>
                <Icon className="h-4 w-4 shrink-0" />{ok ? texts.ok : texts.check}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function OfferCompare({ offers }) {
  const box = useRef(null);
  const pos = useMotionValue(50);
  const clip = useMotionTemplate`inset(0 0 0 ${pos}%)`;
  const left = useMotionTemplate`${pos}%`;
  const [drag, setDrag] = useState(false);

  const set = (clientX) => {
    const r = box.current.getBoundingClientRect();
    pos.set(Math.min(95, Math.max(5, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-steel">{offers.hint}</p>
      <div
        ref={box}
        className="relative h-[21rem] touch-pan-y select-none overflow-hidden rounded-3xl shadow-soft-lg sm:h-[20.5rem]"
        onPointerDown={(e) => { setDrag(true); e.currentTarget.setPointerCapture(e.pointerId); set(e.clientX); }}
        onPointerMove={(e) => { if (drag) set(e.clientX); }}
        onPointerUp={() => setDrag(false)}
        onPointerCancel={() => setDrag(false)}
      >
        <Layer offer={offers.a} label={offers.a.label} texts={offers} price={offers.price} dark />
        <motion.div className="absolute inset-0" style={{ clipPath: clip, WebkitClipPath: clip }}>
          <Layer offer={offers.b} label={offers.b.label} texts={offers} price={offers.price} right />
        </motion.div>

        <motion.div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left }}>
          <button
            type="button"
            role="slider"
            aria-label={offers.hint}
            aria-valuemin={5}
            aria-valuemax={95}
            onKeyDown={(e) => { if (e.key === "ArrowLeft") pos.set(Math.max(5, pos.get() - 5)); if (e.key === "ArrowRight") pos.set(Math.min(95, pos.get() + 5)); }}
            className="pointer-events-auto absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-4 border-white bg-gold text-navy shadow-soft-lg outline-none focus-visible:ring-4 focus-visible:ring-navy/40"
          >
            <ChevronsLeftRight className="h-5 w-5" />
          </button>
        </motion.div>
      </div>
      <p className="mt-3 text-xs text-steel">{offers.note}</p>
    </div>
  );
}
