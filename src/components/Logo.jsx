import { LOGO_URL } from "@/lib/brand";
import { cn } from "@/lib/utils";

// Το «O» είναι το σήμα με τη ζώνη ασφαλείας· το υπόλοιπο όνομα είναι κείμενο, με τη λεζάντα από κάτω δεξιά.
export default function Logo({ className, variant = "light" }) {
  const dark = variant !== "light";
  return (
    <div role="img" aria-label="Omnisure I.K.E. Insurance Agency – Ασφαλιστικό Πρακτορείο Ελευσίνα" className={cn("inline-flex flex-col items-start", className)}>
      <span aria-hidden="true" className="flex items-end text-4xl leading-none sm:text-5xl">
        <img src={LOGO_URL} width={177} height={150} alt="" className="mr-[0.04em] w-auto object-contain" style={{ height: "0.98em", marginBottom: "-0.02em" }} />
        <span className="font-logo font-semibold tracking-tight">
          <span className={dark ? "text-white" : "text-navy"}>mni</span>
          <span className={cn("italic font-bold", dark ? "text-gold-light" : "text-[#D18C08]")}>sure</span>
        </span>
      </span>
      <span aria-hidden="true" className={cn("mt-1 self-end text-[0.6rem] font-semibold uppercase leading-none tracking-[0.34em] sm:text-[0.7rem]", dark ? "text-white/85" : "text-navy/80")}>
        Insurance Agency
      </span>
    </div>
  );
}
