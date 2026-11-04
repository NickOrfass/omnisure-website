import { useEffect, useState } from "react";

// True only for devices with a real mouse-like pointer. Cursor-follow motion
// (parallax, tilt) is gated behind this: on touch devices it would never
// move anyway (no cursor to react to), but leaving an always-on transform
// wired up still forces elements onto their own compositing layer, which
// WebKit/Safari on mobile can render blurry.
export function useHoverPointer() {
  const [hasHoverPointer, setHasHoverPointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setHasHoverPointer(mq.matches);
    const onChange = (e) => setHasHoverPointer(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return hasHoverPointer;
}
