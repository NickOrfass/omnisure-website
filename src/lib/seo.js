// Per-route SEO metadata. Used in two places:
//  - scripts/prerender-seo.mjs writes static HTML per route at build time (for crawlers)
//  - Seo.jsx swaps these in on client-side navigation
import { insuranceSeoRoutes } from "./insurance/index.js";
import { buildJsonLd } from "./insurance/builder.js";
import { CLAIMS } from "./insurance/claims.js";

export const SITE_URL = "https://omnisure.gr";

const SUFFIX = "Omnisure, Insurance Agency";

export const SEO_ROUTES = {
  "/": {
    title: "Omnisure | Insurance Agency",
    description: "Omnisure, Ασφαλιστικό Πρακτορείο στην Ελευσίνα με εξατομικευμένες λύσεις για ιδιώτες και επιχειρήσεις: αυτοκίνητο, σπίτι, υγεία, ζωή και ταξίδι.",
  },
  "/team": {
    title: `Η Ομάδα Μας | ${SUFFIX}`,
    description: "Η ομάδα του Ασφαλιστικού Πρακτορείου Omnisure στην Ελευσίνα: συνεργάτες που σας συμβουλεύουν προσωπικά.",
  },
  "/insurance-solutions": {
    title: "Ασφαλιστικές Λύσεις | Omnisure, Insurance Agency",
    description: "Ασφαλιστικές λύσεις από το Ασφαλιστικό Πρακτορείο Omnisure στην Ελευσίνα: αυτοκίνητο, σπίτι, υγεία, ζωή, ταξίδι και επιχειρήσεις.",
  },
  "/individual-insurance": {
    title: "Ασφάλειες Ιδιωτών | Omnisure, Insurance Agency",
    description: "Εξατομικευμένες ασφαλίσεις για ιδιώτες και οικογένειες από το Ασφαλιστικό Πρακτορείο Omnisure στην Ελευσίνα.",
  },
  ...insuranceSeoRoutes(),
  "/business-insurance": {
    title: "Ασφάλειες Επιχειρήσεων | Omnisure, Insurance Agency",
    description: "Προσαρμοσμένες ασφαλιστικές λύσεις για επιχειρήσεις και επαγγελματίες από το Ασφαλιστικό Πρακτορείο Omnisure στην Ελευσίνα.",
  },
  "/claims-support": { title: CLAIMS.seo.title, description: CLAIMS.seo.description, jsonLd: buildJsonLd(CLAIMS) },
  "/contact": {
    title: "Επικοινωνία | Omnisure, Insurance Agency",
    description: "Ζητήστε προσφορά από το Ασφαλιστικό Πρακτορείο Omnisure στην Ελευσίνα: τηλέφωνο, email και φόρμα επικοινωνίας.",
  },
};

export const SEO_KEYWORDS = "Ασφαλιστικό Γραφείο, Ασφαλιστικό Γραφείο Ελευσίνα, ασφαλιστικό γραφείο, ασφάλεια αυτοκινήτου, ασφάλεια σπιτιού, νοσοκομειακή, ασφάλεια ζωής, ασφάλεια επιχειρήσεων, ασφάλεια ταξιδιού, Omnisure";
