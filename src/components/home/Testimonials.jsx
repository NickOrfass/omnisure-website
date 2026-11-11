import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

export const TESTIMONIALS = [
  { quote: "Η επαγγελματική μας σχέση ξεκίνησε τον Απρίλιο του 2003, όταν και επιστρέφοντας από τις σπουδές μου στο MIT αναζήτησα φερέγγυο και υψηλών προδιαγραφών ασφαλιστή για κάλυψη του νεοαποκτηθέντως αυτοκινήτου μου. Δεν θα μακρυγορήσω. 17 συνεχόμενα έτη, και όχι μόνο σας έχουμε αναθέσει με σιγουριά και εμπιστοσύνη τις ασφαλιστικές καλύψεις του συνόλου των αναγκών μας (υγείας, αυτοκίνητα, ακίνητα) τόσο της οικογένειάς μου, όσο και των οικείων μου, αλλά η μεγαλύτερη αξία αφορά την ανθρώπινη προσέγγιση που ανελλιπώς εφαρμόζετε σε όλες τις περιστάσεις, ανεκτίμητος παράγοντας για εμάς που καθημερινώς αναζητούμε αξιόπιστες λύσεις.", name: "Δρ. Κωνσταντίνος Γαλάνης", role: "Διευθυντής Επιχειρήσεων, Dido Shipping Co SA, Λέκτορας, Hellenic Management Centre - ICS Greek Branch", photo: "/testimonials/galanis.webp" },
  { quote: "Ασφάλεια αυτοκινήτου, ασφάλεια ζωής, ασφάλεια εισοδήματος, ασφάλεια σπιτιού, ασφάλεια αστικής ευθύνης, συνταξιοδοτικό, νοσοκομειακό… Ασφαλίζομαι εδώ και 30 χρόνια. Πολλά χρόνια, πολλά διαφορετικά ασφαλιστικά γραφεία, πολλοί διαφορετικοί συνεργάτες. Πάντα είχα προβλήματα, πάντα έπρεπε να παλεύω για τα δικαιώματα και τις αποζημιώσεις μου. Τα τελευταία χρόνια πέρασα το κατώφλι της Omnisure. Και ησύχασα! Αξιοπιστία, συνέπεια στη συνεργασία, λεπτομερειακές αναλύσεις και εξηγήσεις, συμμετοχική έρευνα αγοράς, ταχύτητα, εξυπηρέτηση! Πάντα δίπλα μου! Τρακάρισμα; Omnisure! Απορία για νομική προστασία; Omnisure! Οδική προστασία; Omnisure! Νοσοκομειακή, ιατρική αποζημίωση; Omnisure! Δεν μετάνιωσα ποτέ! Σας ευχαριστώ πολύ που στέκεστε δίπλα μου έτοιμοι πάντα να βοηθήσετε. Σας ευχαριστώ που μπορείτε πάντα να βοηθήσετε. Αν έπρεπε να επιλέξω ακόμα μια φορά, πάλι θα σας επέλεγα! Θοδωρής Ορφανίδης με την Omnisure!", name: "Στάθη Ευδοξία", role: "Οφθαλμίατρος - Χειρουργός", photo: "/testimonials/stathi.webp" },
  { quote: "Κατά τη διάρκεια των τεσσάρων τελευταίων ετών που συνεργάζομαι με το ασφαλιστικό Πρακτορείο Omnisure και τον Θοδωρή Ορφανίδη, αυτό που ξεχώρισα είναι ο επαγγελματισμός, το ήθος και η αμεσότητα. Εκτός των άλλων αυτό που παίζει πρωταρχικός ρολό στη διατήρηση μιας εποικοδομητικής συνεργασίας είναι η ανθρώπινη προσέγγιση που συνδυάζεται με την αξιοπιστία και τη φερεγγυότητα, αξίες στις οποίες εστιάζονται οι άνθρωποι που απαρτίζουν την ομάδα της Omnisure.", name: "Πηνελόπη (Πέγκυ) Σταθακοπούλου", role: "Ηθοποιός", photo: "/testimonials/stathakopoulou.webp" },
  { quote: "Είναι βασικό να τονιστεί ότι αυτό που με ώθησε να έρθω σε επαφή και στη συνέχεια να διευρύνω την συνεργασία μου με την εταιρεία Omnisure τόσο για την εταιρεία μου όσο και για την οικογένειά μου είναι η άμεση ανταπόκριση στην επίλυση προβλημάτων-αιτηματων που κατά καιρό προκύπτουν στη διάρκεια της συνεργασίας μας. Έχω την πεποίθηση ότι η ομάδα της Omnisure και ο Θοδωρής Ορφανίδης θα εξακολουθεί να δείχνει το ανθρώπινο πρόσωπο και τη συνιστώ ανεπιφύλακτα σε όσους επιθυμούν μια αξιόπιστη λύση στην ασφαλιστική αγορά.", name: "Καλδής Αλέξανδρος", role: "Εκπρόσωπος Kaldis Constructions", photo: "/testimonials/kaldis.webp" },
  { quote: "Είχα την τύχη συνεργασίας με το ασφαλιστικό πρακτορείο Omnisure και τον Θοδωρή και έχω αποκομίσει τα καλύτερα συμπεράσματα τόσο ως προς την εξυπηρέτηση όσο και προς τη συνέπεια του ανθρώπινου δυναμικού του. Αυτό όμως που είναι ξεχωριστό και προφανώς απουσιάζει από την περιοχή μας είναι το ανθρώπινο πρόσωπο καθώς και το πραγματικό ενδιαφέρον που δείχνουν οι άνθρωποι της Omnisure σε οποιαδήποτε δυσκολία προκύψει στους ασφαλισμένους τους. Αναμφισβήτητα θα εξακολουθήσω να συνεργάζομαι μαζί τους και προτείνω ανεπιφύλακτα σε όσους ενδιαφέρονται να έρθουν σε επαφή μαζί τους.", name: "Σωκράτης Βασιλείου", role: "Μαθηματικός και ιδιοκτήτης του φροντιστηρίου ΠΥΘΑΓΟΡΑΣ", photo: "/testimonials/vasileiou.webp" },
  { quote: "Γνώρισα τον Θοδωρή μετά από σύσταση φίλου, όταν έψαχνα ασφάλιση αστικής ευθύνης για την εταιρεία μου, και χαίρομαι πολύ που τον εμπιστεύτηκα! Από την πρώτη στιγμή συζητήσαμε τις ανάγκες μου, μου παρουσίασε διαφορετικές επιλογές και βρήκαμε μαζί την καλύτερη λύση, χωρίς πίεση και περιττές καλύψεις. Πάντα πρόθυμος, εξυπηρετικός και διαθέσιμος να λύσει κάθε απορία. Έτσι, προχώρησα μαζί του και στην ασφάλιση υγείας μου, κάτι που έψαχνα καιρό έχοντας ήδη αλλάξει αρκετούς ασφαλιστές. Πλέον του εμπιστεύομαι όλες μου τις ασφάλειες! Θοδωρή, σε ευχαριστώ πολύ για όλα! Τον συστήνω ανεπιφύλακτα!", name: "Στέφανος Αθανασούλιας", role: "Μηχανικός Υπολογιστών, Ελεύθερος Επαγγελματίας", photo: "/testimonials/athanasoulias.webp" },
];

