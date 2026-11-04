import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

// Κάθετη διαδρομή: η χρυσή γραμμή γεμίζει καθώς κάνετε scroll και κάθε βήμα «ανάβει» όταν φτάνει σε αυτό.
// Σε μεγάλες οθόνες οι κάρτες εναλλάσσονται αριστερά/δεξιά της γραμμής.
export default function StepsTimeline({ items }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <ol ref={ref} className="relative mx-auto max-w-4xl">
      <span aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-0.5 -translate-x-1/2 bg-navy/10 lg:left-1/2" />
      <motion.span aria-hidden="true" style={{ scaleY: fill, originY: 0 }} className="absolute bottom-6 left-6 top-6 w-0.5 -translate-x-1/2 bg-gold lg:left-1/2" />

      {items.map((s, i) => {
        const right = i % 2 === 1;
        return (
          <li key={s.title} className="relative pb-10 pl-16 last:pb-0 lg:grid lg:grid-cols-2 lg:gap-24 lg:pl-0">
            <span className="absolute left-6 top-6 z-10 -translate-x-1/2 lg:left-1/2">
              <motion.span
                initial={{ scale: 0.6, backgroundColor: "#14305f", color: "#E8A020" }}
                whileInView={{ scale: 1, backgroundColor: "#E8A020", color: "#14305f" }}
                viewport={{ once: true, margin: "-35% 0px -35% 0px" }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="flex h-12 w-12 items-center justify-center rounded-full font-heading text-xl shadow-soft-lg ring-8 ring-canvas"
              >
                {i + 1}
              </motion.span>
            </span>

            <motion.div
              initial={{ opacity: 0, x: right ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55 }}
              className={cn("rounded-3xl border border-border bg-white p-6 shadow-soft transition-all duration-300 hover:border-gold/60 hover:shadow-soft-lg sm:p-8", right ? "lg:col-start-2" : "lg:col-start-1")}
            >
              <p className="text-xs font-semibold tracking-[0.18em] text-gold-dark">ΒΗΜΑ {i + 1}</p>
              <h3 className="mt-2 text-2xl text-navy">{s.title}</h3>
              <p className="mt-3 text-steel">{s.text}</p>
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}
