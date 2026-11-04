import { upperNoTones } from "@/lib/utils";

export default function SectionLabel({ children, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-gold ${className}`}>
      <span className="h-px w-8 bg-gold" />
      {typeof children === "string" ? upperNoTones(children) : children}
    </span>
  );
}
