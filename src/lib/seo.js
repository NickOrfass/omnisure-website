// Per-route SEO metadata. Used in two places:
//  - scripts/prerender-seo.mjs writes static HTML per route at build time (for crawlers)
//  - Seo.jsx swaps these in on client-side navigation
import { insuranceSeoRoutes } from "./insurance/index.js";
import { buildJsonLd } from "./insurance/builder.js";
import { CLAIMS } from "./insurance/claims.js";

export const SITE_URL = "https://omnisure.gr";

const SUFFIX = "Omnisure, Ασφαλιστικό Πρακτορείο";

export const SEO_ROUTES = {
  "/": {
    title: "Omnisure I.K.E. | Ασφαλιστικό Πρακτορείο",
    description: "Omnisure I.K.E., Ασφαλιστικό Γραφείο στην Ελευσίνα με εξατομικευμένες λύσεις για ιδιώτες και επιχειρήσεις: αυτοκίνητο, σπίτι, υγεία, ζωή και επιχειρήσεις.",
  },
  "/team": {
    title: `Η Ομάδα Μας | ${SUFFIX}`,
    description: "Η ομάδα του Ασφαλιστικού Γραφείου Omnisure στην Ελευσίνα: συνεργάτες που σας συμβουλεύουν προσωπικά.",
  },
  "/insurance-solutions": {
    title: "Ασφαλιστικές Λύσεις | Omnisure, Ασφαλιστικό Πρακτορείο",
    description: "Ασφαλιστικές λύσεις από το Ασφαλιστικό Γραφείο Omnisure στην Ελευσίνα: αυτοκίνητο, σπίτι, υγεία, ζωή, ταξίδι και επιχειρήσεις.",
  },
  "/individual-insurance": {
    title: "Ασφάλειες Ιδιωτών | Omnisure, Ασφαλιστικό Πρακτορείο",
    description: "Εξατομικευμένες ασφαλίσεις για ιδιώτες και οικογένειες από το Ασφαλιστικό Γραφείο Omnisure στην Ελευσίνα.",
  },
  ...insuranceSeoRoutes(),
  "/business-insurance": {
    title: "Ασφάλειες Επιχειρήσεων | Omnisure, Ασφαλιστικό Πρακτορείο",
    description: "Προσαρμοσμένες ασφαλιστικές λύσεις για επιχειρήσεις και επαγγελματίες από το Ασφαλιστικό Γραφείο Omnisure στην Ελευσίνα.",
  },
  "/claims-support": { title: CLAIMS.seo.title, description: CLAIMS.seo.description, jsonLd: buildJsonLd(CLAIMS) },
  "/contact": {
    title: "Επικοινωνία | Omnisure, Ασφαλιστικό Πρακτορείο",
    description: "Ζητήστε προσφορά από το Ασφαλιστικό Γραφείο Omnisure στην Ελευσίνα: τηλέφωνο, email και φόρμα επικοινωνίας.",
  },
};

export const SEO_KEYWORDS = "Ασφαλιστικό Γραφείο, Ασφαλιστικό Γραφείο Ελευσίνα, ασφαλιστικό γραφείο, ασφάλεια αυτοκινήτου, ασφάλεια σπιτιού, νοσοκομειακή, ασφάλεια ζωής, ασφάλεια επιχειρήσεων, ασφάλεια ταξιδιού, Omnisure";
