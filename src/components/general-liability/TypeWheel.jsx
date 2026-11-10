import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

// Επιλογέας (picker): οι επτά τύποι επιχειρήσεων γεμίζουν όλο το πλαίσιο. Μπορείτε να τους κυλήσετε με τον τροχό του
// ποντικιού ή το δάχτυλο, ή να πατήσετε μια γραμμή· η επιλεγμένη φωτίζεται. Αν δεν τον αγγίξετε, προχωρά μόνος του.
const SHOWN = 5;

export default function TypeWheel({ who }) {
  const reduce = useReducedMotion();
  const n = who.types.length;
  const [i, setI] = useState(1);
  const [paused, setPaused] = useState(false);
  const [row, setRow] = useState(64);
  const box = useRef(null);
  const sc = useRef(null);
  const lock = useRef(0);
  const drag = useRef(null);
  const [grab, setGrab] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setRow(el.clientHeight / SHOWN));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const goTo = useCallback((k, smooth = true) => {
    const el = sc.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    lock.current = Date.now() + (smooth ? 700 : 100);
    setI(k);
    el.scrollTo({ top: (k / (n - 1)) * max, behavior: smooth ? "smooth" : "auto" });
  }, [n]);

  const onScroll = () => {
    if (Date.now() < lock.current) return;
    const el = sc.current;
    const max = el.scrollHeight - el.clientHeight;
    if (max <= 0) return;
    setI(Math.round((el.scrollTop / max) * (n - 1)));
  };

  // Σύρσιμο με το ποντίκι (το δάχτυλο κυλά ήδη μόνο του)
  const down = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { y: e.clientY, top: sc.current.scrollTop, moved: false };
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const dy = e.clientY - d.y;
    if (!d.moved && Math.abs(dy) > 5) { d.moved = true; setGrab(true); setPaused(true); sc.current.setPointerCapture(e.pointerId); }
    if (d.moved) { lock.current = 0; sc.current.scrollTop = d.top - dy; }
  };
  const up = () => {
    const d = drag.current;
    drag.current = null;
    if (d?.moved) { clicked.current = true; setGrab(false); setTimeout(() => { drag.current = null; }, 0); goTo(i); }
  };
  const clicked = useRef(false);

  useEffect(() => {
    if (reduce || paused) return;
    const id = setTimeout(() => goTo((i + 1) % n), 2400);
    return () => clearTimeout(id);
  }, [i, paused, reduce, n, goTo]);

  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
      <div ref={box} className="relative min-h-[18rem] overflow-hidden rounded-3xl bg-navy shadow-soft-lg" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onTouchStart={() => setPaused(true)} onWheel={() => setPaused(true)}>
        <div ref={sc} onScroll={onScroll} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClickCapture={(e) => { if (clicked.current) { e.stopPropagation(); e.preventDefault(); clicked.current = false; } }} className={cn("select-none", grab ? "cursor-grabbing" : "cursor-grab") + " absolute inset-0 overflow-y-auto overscroll-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"} role="listbox" aria-label={who.label}>
          <div className="relative" style={{ height: `${row * n}px` }}>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-3 rounded-2xl border border-gold/70 bg-white/10 transition-transform duration-300 ease-out" style={{ height: `${row - 8}px`, top: 4, transform: `translateY(${i * row}px)` }} />
            <ul className="relative">
              {who.types.map((t, k) => {
                const Icon = iconFor(t.icon);
                const d = Math.abs(k - i);
                return (
                  <li key={t.label} style={{ height: `${row}px` }}>
                    <button type="button" role="option" aria-selected={k === i} onClick={() => { setPaused(true); goTo(k); }} className={cn("flex h-full w-full items-center gap-4 px-7 text-left transition-all duration-300", k === i ? "text-white" : "text-white/60")} style={{ opacity: Math.max(0.45, 1 - d * 0.15) }}>
                      <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors", k === i ? "bg-gold text-navy" : "bg-white/10 text-gold")}><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
                      <span className={cn("font-heading leading-tight transition-all", k === i ? "text-xl sm:text-2xl" : "text-base sm:text-lg")}>{t.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-center">
        <p className="text-steel">{who.compare}</p>
        <p className="mt-6 text-xs font-semibold tracking-[0.16em] text-gold-dark">{who.recordTitle.toUpperCase()}</p>
        <ul className="mt-3 border-t border-navy/15">
          {who.record.map((r) => {
            const I = iconFor(r.icon);
            return (
              <li key={r.text} className="flex items-center gap-3 border-b border-navy/15 py-3 font-medium text-navy"><I className="h-5 w-5 shrink-0 text-gold-dark" strokeWidth={1.75} />{r.text}</li>
            );
          })}
        </ul>
        <p className="mt-4 border-l-2 border-gold pl-4 text-sm text-steel">{who.recordNote}</p>
      </div>
    </div>
  );
}

