import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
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
              <li><Link to="/business-insurance" className="transition-colors hover:text-gold">Επιχειρήσεων</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-[0.18em] text-gold">{upperNoTones("Εταιρεία")}</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li><Link to="/team" className="transition-colors hover:text-gold">Η Ομάδα Μας</Link></li>
              <li><Link to="/claims-support" className="transition-colors hover:text-gold">Αποζημιώσεις</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-gold">Επικοινωνία</Link></li>
              <li><Link to="/partners" className="transition-colors hover:text-gold">Συνεργάτες</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-[0.18em] text-gold">{upperNoTones("Νομικά")}</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li><Link to="/privacy-policy" className="transition-colors hover:text-gold">Πολιτική Απορρήτου</Link></li>
              <li><Link to="/cookie-policy" className="transition-colors hover:text-gold">Πολιτική Cookies</Link></li>
              <li><Link to="/terms" className="transition-colors hover:text-gold">Όροι & Προϋποθέσεις</Link></li>
            </ul>
            <div className="mt-6 space-y-2.5 text-sm text-white/75">
              <a href={CONTACT.phoneHref} className="flex items-center gap-2 transition-colors hover:text-gold"><Phone className="h-4 w-4 text-gold" /> {CONTACT.phone}</a>
              <a href={CONTACT.emailHref} className="flex items-center gap-2 transition-colors hover:text-gold"><Mail className="h-4 w-4 text-gold" /> {CONTACT.email}</a>
              <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {CONTACT.address}</p>
              <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-gold" /> {CONTACT.hours}</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/60 sm:flex-row">
          <p>© 2026 Omnisure I.K.E. Με επιφύλαξη παντός δικαιώματος.</p>
          <p className="text-xs text-white/40">Στοιχεία μητρώου διαμεσολαβητή Ελλάδας/ΕΕ θα προστεθούν μόλις παρασχεθούν.</p>
        </div>
      </div>
    </footer>
  );
}