export default function Testimonials() {
  const [api, setApi] = useState(null);
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => api.off("select", onSelect);
  }, [api]);

  useEffect(() => {
    if (!api || hovered) return;
    const id = setInterval(() => api.scrollNext(), 5000);
    return () => clearInterval(id);
  }, [api, hovered]);

  return (
    <section className="bg-canvas py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center"><SectionLabel>Μαρτυρίες</SectionLabel></div>
          <h2 className="mt-5 text-3xl text-navy sm:text-4xl">Οι πελάτες μας εμπιστεύονται</h2>
        </Reveal>

        <Reveal delay={0.1} className="relative mt-14 sm:px-10 lg:px-14" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
          <Carousel opts={{ loop: true, align: "start" }} setApi={setApi}>
            <CarouselContent>
              {TESTIMONIALS.map((t, i) => (
                <CarouselItem key={i} className="sm:basis-1/2 lg:basis-1/3">
                  <figure className="flex h-full flex-col rounded-2xl border border-border bg-white p-8 shadow-soft">
                    <div className="flex gap-1 text-gold">{Array.from({ length: 5 }).map((_, j) => <Star key={j} className="h-5 w-5 fill-gold" />)}</div>
                    <blockquote className="mt-5 flex-1 text-lg text-ink">"{t.quote}"</blockquote>
                    <figcaption className="mt-6 flex items-center gap-3">
                      {t.photo && <img src={t.photo} alt={`Φωτογραφία: ${t.name}`} width={120} height={120} loading="lazy" decoding="async" className="h-12 w-12 shrink-0 rounded-full object-cover" />}
                      <span><p className="font-semibold text-navy">{t.name}</p><p className="text-sm text-steel">{t.role}</p></span>
                    </figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex border-navy/20 text-navy hover:bg-navy hover:text-white" />
            <CarouselNext className="hidden sm:flex border-navy/20 text-navy hover:bg-navy hover:text-white" />
          </Carousel>

          <div className="mt-8 flex justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => api?.scrollTo(i)}
                aria-label={`Μετάβαση στη μαρτυρία ${i + 1}`}
                className={cn("h-2 rounded-full transition-all", selected === i ? "w-6 bg-gold" : "w-2 bg-navy/20 hover:bg-navy/40")}
              />
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  );
}
