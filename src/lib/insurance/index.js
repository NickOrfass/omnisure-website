import { CAR } from "./car.js";
import { HOME } from "./home.js";
import { HEALTH } from "./health.js";
import { LIFE } from "./life.js";
import { ACCIDENT } from "./accident.js";
import { BOAT } from "./boat.js";
import { BUSINESS_PROPERTY } from "./business-property.js";
import { PROFESSIONAL_LIABILITY } from "./professional-liability.js";
import { GENERAL_LIABILITY } from "./general-liability.js";
import { EMPLOYER_LIABILITY } from "./employer-liability.js";
import { CYBER } from "./cyber.js";
import { CORPORATE_HEALTH } from "./corporate-health.js";
import { COMMERCIAL_VEHICLE } from "./commercial-vehicle.js";
import { TRAVEL } from "./travel.js";
import { PET } from "./pet.js";
import { FOREIGNERS } from "./foreigners.js";
import { CHILD_HEALTH } from "./child-health.js";
import { SAVINGS } from "./savings.js";
import { buildJsonLd } from "./builder.js";

export const INSURANCE_DISCLAIMER =
  "Οι καλύψεις και οι όροι εξαρτώνται από το εκάστοτε ασφαλιστήριο και την ασφαλιστική εταιρεία. Η Omnisure ενεργεί ως ασφαλιστικός διαμεσολαβητής. Η υποβολή αιτήματος προσφοράς δεν ενεργοποιεί ασφαλιστική κάλυψη.";

// Όλες οι σελίδες ασφάλισης. Για νέα σελίδα: φτιάξτε ένα αρχείο περιεχομένου και προσθέστε το εδώ.
export const INSURANCE_PAGES = [CAR, HOME, HEALTH, CHILD_HEALTH, LIFE, SAVINGS, TRAVEL, ACCIDENT, BOAT, PET, FOREIGNERS, BUSINESS_PROPERTY, PROFESSIONAL_LIABILITY, GENERAL_LIABILITY, EMPLOYER_LIABILITY, CYBER, CORPORATE_HEALTH, COMMERCIAL_VEHICLE];

export const insurancePath = (slug, fallback) => INSURANCE_PAGES.find((p) => p.slug === slug)?.path ?? fallback;

export const insuranceSeoRoutes = () =>
  Object.fromEntries(INSURANCE_PAGES.map((p) => [p.path, { title: p.seo.title, description: p.seo.description, jsonLd: buildJsonLd(p) }]));

export { buildJsonLd };
