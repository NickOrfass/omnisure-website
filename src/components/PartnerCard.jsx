import { useState } from "react";
import { cn } from "@/lib/utils";

export default function PartnerCard({ name, logo, className }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-2xl border border-border px-4 transition-all duration-300 hover:border-gold/40 hover:shadow-soft",
        className
      )}
    >
      {logo && !failed ? (
        <img src={logo} alt={`Λογότυπο ${name}`} draggable={false} loading="lazy" decoding="async" onError={() => setFailed(true)} className="max-h-14 w-auto max-w-full object-contain mix-blend-multiply" />
      ) : (
        <span className="text-center font-heading text-lg text-navy/70 transition-colors hover:text-navy">{name}</span>
      )}
    </div>
  );
}
