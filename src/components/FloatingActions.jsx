import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, X } from "lucide-react";
import { CONTACT } from "@/lib/brand";

export default function FloatingActions() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex flex-col gap-3"
          >
            <a href={CONTACT.phoneHref} aria-label="Call Omnisure" className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-soft-lg transition-colors hover:bg-gold hover:text-navy">
                <Phone className="h-5 w-5" />
              </a>
            <a href={CONTACT.emailHref} aria-label="Email Omnisure" className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-soft-lg transition-colors hover:bg-gold hover:text-navy">
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Contact options"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-navy shadow-soft-lg transition-transform hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <Mail className="h-6 w-6" />}
      </button>
    </div>
  );
}