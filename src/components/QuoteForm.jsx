import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { CONTACT_REASONS } from "@/lib/brand";

const schema = z.object({
  firstName: z.string().min(1, "Το όνομα είναι υποχρεωτικό"),
  lastName: z.string().min(1, "Το επώνυμο είναι υποχρεωτικό"),
  phone: z.string().min(6, "Έγκυρο τηλέφωνο απαιτείται"),
  email: z.string().email("Έγκυρο email απαιτείται"),
  reason: z.string().min(1, "Παρακαλώ επιλέξτε λόγο"),
  contactMethod: z.string().min(1, "Παρακαλώ επιλέξτε προτίμηση"),
  message: z.string().optional(),
  consent: z.literal(true, { errorMap: () => ({ message: "Παρακαλώ αποδεχτείτε την Πολιτική Απορρήτου" }) }),
});

const CONTACT_METHODS = ["Τηλέφωνο", "Email", "WhatsApp"];

export default function QuoteForm({ compact = false }) {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { contactMethod: "Τηλέφωνο" },
  });

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 900));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-gold/30 bg-white p-10 text-center shadow-soft">
        <CheckCircle2 className="h-14 w-14 text-gold" />
        <h3 className="mt-5 text-2xl text-navy">Ευχαριστούμε για το αίτημά σας</h3>
        <p className="mt-2 max-w-md text-steel">Το αίτημά σας παραλήφθηκε. Ένας εξειδικευμένος σύμβουλος από την ομάδα μας θα επικοινωνήσει μαζί σας άμεσα με εξατομικευμένες επιλογές.</p>
        <button onClick={() => setSubmitted(false)} className="mt-6 text-sm font-semibold text-navy underline underline-offset-2">Υποβολή νέου αιτήματος</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="h-full space-y-4">
      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <Field label="Όνομα" error={errors.firstName}><Input {...register("firstName")} placeholder="Το όνομά σας" /></Field>
        <Field label="Επώνυμο" error={errors.lastName}><Input {...register("lastName")} placeholder="Το επώνυμό σας" /></Field>
      </div>
      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <Field label="Τηλέφωνο" error={errors.phone}><Input type="tel" {...register("phone")} placeholder="+30 ..." /></Field>
        <Field label="Email" error={errors.email}><Input type="email" {...register("email")} placeholder="you@email.com" /></Field>
      </div>
      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <Field label="Λόγος Επικοινωνίας" error={errors.reason}>
          <select {...register("reason")} className="h-11 w-full rounded-md border border-input bg-white px-3 text-sm text-ink focus:border-gold focus:outline-none">
            <option value="">Επιλέξτε λόγο</option>
            {CONTACT_REASONS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </Field>
        <Field label="Προτιμώμενος Τρόπος Επικοινωνίας" error={errors.contactMethod}>
          <select {...register("contactMethod")} className="h-11 w-full rounded-md border border-input bg-white px-3 text-sm text-ink focus:border-gold focus:outline-none">
            {CONTACT_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </Field>
      </div>
      <Field label="Μήνυμα" error={errors.message}><Textarea {...register("message")} rows={compact ? 3 : 4} placeholder="Πείτε μας τι θα θέλατε να ασφαλίσετε..." /></Field>
      <label className="flex items-start gap-3 text-sm text-steel">
        <input type="checkbox" {...register("consent")} className="mt-0.5 h-4 w-4 rounded border-input accent-gold" />
        <span>Συμφωνώ με την <a href="/privacy-policy" className="font-semibold text-navy underline">Πολιτική Απορρήτου</a> και συναινώ να επικοινωνήσετε μαζί μου σχετικά με το αίτημά μου.</span>
      </label>
      {errors.consent && <p className="text-sm text-destructive">{errors.consent.message}</p>}
      <button type="submit" disabled={isSubmitting} className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark disabled:opacity-70">
        {isSubmitting ? <><Loader2 className="h-5 w-5 animate-spin" /> Αποστολή...</> : <>Ζητήστε να σας καλέσουμε <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" /></>}
      </button>
      <p className="text-center text-sm text-steel">Χωρίς υποχρέωση. Η ομάδα μας θα επικοινωνήσει μαζί σας σύντομα.</p>
    </form>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <Label className="mb-1.5 block text-sm font-medium text-navy">{label}</Label>
      {children}
      {error && <p className="mt-1 text-sm text-destructive">{error.message}</p>}
    </div>
  );
}