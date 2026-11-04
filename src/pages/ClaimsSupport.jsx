import { Link } from "react-router-dom";
import { ArrowRight, Car, Home, HeartPulse, FileText, Phone, MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { CONTACT } from "@/lib/brand";

const ICONS = { Car, Home, HeartPulse, FileText };
const CLAIM_TYPES = [
  { icon: "Car", title: "Τροχαίο Ατύχημα", steps: ["Παραμείνετε ασφαλείς και ελέγξτε για τραυματισμούς.", "Ανταλλάξτε στοιχεία με τον άλλο οδηγό.", "Τραβήξτε φωτογραφίες και σημειώστε τοποθεσία/ώρα.", "Επικοινωνήστε με την Omnisure το συντομότερο."] },
  { icon: "Home", title: "Ζημιά Περιουσίας", steps: ["Κάντε τον χώρο ασφαλή αν είναι δυνατό.", "Περιορίστε περαιτέρω ζημιά όπου μπορείτε.", "Καταγράψτε τη ζημιά με φωτογραφίες.", "Ενημερώστε μας για να ξεκινήσει η αποζημίωση."] },
  { icon: "HeartPulse", title: "Αποζημίωση Υγείας", steps: ["Κρατήστε όλες τις αποδείξεις και ιατρικά έγγραφα.", "Ακολουθήστε τη διαδικασία του παρόχου σας.", "Υποβάλετε τα έγγραφα στον ασφαλιστή.", "Σας βοηθάμε να παρακολουθήσετε την αποζημίωση."] },
  { icon: "FileText", title: "Άλλη Αποζημίωση", steps: ["Συγκεντρώστε το ασφαλιστήριο και τα στοιχεία σας.", "Συλλέξτε αποδεικτικά και τεκμηρίωση.", "Επικοινωνήστε μαζί μας για έλεγχο της κάλυψης.", "Σας καθοδηγούμε στην υποβολή."] },
];

export default function ClaimsSupport() {
  return (
    <>
      <PageHero label="Υποστήριξη Αποζημιώσεων" title="Υποστήριξη τη στιγμή που τη χρειάζεστε περισσότερο." subtitle="Όταν επέλθει ένα απρόσμενο γεγονός, η ομάδα μας μπορεί να σας καθοδηγήσει στη διαδικασία αποζημίωσης και να σας βοηθήσει να κατανοήσετε τα επόμενα βήματα." />

      <section className="bg-navy py-14 text-white">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/15 bg-white/5 p-8 sm:flex-row">
            <div><h2 className="text-2xl">Χρειάζεται να ξεκινήσετε αποζημίωση τώρα;</h2><p className="mt-2 text-white/75">Η ομάδα μας είναι εδώ για να σας καθοδηγήσει στη διαδικασία.</p></div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={CONTACT.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-navy transition-colors hover:bg-gold-dark"><Phone className="h-4 w-4" /> {CONTACT.phone}</a>
              <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="max-w-2xl">
            <SectionLabel>Είδη Αποζημίωσης</SectionLabel>
            <h2 className="mt-5 text-3xl text-navy sm:text-4xl">Καθοδήγηση για κάθε είδος αποζημίωσης.</h2>
            <p className="mt-4 text-steel">Επιλέξτε τον τύπο αποζημίωσης που χρειάζεστε για χρήσιμα πρώτα βήματα. Η καθοδήγηση αυτή δεν εγγυάται έγκριση αποζημίωσης — οι όροι του ασφαλιστή και τα στοιχεία της κάλυψής σας ισχύουν πάντα.</p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {CLAIM_TYPES.map((c, i) => {
              const Icon = ICONS[c.icon];
              return (
                <Reveal key={c.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-border bg-white p-7 shadow-soft">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold"><Icon className="h-5 w-5" strokeWidth={1.75} /></div>
                      <h3 className="text-xl text-navy">{c.title}</h3>
                    </div>
                    <ol className="mt-5 space-y-2.5">
                      {c.steps.map((s, j) => (
                        <li key={j} className="flex gap-3 text-steel"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-light text-sm font-semibold text-navy">{j + 1}</span>{s}</li>
                      ))}
                    </ol>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-12 rounded-2xl border border-gold/30 bg-gold-light p-8 text-center">
            <p className="text-navy">Για επείγουσα βοήθεια ή για να δηλώσετε αποζημίωση, επικοινωνήστε μαζί μας απευθείας. Θα σας βοηθήσουμε να κατανοήσετε την κάλυψή σας και τα βήματα που πρέπει να ακολουθήσετε.</p>
            <Link to="/contact" className="group mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-dark">Επικοινωνία για Αποζημιώσεις <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}