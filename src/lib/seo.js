// Per-route SEO metadata. Used in two places:
//  - scripts/prerender-seo.mjs writes static HTML per route at build time (for crawlers)
//  - Seo.jsx swaps these in on client-side navigation
import { insuranceSeoRoutes } from "./insurance/index.js";

export const SITE_URL = "https://omnisure.gr";

const SUFFIX = "Ασφαλιστικό Γραφείο Ελευσίνα — Omnisure I.K.E.";

export const SEO_ROUTES = {
  "/": {
    title: "Omnisure I.K.E. | Ασφαλιστικό Γραφείο Ελευσίνα",
    description: "Omnisure I.K.E., Ασφαλιστικό Γραφείο στην Ελευσίνα με εξατομικευμένες λύσεις για ιδιώτες και επιχειρήσεις: αυτοκίνητο, σπίτι, υγεία, ζωή και επιχειρήσεις.",
  },
  "/team": {
    title: `Η Ομάδα Μας | ${SUFFIX}`,
    description: "Η ομάδα του Ασφαλιστικού Γραφείου Omnisure στην Ελευσίνα: συνεργάτες που σας συμβουλεύουν προσωπικά.",
  },
  "/insurance-solutions": {
    title: "Ασφαλιστικές Λύσεις | Ασφαλιστικό Γραφείο Ελευσίνα",
    description: "Ασφαλιστικές λύσεις από το Ασφαλιστικό Γραφείο Omnisure στην Ελευσίνα: αυτοκίνητο, σπίτι, υγεία, ζωή, ταξίδι και επιχειρήσεις.",
  },
  "/individual-insurance": {
    title: "Ασφάλειες Ιδιωτών | Ασφαλιστικό Γραφείο Ελευσίνα",
    description: "Εξατομικευμένες ασφαλίσεις για ιδιώτες και οικογένειες από το Ασφαλιστικό Γραφείο Omnisure στην Ελευσίνα.",
  },
  ...insuranceSeoRoutes(),
  "/business-insurance": {
    title: "Ασφάλειες Επιχειρήσεων | Ασφαλιστικό Γραφείο Ελευσίνα",
    description: "Προσαρμοσμένες ασφαλιστικές λύσεις για επιχειρήσεις και επαγγελματίες από το Ασφαλιστικό Γραφείο Omnisure στην Ελευσίνα.",
  },
  "/claims-support": {
    title: "Αποζημιώσεις | Ασφαλιστικό Γραφείο Ελευσίνα",
    description: "Υποστήριξη σε κάθε στάδιο αποζημίωσης από το Ασφαλιστικό Γραφείο Omnisure στην Ελευσίνα.",
  },
  "/partners": {
    title: "Συνεργάτες | Ασφαλιστικό Γραφείο Ελευσίνα",
    description: "Οι ασφαλιστικές εταιρείες με τις οποίες συνεργάζεται το Ασφαλιστικό Γραφείο Omnisure στην Ελευσίνα.",
  },
  "/contact": {
    title: "Επικοινωνία | Ασφαλιστικό Γραφείο Ελευσίνα",
    description: "Ζητήστε προσφορά από το Ασφαλιστικό Γραφείο Omnisure στην Ελευσίνα: τηλέφωνο, email, WhatsApp και φόρμα επικοινωνίας.",
  },
  "/privacy-policy": {
    title: "Πολιτική Απορρήτου | Omnisure I.K.E.",
    description: "Πώς η Omnisure I.K.E. συλλέγει και προστατεύει τα προσωπικά σας δεδομένα.",
  },
  "/cookie-policy": {
    title: "Πολιτική Cookies | Omnisure I.K.E.",
    description: "Πληροφορίες για τα cookies που χρησιμοποιεί ο ιστότοπος της Omnisure I.K.E.",
  },
  "/terms": {
    title: "Όροι Χρήσης | Omnisure I.K.E.",
    description: "Όροι χρήσης του ιστότοπου της Omnisure I.K.E.",
  },
};

export const SEO_KEYWORDS = "Ασφαλιστικό Γραφείο, Ασφαλιστικό Γραφείο Ελευσίνα, ασφαλιστικό γραφείο, ασφάλεια αυτοκινήτου, ασφάλεια σπιτιού, νοσοκομειακή, ασφάλεια ζωής, ασφάλεια επιχειρήσεων, ασφάλεια ταξιδιού, Omnisure";
