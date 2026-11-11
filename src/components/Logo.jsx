import { LOGO_URL } from "@/lib/brand";
import { cn } from "@/lib/utils";

export default function Logo({ className, variant = "light", withTagline = true }) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <img
        src={LOGO_URL}
        width={160}
        height={160}
        alt="Omnisure I.K.E. – Ασφαλιστικό Πρακτορείο Ελευσίνα"
        className={cn(
          "h-auto w-auto object-contain",
          variant === "light" ? "rounded-lg" : "rounded-lg bg-white/95 p-1.5"
        )}
        style={{ height: "clamp(3.75rem, 8vw, 5.5rem)" }}
      />
      <span className="text-3xl leading-none tracking-tight sm:text-4xl">
        <span className={cn("font-logo font-semibold", variant === "light" ? "text-navy" : "text-white")}>Omni</span>
        <span className={cn("font-logo italic font-bold", variant === "light" ? "text-gold" : "text-gold-light")}>sure</span>
      </span>
    </div>
  );
}