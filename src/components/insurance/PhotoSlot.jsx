import { useState } from "react";
import { Home } from "lucide-react";
import { cn } from "@/lib/utils";

// Εικόνα με ασφαλή εναλλακτική: πρώτα η κύρια, μετά η εφεδρική, και τέλος ένα κομψό placeholder.
export default function PhotoSlot({ src, fallbackSrc, alt, width, height, priority = false, className = "" }) {
  const sources = [src, fallbackSrc].filter(Boolean);
  const [index, setIndex] = useState(0);

  if (index >= sources.length) {
    return (
      <div role="img" aria-label={alt} style={{ aspectRatio: `${width} / ${height}` }} className={cn("flex items-center justify-center bg-gradient-to-br from-navy to-navy/80 text-gold/60", className)}>
        <Home className="h-14 w-14" strokeWidth={1.25} />
      </div>
    );
  }
  return (
    <img
      src={sources[index]}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      {...(priority ? { fetchpriority: "high" } : {})}
      decoding="async"
      onError={() => setIndex((i) => i + 1)}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
