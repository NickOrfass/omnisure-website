# Omnisure I.K.E. — Website

Ο ιστότοπος του ασφαλιστικού γραφείου **Omnisure I.K.E.** (Ελευσίνα). Μια σύγχρονη, γρήγορη και πλήρως ελληνική σελίδα με ξεχωριστές διαδραστικές σελίδες για κάθε είδος ασφάλισης.

## Χαρακτηριστικά

- **Σελίδες ασφάλισης**: Αυτοκίνητο, Κατοικία, Υγεία, Ζωή, Ταξίδι. Η καθεμία έχει δική της διάταξη, animations και διαδραστικά στοιχεία.
- **Επιπλέον σελίδες**: Αρχική, Ομάδα, Συνεργάτες, Αποζημιώσεις, Επικοινωνία, Πολιτική Απορρήτου, Cookies, Όροι.
- **SEO**: τίτλος, περιγραφή, canonical και Open Graph ανά σελίδα, δομημένα δεδομένα JSON-LD (FAQ, Service), sitemap και στατικό prerender κατά το build.
- **Προσβασιμότητα**: alt text σε όλες τις εικόνες και σεβασμός στο `prefers-reduced-motion`.
- **Responsive**: σχεδιασμένο πρώτα για κινητά.
- **Αυτόνομο**: χωρίς εξωτερικό backend. Είναι στατικό frontend που μπορεί να φιλοξενηθεί οπουδήποτε.

## Τεχνολογίες

| Τομέας | Εργαλείο |
| --- | --- |
| Γλώσσα | JavaScript (JSX) |
| UI | React 18 + React Router |
| Build | Vite 6 |
| Styling | Tailwind CSS + shadcn/ui-style components |
| Animations | framer-motion |
| Εικονίδια | lucide-react |

## Εκκίνηση

Απαιτείται Node.js 18+ και npm.

```bash
npm install
npm run dev
```

Άνοιξε τη διεύθυνση που εμφανίζει το Vite (συνήθως http://localhost:5173).

## Διαθέσιμες εντολές

| Εντολή | Τι κάνει |
| --- | --- |
| `npm run dev` | Τοπικός server ανάπτυξης |
| `npm run build` | Παραγωγικό build στον φάκελο `dist/` και prerender των σελίδων για SEO |
| `npm run preview` | Τοπική προεπισκόπηση του build |
| `npm run lint` / `npm run lint:fix` | Έλεγχος και διόρθωση κώδικα |
| `npm run typecheck` | Έλεγχος τύπων μέσω `jsconfig.json` |

## Δομή του project

```
public/                 Στατικά αρχεία: λογότυπα, εικόνες, favicon, sitemap
scripts/                prerender-seo.mjs (στατικό HTML ανά διαδρομή)
src/
  pages/                Μία σελίδα ανά διαδρομή
  components/           Επαναχρησιμοποιήσιμα components και components ανά σελίδα ασφάλισης
  lib/
    seo.js              Meta tags ανά διαδρομή
    insurance/          Περιεχόμενο, FAQ και SEO για τις σελίδες ασφάλισης
```

Το περιεχόμενο των σελίδων ασφάλισης βρίσκεται στο `src/lib/insurance/`. Για να αλλάξεις κείμενα, ερωτήσεις ή SEO, δεν χρειάζεται να αγγίξεις τα components.

## Deployment

Το `npm run build` παράγει στατικό φάκελο `dist/` που ανεβαίνει σε οποιονδήποτε static host (Vercel, Netlify, GitHub Pages, S3 κ.ά.).

## Σημειώσεις

- Η φόρμα προσφοράς (`src/components/QuoteForm.jsx`) προς το παρόν μόνο προσομοιώνει την αποστολή. Σύνδεσέ την με υπηρεσία email ή API πριν τη χρησιμοποιήσεις για πραγματικά αιτήματα.
- Το κανονικό domain στα meta tags και στο sitemap είναι `https://omnisure.gr`.

## Πνευματικά δικαιώματα

© Omnisure I.K.E. Με επιφύλαξη παντός δικαιώματος. Ο κώδικας και το περιεχόμενο δεν επιτρέπεται να αναπαραχθούν χωρίς άδεια.
