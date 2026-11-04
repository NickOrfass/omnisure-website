import { CAR } from "./car.js";
import { HOME } from "./home.js";
import { HEALTH } from "./health.js";
import { LIFE } from "./life.js";
import { TRAVEL } from "./travel.js";
import { buildJsonLd } from "./builder.js";

export const INSURANCE_DISCLAIMER =
  "Οι καλύψεις και οι όροι εξαρτώνται από το εκάστοτε ασφαλιστήριο και την ασφαλιστική εταιρεία. Η Omnisure ενεργεί ως ασφαλιστικός διαμεσολαβητής. Η υποβολή αιτήματος προσφοράς δεν ενεργοποιεί ασφαλιστική κάλυψη.";

// Όλες οι σελίδες ασφάλισης. Για νέα σελίδα: φτιάξτε ένα αρχείο περιεχομένου και προσθέστε το εδώ.
export const INSURANCE_PAGES = [CAR, HOME, HEALTH, LIFE, TRAVEL];

export const insurancePath = (slug, fallback) => INSURANCE_PAGES.find((p) => p.slug === slug)?.path ?? fallback;

export const insuranceSeoRoutes = () =>
  Object.fromEntries(INSURANCE_PAGES.map((p) => [p.path, { title: p.seo.title, description: p.seo.description, jsonLd: buildJsonLd(p) }]));

export { buildJsonLd };
