import { Phone, Mail, MapPin, Clock, MessageCircle, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import QuoteForm from "@/components/QuoteForm";
import { CONTACT } from "@/lib/brand";

export default function Contact() {
  return (
    <>
      <PageHero label="Επικοινωνία" title="Μιλήστε με Σύμβουλο Ασφάλισης." subtitle="Πείτε μας τι θα θέλατε να ασφαλίσετε ή ρωτήστε μας ό,τι θέλετε — η ομάδα μας θα σας απαντήσει με εξατομικευμένες επιλογές και ξεκάθαρη καθοδήγηση." />

      <section className="bg-canvas py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <SectionLabel>Στοιχεία Επικοινωνίας</SectionLabel>
              <h2 className="mt-5 text-3xl text-navy sm:text-4xl">Omnisure I.K.E.</h2>
              <p className="mt-2 text-steel">Ασφαλιστικό Γραφείο</p>

              <div className="mt-8 space-y-5">
                <a href={CONTACT.phoneHref} className="group flex items-start gap-4 rounded-2xl border border-border bg-white p-5 transition-colors hover:border-gold/50">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold"><Phone className="h-5 w-5" /></span>
                  <div><p className="text-sm text-steel">Τηλέφωνο</p><p className="text-lg font-semibold text-navy group-hover:text-gold">{CONTACT.phone}</p></div>
                </a>
                <a href={CONTACT.emailHref} className="group flex items-start gap-4 rounded-2xl border border-border bg-white p-5 transition-colors hover:border-gold/50">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold"><Mail className="h-5 w-5" /></span>
                  <div><p className="text-sm text-steel">Email</p><p className="text-lg font-semibold text-navy group-hover:text-gold">{CONTACT.email}</p></div>
                </a>
                <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="group flex items-start gap-4 rounded-2xl border border-border bg-white p-5 transition-colors hover:border-gold/50">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold"><MessageCircle className="h-5 w-5" /></span>
                  <div><p className="text-sm text-steel">WhatsApp</p><p className="text-lg font-semibold text-navy group-hover:text-gold">Συνομιλήστε μαζί μας</p></div>
                </a>
                <div className="flex items-start gap-4 rounded-2xl border border-border bg-white p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold"><MapPin className="h-5 w-5" /></span>
                  <div><p className="text-sm text-steel">Διεύθυνση</p><p className="text-lg font-semibold text-navy">{CONTACT.address}</p></div>
                </div>
                <div className="flex items-start gap-4 rounded-2xl border border-border bg-white p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold"><Clock className="h-5 w-5" /></span>
                  <div><p className="text-sm text-steel">Ωράριο</p><p className="text-lg font-semibold text-navy">{CONTACT.hours}</p></div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="h-full">
              <div className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-soft-lg sm:p-8">
                <h2 className="text-2xl text-navy">Ζητήστε να σας καλέσουμε</h2>
                <p className="mt-2 text-steel">Συμπληρώστε τη φόρμα και η ομάδα μας θα επικοινωνήσει μαζί σας σύντομα.</p>
                <div className="mt-6 flex flex-1 flex-col"><QuoteForm /></div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-canvas pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-[24px] border border-border shadow-soft">
              <iframe title="Τοποθεσία Omnisure" src={`https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&output=embed`} className="h-[400px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="text-3xl sm:text-4xl">Προτιμάτε να μιλήσετε;</h2>
          <p className="mt-4 text-white/75">Καλέστε μας απευθείας και μιλήστε με σύμβουλο της Omnisure σήμερα.</p>
          <a href={CONTACT.phoneHref} className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark"><Phone className="h-5 w-5" /> {CONTACT.phone} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" /></a>
        </div>
      </section>
    </>
  );
}