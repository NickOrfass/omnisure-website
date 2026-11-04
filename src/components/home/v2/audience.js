import { PERSONAL_INSURANCE, BUSINESS_INSURANCE } from "@/lib/brand";

const IMG = [
  "/images/home/house-night.webp",
  "/images/home/family-living-room.webp",
  "/images/home/glass-building.webp",
  "/images/home/calm-lake.webp",
];

export const PHOTOS = IMG;
export const PHOTO_ALTS = ["Σύγχρονη διώροφη κατοικία με φωτισμένα τζαμιά το βράδυ", "Οικογένεια με δύο μικρά παιδιά γελά στον καναπέ του σπιτιού τους", "Γυάλινη πρόσοψη σύγχρονου εταιρικού κτιρίου με ανακλάσεις του ηλιοβασιλέματος", "Ήρεμη λίμνη με ομίχλη και βουνά στο πρώτο φως της ημέρας"];

export const AUDIENCES = {
  personal: {
    label: "Ιδιώτες",
    path: "/individual-insurance",
    photo: IMG[1],
    photoAlt: "Οικογένεια με δύο μικρά παιδιά γελά στον καναπέ του σπιτιού τους",
    choices: ["Σπίτι", "Αυτοκίνητο", "Υγεία", "Ζωή", "Ταξίδι"],
    services: PERSONAL_INSURANCE,
  },
  business: {
    label: "Επιχειρήσεις",
    path: "/business-insurance",
    photo: IMG[2],
    photoAlt: "Γυάλινη πρόσοψη σύγχρονου εταιρικού κτιρίου με ανακλάσεις του ηλιοβασιλέματος",
    choices: ["Ακίνητη Περιουσία", "Επαγγελματική Ευθύνη", "Cyber", "Εταιρική Υγεία", "Επαγγελματικό Όχημα"],
    services: BUSINESS_INSURANCE,
  },
};
