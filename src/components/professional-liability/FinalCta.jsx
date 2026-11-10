import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Τρία μεγάλα «περιγραμμένα» νούμερα για τα βήματα, με γραμμή που ζωγραφίζεται από πάνω, και ένα τελικό κουμπί που
// «τραβιέται» ελαφρά προς τον δείκτη του ποντικιού (magnetic).
function Magnetic({ children }) {
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className="inline-block"
      onMouseMove={(e) => { const r = ref.current.getBoundingClientRect(); x.set((e.clientX - (r.left + r.width / 2)) * 0.3); y.set((e.clientY - (r.top + r.height / 2)) * 0.45); }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

export default function FinalCta({ steps, cta }) {
  return (
    <div>
      <ol className="grid gap-8 md:grid-cols-3 md:gap-6">
        {steps.items.map((s, i) => (
          <li key={s.title} className="relative pt-6">
            <motion.span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gold" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay: i * 0.2 }} />
            <span aria-hidden="true" className="font-heading text-7xl leading-none sm:text-8xl" style={{ WebkitTextStroke: "1.5px #14305f", color: "transparent" }}>{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-3 font-heading text-xl text-navy">{s.title}</p>
            <p className="mt-2 text-sm text-steel">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="mx-auto mt-10 max-w-2xl border-l-2 border-gold pl-4 text-sm text-steel">{steps.note}</p>

      <div className="mx-auto mt-14 max-w-3xl text-center">
        <h2 className="text-3xl text-navy sm:text-4xl">{cta.h2}</h2>
        <p className="mt-4 text-steel">{cta.p}</p>
        <div className="mt-8">
          <Magnetic>
            <Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 font-semibold text-navy shadow-soft transition-colors hover:bg-gold-dark">{cta.button} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
          </Magnetic>
        </div>
      </div>
    </div>
  );
}
