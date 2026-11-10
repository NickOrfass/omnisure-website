import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, ShieldCheck } from "lucide-react";
import { Image } from "@/components/ui/image";
import SectionLabel from "@/components/SectionLabel";
import { useHoverPointer } from "@/hooks/use-hover-pointer";

const HERO_ALTS = ["Ασφάλεια σπιτιού Ελευσίνα – σύγχρονη κατοικία το βράδυ, Omnisure ασφαλιστικό πρακτορείο", "Ασφαλιστικό πρακτορείο Ελευσίνα Omnisure – χαρούμενη οικογένεια στο σπίτι της, ασφάλειες ιδιωτών", "Ασφαλιστικό πρακτορείο Ελευσίνα Omnisure – ασφάλειες επιχειρήσεων, σύγχρονο εταιρικό κτίριο", "Αποζημιώσεις ασφαλιστικό πρακτορείο Ελευσίνα – Omnisure δίπλα σας μετά από ζημιά, ήρεμο τοπίο με λίμνη"];

const HERO_IMAGES = [
  "/images/home/house-night.webp",
  "/images/home/asfalistiko-praktoreio-elefsina-oikogeneia.webp",
  "/images/home/asfalistiko-praktoreio-elefsina-epicheirisis.webp",
  "/images/home/calm-lake.webp",
];

export default function Hero() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % HERO_IMAGES.length), 5000);
    return () => clearInterval(id);
  }, []);

  // Subtle cursor parallax across the whole hero — background drifts one way, text the other.
  // Only wired up on devices with a real mouse (see useHoverPointer for why).
  const hasHoverPointer = useHoverPointer();
  const sectionRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.6 });
  const springY = useSpring(my, { stiffness: 60, damping: 20, mass: 0.6 });
  const bgX = useTransform(springX, [-1, 1], [10, -10]);
  const bgY = useTransform(springY, [-1, 1], [10, -10]);
  const textX = useTransform(springX, [-1, 1], [-6, 6]);
  const textY = useTransform(springY, [-1, 1], [-6, 6]);

  const handleMouseMove = (e) => {
    if (!hasHoverPointer) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };
  const handleMouseLeave = () => { mx.set(0); my.set(0); };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative isolate flex min-h-[calc(100vh-5rem)] items-end overflow-hidden bg-navy sm:min-h-[calc(100vh-6rem)]"
    >
      <motion.div style={hasHoverPointer ? { x: bgX, y: bgY } : undefined} className="absolute -inset-4">
        <AnimatePresence initial={false}>
          <motion.div
            key={slide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0"
          >
            <Image src={HERO_IMAGES[slide]} alt={HERO_ALTS[slide]} className="h-full w-full" fittingType="fill" />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/15 to-transparent" />

      <motion.div style={hasHoverPointer ? { x: textX, y: textY } : undefined} className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-24 pt-40 lg:px-8 lg:pb-32">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="max-w-2xl">
          <SectionLabel>Omnisure Ασφαλιστικό Γραφείο</SectionLabel>
          <h1 className="mt-6 text-balance text-4xl leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Νέα δεδομένα στην Ασφάλιση.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            Διαμορφώνουμε ένα ασφαλέστερο μέλλον, με καινοτόμες ιδέες, κοινωνική ευθύνη και σεβασμό στον άνθρωπο.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy shadow-soft transition-all hover:-translate-y-0.5 hover:bg-gold-dark">
              Ζητήστε Προσφορά <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/insurance-solutions" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition-all hover:bg-white hover:text-navy">
              Δείτε τις Λύσεις
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-white/85">
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold" /> Εξατομικευμένη Συμβουλευτική</span>
            <span className="hidden h-4 w-px bg-white/25 sm:block" />
            <span>Πολλαπλές Λύσεις</span>
            <span className="hidden h-4 w-px bg-white/25 sm:block" />
            <span>Υποστήριξη Αποζημιώσεων</span>
            <span className="hidden h-4 w-px bg-white/25 sm:block" />
            <span>Αφοσιωμένη Εξυπηρέτηση</span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/60"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.div>
    </section>
  );
}
