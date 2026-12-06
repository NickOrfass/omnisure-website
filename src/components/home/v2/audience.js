import { PERSONAL_INSURANCE, BUSINESS_INSURANCE } from "@/lib/brand";

const IMG = [
  "/images/home/house-night.webp",
  "/images/home/asfalistiko-praktoreio-elefsina-oikogeneia.webp",
  "/images/home/asfalistiko-praktoreio-elefsina-epicheirisis.webp",
  "/images/home/calm-lake.webp",
];

export const PHOTOS = IMG;
export const PHOTO_ALTS = ["Ασφάλεια σπιτιού Ελευσίνα – σύγχρονη κατοικία το βράδυ, Omnisure ασφαλιστικό πρακτορείο", "Ασφαλιστικό πρακτορείο Ελευσίνα Omnisure – χαρούμενη οικογένεια στο σπίτι της, ασφάλειες ιδιωτών", "Ασφαλιστικό πρακτορείο Ελευσίνα Omnisure – ασφάλειες επιχειρήσεων, σύγχρονο εταιρικό κτίριο", "Αποζημιώσεις ασφαλιστικό πρακτορείο Ελευσίνα – Omnisure δίπλα σας μετά από ζημιά, ήρεμο τοπίο με λίμνη"];

export const AUDIENCES = {
  personal: {
    label: "Ιδιώτες",
    path: "/individual-insurance",
    photo: IMG[1],
    photoPos: "object-[72%_center] lg:object-center",
    photoAlt: "Ασφαλιστικό πρακτορείο Ελευσίνα Omnisure – χαρούμενη οικογένεια στο σπίτι της, ασφάλειες ιδιωτών",
    choices: ["Σπίτι", "Αυτοκίνητο", "Υγεία", "Παιδικά νοσοκομειακά προγράμματα", "Ζωή", "Αποταμίευση", "Ταξίδι", "Ατύχημα", "Σκάφος", "Κατοικίδιο", "Ασφάλιση αλλοδαπών"],
    services: PERSONAL_INSURANCE,
  },
  business: {
    label: "Επιχειρήσεις",
    path: "/business-insurance",
    photo: IMG[2],
    photoPos: "object-[70%_center] lg:object-center",
    photoAlt: "Ασφαλιστικό πρακτορείο Ελευσίνα Omnisure – ασφάλειες επιχειρήσεων, σύγχρονο εταιρικό κτίριο",
    choices: ["Ακίνητη Περιουσία", "Επαγγελματική Ευθύνη", "Αστική Ευθύνη", "Ευθύνη Εργοδότη", "Cyber", "Εταιρική Υγεία", "Επαγγελματικό Όχημα"],
    services: BUSINESS_INSURANCE,
  },
};
