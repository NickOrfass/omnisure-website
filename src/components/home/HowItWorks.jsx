import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";

const STEPS = [
  { num: "01", title: "Πείτε μας τι χρειάζεστε", desc: "Συμπληρώστε μια απλή φόρμα ή μιλήστε απευθείας με σύμβουλο της Omnisure." },
  { num: "02", title: "Συγκρίνουμε τις επιλογές", desc: "Εντοπίζουμε την κατάλληλη κάλυψη βάσει των προτεραιοτήτων σας." },
  { num: "03", title: "Επιλέξτε με σιγουριά", desc: "Κατανοείτε τις επιλογές σας ξεκάθαρα και επιλέγετε τη λύση που σας ταιριάζει." },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center"><SectionLabel>Πώς λειτουργεί</SectionLabel></div>
          <h2 className="mt-5 text-3xl text-navy sm:text-4xl lg:text-[2.75rem]">Η ασφάλιση δεν χρειάζεται να είναι περίπλοκη.</h2>
        </Reveal>

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent lg:block" />
          <div className="grid gap-10 lg:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.num} delay={i * 0.12} className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-white text-xl font-semibold text-navy">{s.num}</div>
                <h3 className="mt-6 text-xl text-navy">{s.title}</h3>
                <p className="mt-2 text-steel">{s.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}