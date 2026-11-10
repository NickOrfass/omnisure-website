import { Link } from "react-router-dom";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight, HeartPulse, ShieldCheck } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";

const FACES = ["#f3d2a8", "#e4b98b", "#c98f63", "#f0c9a0", "#d9a577"];
const SHIRTS = ["#2a5392", "#E8A020", "#14305f", "#2a5392", "#E8A020"];

// «Κάρτα υγείας» που γέρνει στις 3 διαστάσεις ακολουθώντας το ποντίκι, με γυαλιστερή αντανάκλαση και κάρτες-παροχές που αιωρούνται.
function HealthCard({ hero, live }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 140, damping: 16 });
  const sy = useSpring(my, { stiffness: 140, damping: 16 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [12, -12]);
  const shine = useTransform(sx, [-0.5, 0.5], ["20%", "80%"]);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };
  const spots = ["-left-2 -top-1 sm:-left-10 sm:-top-2", "-right-2 top-24 sm:-right-8", "-left-1 bottom-16 sm:-left-10", "right-0 -bottom-3 sm:-right-4"];

  return (
    <div className="relative mx-auto w-full max-w-[460px] py-8" style={{ perspective: 1100 }} onPointerMove={onMove} onPointerLeave={reset}>
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/25 blur-[80px]" />
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} animate={live ? { y: [0, -8, 0] } : undefined} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }} className="relative">
        <div className="relative aspect-[1.6/1] overflow-hidden rounded-[1.6rem] border border-white/25 bg-gradient-to-br from-[#2a5392] via-navy to-navy-dark p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.16) 50%, transparent 65%)", backgroundPositionX: shine, backgroundSize: "250% 100%" }} />
          <div className="relative flex items-start justify-between">
            <div>
              <p className="text-[0.65rem] font-semibold tracking-[0.22em] text-gold">OMNISURE</p>
              <p className="mt-1 font-heading text-xl leading-tight text-white sm:text-2xl">{hero.label}</p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-navy"><HeartPulse className="h-6 w-6" strokeWidth={2} /></span>
          </div>
          <svg viewBox="0 0 300 50" className="relative mt-4 h-10 w-full" aria-hidden="true">
            <path d="M0 28 H85 L98 28 L108 8 L124 46 L136 16 L146 28 H300" fill="none" stroke="white" strokeOpacity="0.2" strokeWidth="2" />
            <motion.path d="M0 28 H85 L98 28 L108 8 L124 46 L136 16 L146 28 H300" fill="none" stroke="#E8A020" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={live ? { pathLength: [0, 1, 1], opacity: [1, 1, 0] } : { pathLength: 1 }} transition={{ repeat: Infinity, duration: 3, times: [0, 0.65, 1], ease: "easeInOut" }} />
          </svg>
          <div className="relative mt-3 flex items-end justify-between">
            <div className="flex -space-x-3">
              {FACES.map((f, i) => (
                <motion.span key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1 }} className="relative flex h-10 w-10 items-end justify-center overflow-hidden rounded-full border-2 border-navy bg-white" style={{ backgroundColor: "#e8eef7" }}>
                  <span className="absolute bottom-0 h-4 w-8 rounded-t-full" style={{ background: SHIRTS[i] }} />
                  <span className="absolute top-1.5 h-4 w-4 rounded-full" style={{ background: f }} />
                </motion.span>
              ))}
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white"><ShieldCheck className="h-3.5 w-3.5 text-gold" />Η ομάδα σας</span>
          </div>
        </div>

        {hero.chips.map((c, i) => (
          <motion.span key={c} initial={{ opacity: 0, scale: 0.8 }} animate={live ? { opacity: 1, scale: 1, y: [0, i % 2 ? 8 : -8, 0] } : { opacity: 1, scale: 1 }} transition={{ opacity: { delay: 0.6 + i * 0.15 }, scale: { delay: 0.6 + i * 0.15 }, y: { repeat: Infinity, duration: 3.4 + i * 0.4, ease: "easeInOut", delay: i * 0.3 } }} style={{ transform: "translateZ(60px)" }} className={`absolute ${spots[i]} ${i > 1 ? "hidden sm:flex" : "flex"} items-center gap-2 rounded-full border border-gold/50 bg-white px-3.5 py-2 text-xs font-bold text-navy shadow-xl sm:text-sm`}>
            <span className="h-2 w-2 rounded-full bg-gold" />{c}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}

const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark";

export function CorpHero({ hero }) {
  const live = !useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-[#1c4278] pt-14 pb-14 text-white lg:pt-36 lg:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.18) 1.2px, transparent 1.2px)", backgroundSize: "30px 30px", maskImage: "radial-gradient(ellipse at 75% 40%, black, transparent 70%)", WebkitMaskImage: "radial-gradient(ellipse at 75% 40%, black, transparent 70%)" }} />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <SectionLabel>{hero.label}</SectionLabel>
          <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">{hero.h1}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/75">{hero.sub}</p>
          <p className="mt-4 max-w-xl border-l-2 border-gold pl-4 text-white/70">{hero.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className={cta}>Ζητήστε δωρεάν προσφορά <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#covers" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">{hero.cta2}</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <HealthCard hero={hero} live={live} />
        </motion.div>
      </div>
    </section>
  );
}
