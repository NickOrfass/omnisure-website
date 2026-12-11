import { useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { sendQuote } from "@/lib/send-quote";
import { BUSINESS_INSURANCE, CONTACT, PERSONAL_INSURANCE } from "@/lib/brand";

const field = "h-11 w-full rounded-xl border border-white/60 bg-white px-4 text-sm text-navy placeholder:text-steel focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/30";

const TOPICS = [
  { label: "Ιδιώτες", items: PERSONAL_INSURANCE },
  { label: "Επιχειρήσεις", items: BUSINESS_INSURANCE },
];
const ALL_TOPICS = [...PERSONAL_INSURANCE, ...BUSINESS_INSURANCE];

// Σύντομη φόρμα μέσα στο πάνελ προσφοράς: λίγα πεδία, ενώ το θέμα προεπιλέγεται από τη σελίδα και ο χρήστης μπορεί να το αλλάξει.
export default function MiniQuoteForm({ button, claim = false }) {
  const { pathname } = useLocation();
  const [status, setStatus] = useState("idle");
  const current = ALL_TOPICS.find((t) => "/" + t.slug === pathname.replace(/\/$/, ""))?.title ?? "";

  const onSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    try {
      await sendQuote({ ...data, page: pathname, subject: (claim ? "Αίτημα αποζημίωσης: " : "Αίτημα προσφοράς: ") + data.topic });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="mt-6 flex items-start gap-3 rounded-2xl bg-white p-5">
        <CheckCircle2 className="h-7 w-7 shrink-0 text-gold-dark" />
        <p className="text-sm text-navy"><span className="block font-heading text-lg">Ευχαριστούμε!</span>Λάβαμε το αίτημά σας και θα επικοινωνήσουμε μαζί σας.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-5 space-y-2.5">
      <select key={pathname} name="topic" required defaultValue={current} aria-label={claim ? "Είδος ασφάλισης" : "Θέμα"} className={field}>
        <option value="" disabled>{claim ? "Είδος ασφάλισης" : "Θέμα"}</option>
        {TOPICS.map((g) => (
          <optgroup key={g.label} label={g.label}>
            {g.items.map((t) => <option key={t.slug} value={t.title}>{t.title}</option>)}
          </optgroup>
        ))}
        <option value="Άλλο">Άλλο</option>
      </select>
      <input name="name" required autoComplete="name" aria-label="Ονοματεπώνυμο" placeholder="Ονοματεπώνυμο" className={field} />
      <input name="phone" type="tel" required minLength={6} autoComplete="tel" aria-label="Τηλέφωνο" placeholder="Τηλέφωνο" className={field} />
      <input name="email" type="email" autoComplete="email" aria-label="Email (προαιρετικό)" placeholder="Email (προαιρετικό)" className={field} />
      {claim && <textarea name="message" rows={3} aria-label="Τι συνέβη; (προαιρετικό)" placeholder="Τι συνέβη; (προαιρετικό)" className={field + " h-auto py-3"} />}
      <label className="flex items-start gap-2.5 pt-1 text-xs text-navy">
        <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#13395e]" />
        <span>Συναινώ να επικοινωνήσετε μαζί μου σχετικά με το αίτημά μου.</span>
      </label>
      {status === "error" && <p role="alert" className="text-sm font-semibold text-navy">Η αποστολή απέτυχε. Δοκιμάστε ξανά ή καλέστε μας στο {CONTACT.phone}.</p>}
      <button type="submit" disabled={status === "sending"} className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-dark disabled:opacity-70">
        {status === "sending" ? <><Loader2 className="h-5 w-5 animate-spin" /> Αποστολή...</> : <>{button} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></>}
      </button>
    </form>
  );
}
