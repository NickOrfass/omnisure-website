import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("omnisure_cookie_consent");
    if (!consent) setShow(true);
  }, []);

  const accept = () => { localStorage.setItem("omnisure_cookie_consent", "accepted"); setShow(false); };
  const decline = () => { localStorage.setItem("omnisure_cookie_consent", "declined"); setShow(false); };

  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 rounded-2xl border border-border bg-white p-5 shadow-soft-lg sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink">
              Χρησιμοποιούμε cookies για να βελτιώσουμε την εμπειρία σας και να αναλύσουμε την κίνηση του ιστοτόπου. Δείτε την{" "}
              <Link to="/cookie-policy" className="font-semibold text-navy underline underline-offset-2">Πολιτική Cookies</Link>.
            </p>
            <div className="flex shrink-0 gap-2">
              <button onClick={decline} className="rounded-full border border-border px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-muted">Απόρριψη</button>
              <button onClick={accept} className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-gold-dark">Αποδοχή</button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}