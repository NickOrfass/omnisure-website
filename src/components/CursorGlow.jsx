import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useHoverPointer } from "@/hooks/use-hover-pointer";

// A soft ambient glow that trails the cursor across the entire page (mounted
// once in Layout), so cursor-reactive motion isn't confined to individual
// components — pointer-events-none and low-opacity, so it never gets in the way.
export default function CursorGlow() {
  const hasHoverPointer = useHoverPointer();
  const x = useMotionValue(-9999);
  const y = useMotionValue(-9999);
  const springX = useSpring(x, { stiffness: 45, damping: 22, mass: 0.8 });
  const springY = useSpring(y, { stiffness: 45, damping: 22, mass: 0.8 });

  useEffect(() => {
    if (!hasHoverPointer) return;
    const onMove = (e) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [hasHoverPointer, x, y]);

  if (!hasHoverPointer) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 h-[560px] w-[560px] rounded-full"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        background: "radial-gradient(circle, rgba(230,168,63,0.16) 0%, rgba(230,168,63,0.05) 45%, rgba(230,168,63,0) 70%)",
      }}
    />
  );
}
