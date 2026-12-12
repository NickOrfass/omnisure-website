import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function PageNotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-canvas px-5 py-20 text-center">
      <div className="max-w-md">
        <p aria-hidden="true" className="font-heading text-7xl text-gold">404</p>
        <h1 className="mt-4 text-3xl text-navy">Η σελίδα δεν βρέθηκε</h1>
        <p className="mt-3 text-steel">Η διεύθυνση που ζητήσατε δεν υπάρχει ή έχει αλλάξει.</p>
        <Link to="/" className="group mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-navy-dark">Επιστροφή στην αρχική <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
      </div>
    </section>
  );
}
