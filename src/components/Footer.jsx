import { Link } from "react-router-dom";
import { ArrowUp, Phone, Mail, MapPin, Clock } from "lucide-react";
import { CONTACT } from "@/lib/brand";
import { upperNoTones } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <h3 className="text-sm font-semibold tracking-[0.18em] text-gold">{upperNoTones("Λίγα λόγια για εμάς")}</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/70 max-w-xs">Η Omnisure I.K.E. είναι ασφαλιστικό γραφείο που παρέχει εξατομικευμένες ασφαλιστικές λύσεις σε ιδιώτες, οικογένειες και επιχειρήσεις, με προσωπική συμβουλευτική και αφοσιωμένη υποστήριξη.</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-[0.18em] text-gold">{upperNoTones("Ασφαλίσεις")}</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li><Link to="/car-insurance" className="transition-colors hover:text-gold">Αυτοκινήτου</Link></li>
              <li><Link to="/home-insurance" className="transition-colors hover:text-gold">Σπιτιού</Link></li>
              <li><Link to="/health-insurance" className="transition-colors hover:text-gold">Υγείας</Link></li>
              <li><Link to="/life-insurance" className="transition-colors hover:text-gold">Ζωής</Link></li>
              <li><Link to="/travel-insurance" className="transition-colors hover:text-gold">Ταξιδιού</Link></li>
              <li><Link to="/personal-accident-insurance" className="transition-colors hover:text-gold">Ατυχήματος</Link></li>
              <li><Link to="/boat-insurance" className="transition-colors hover:text-gold">Σκάφους</Link></li>
              <li><Link to="/pet-insurance" className="transition-colors hover:text-gold">Κατοικιδίου</Link></li>
              <li><Link to="/foreigners-insurance" className="transition-colors hover:text-gold">Αλλοδαπών</Link></li>
              <li><Link to="/business-insurance" className="transition-colors hover:text-gold">Επιχειρήσεων</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-[0.18em] text-gold">{upperNoTones("Εταιρεία")}</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li><Link to="/team" className="transition-colors hover:text-gold">Η Ομάδα Μας</Link></li>
              <li><Link to="/claims-support" className="transition-colors hover:text-gold">Αποζημιώσεις</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-gold">Επικοινωνία</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-[0.18em] text-gold">{upperNoTones("Επικοινωνία")}</h3>
            <div className="mt-5 space-y-3 text-sm text-white/75">
              <a href={CONTACT.phoneHref} className="flex items-center gap-2 transition-colors hover:text-gold"><Phone className="h-4 w-4 text-gold" /> {CONTACT.phone}</a>
              <a href={CONTACT.emailHref} className="flex items-center gap-2 transition-colors hover:text-gold"><Mail className="h-4 w-4 text-gold" /> {CONTACT.email}</a>
              <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {CONTACT.address}</p>
              <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-gold" /> {CONTACT.hours}</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 text-center text-sm text-white/60 sm:flex-row sm:text-left">
          <div className="space-y-1">
            <p>© 2026 Omnisure I.K.E. Με επιφύλαξη παντός δικαιώματος.</p>
            <p>
              Designed by{" "}
              <a href="https://www.linkedin.com/in/nikolaos-orfanidis" target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline decoration-gold underline-offset-4 transition-colors hover:text-gold">Nikolaos Orfanidis</a>
            </p>
          </div>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 font-semibold text-white transition-all hover:border-gold hover:bg-gold hover:text-navy">
            Επιστροφή πάνω
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}