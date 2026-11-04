import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useHoverPointer } from "@/hooks/use-hover-pointer";

// A light 3D tilt-toward-cursor wrapper. Kept subtle on purpose — a few
// degrees of rotation, springed — so it reads as "alive", not gimmicky.
export default function TiltCard({ children, className = "", ...props }) {
  const hasHoverPointer = useHoverPointer();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.5 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = (e) => {
    if (!hasHoverPointer) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={hasHoverPointer ? { rotateX, rotateY, transformPerspective: 800 } : undefined}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
