import { useRef } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useHoverPointer } from "@/hooks/use-hover-pointer";
import { cn } from "@/lib/utils";
import { AUDIENCES } from "./audience";

const EASE = [0.22, 1, 0.36, 1];

function Words({ children, delay = 0, className = "" }) {
  return children.split(" ").map((w, i) => (
    <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: delay + i * 0.09, ease: EASE }}
        className={cn("inline-block", className)}
      >
        {w}&nbsp;
      </motion.span>
    </span>
  ));
}

export default function HeroV2({ audience, setAudience }) {
  const current = AUDIENCES[audience];
  const reduce = useReducedMotion();

  const hasHoverPointer = useHoverPointer();
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 50, damping: 20, mass: 0.6 });
  const bgX = useTransform(sx, [-1, 1], [14, -14]);
  const bgY = useTransform(sy, [-1, 1], [10, -10]);
  const glowX = useTransform(sx, [-1, 1], [-40, 40]);

  const onMove = (e) => {
    if (!hasHoverPointer || reduce) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <section ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="relative isolate flex min-h-[660px] items-center overflow-hidden bg-navy lg:min-h-[calc(100vh-6rem)]">
      <motion.div style={hasHoverPointer && !reduce ? { x: bgX, y: bgY } : undefined} className="absolute -inset-6">
        <AnimatePresence initial={false}>
          <motion.div key={audience} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }} className="absolute inset-0">
            <motion.div initial={{ scale: reduce ? 1 : 1.14 }} animate={{ scale: 1 }} transition={{ duration: 16, ease: "easeOut" }} className="h-full w-full">
              <Image src={current.photo} alt={current.photoAlt} fetchpriority="high" decoding="async" className={cn("h-full w-full", current.photoPos)} fittingType="fill" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-navy/20" />

      {!reduce && (
        <motion.div
          style={{ x: glowX }}
          animate={{ y: [0, -30, 0], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-40 left-[8%] h-[480px] w-[480px] rounded-full bg-gold/30 blur-[120px]"
        />
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 py-24 lg:px-8">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} role="group" aria-label="Επιλέξτε κοινό" className="relative inline-flex rounded-full border border-white/30 bg-white/10 p-1 backdrop-blur">
            {Object.entries(AUDIENCES).map(([key, a]) => (
              <button key={key} type="button" aria-pressed={audience === key} onClick={() => setAudience(key)} className={cn("relative rounded-full px-5 py-2 text-sm font-semibold transition-colors", audience === key ? "text-navy" : "text-white/85 hover:text-white")}>
                {audience === key && <motion.span layoutId="aud-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-white" />}
                <span className="relative">{a.label}</span>
              </button>
            ))}
          </motion.div>

          <h1 className="mt-8 text-5xl leading-[1.04] text-white sm:text-6xl lg:text-[5.25rem]">
            <Words delay={0.15}>Τι θέλετε να</Words>
            <br />
            <span className="relative inline-block">
              <Words delay={0.4} className="italic text-gold">προστατεύσετε;</Words>
              <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: 1.1, ease: EASE }} style={{ originX: 0 }} className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gold/70" />
            </span>
          </h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.8, ease: EASE }} className="mt-6 max-w-lg text-lg text-white/80">
            Νέα δεδομένα στην ασφάλιση. Διαλέξτε και ξεκινήστε.
          </motion.p>

          <AnimatePresence mode="wait">
            <motion.div key={audience} initial="hide" animate="show" exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }} variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.9 } } }} className="mt-9 flex flex-wrap gap-2.5">
              {current.choices.map((c) => (
                <motion.div key={c} variants={{ hide: { opacity: 0, y: 14, scale: 0.94 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE } } }}>
                  <Link to={{ Αυτοκίνητο: "/car-insurance", Σπίτι: "/home-insurance", Υγεία: "/health-insurance", "Παιδικά νοσοκομειακά προγράμματα": "/child-health-insurance", Ζωή: "/life-insurance", Αποταμίευση: "/savings-plan", Ταξίδι: "/travel-insurance", Ατύχημα: "/personal-accident-insurance", Σκάφος: "/boat-insurance", Κατοικίδιο: "/pet-insurance", "Ασφάλιση αλλοδαπών": "/foreigners-insurance", "Ακίνητη Περιουσία": "/business-property-insurance", "Επαγγελματική Ευθύνη": "/professional-liability", "Αστική Ευθύνη": "/general-liability", "Ευθύνη Εργοδότη": "/employer-liability", Cyber: "/cyber-insurance", "Εταιρική Υγεία": "/corporate-health-insurance", "Επαγγελματικό Όχημα": "/commercial-vehicle-insurance" }[c] ?? "/contact"} className="block rounded-full border border-white/35 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-navy">{c}</Link>
                </motion.div>
              ))}
              {current.more && (
                <motion.div variants={{ hide: { opacity: 0, y: 14, scale: 0.94 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE } } }}>
                  <Link to={current.path} className="group flex items-center gap-1.5 rounded-full border border-gold bg-gold/15 px-5 py-2.5 text-sm font-semibold text-gold-light backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-gold hover:text-navy">{current.more} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></Link>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.4, ease: EASE }} className="relative mt-11 inline-block">
            {!reduce && <motion.span aria-hidden="true" initial={{ scale: 1, opacity: 0 }} animate={{ scale: [1, 1.12, 1.22], opacity: [0, 0.35, 0] }} transition={{ duration: 2.6, times: [0, 0.25, 1], repeat: Infinity, ease: "easeOut", delay: 2.4, repeatDelay: 0.4 }} className="pointer-events-none absolute inset-0 rounded-full bg-gold" />}
            <Link to="/contact" className="group relative inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-semibold text-navy shadow-soft transition-all hover:-translate-y-0.5 hover:bg-gold-dark">
              Ζητήστε Προσφορά
              <motion.span animate={reduce ? undefined : { x: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}><ArrowRight className="h-5 w-5" /></motion.span>
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div animate={reduce ? undefined : { y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/60">
        <ChevronDown className="h-6 w-6" />
      </motion.div>
    </section>
  );
}
