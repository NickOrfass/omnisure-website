import { motion } from "framer-motion";

// Σελίδα ασφαλιστηρίου με «υπογραμμίσεις». Κάθε όρος είναι γραμμένος σαν άρθρο, οι κρίσιμες φράσεις μαρκάρονται με
// μαρκαδόρο που «τραβιέται» διαδοχικά και στο περιθώριο υπάρχει χειρόγραφη σημείωση. Κάτω, γραμμή ελέγχου με σφραγίδα.
const markStyle = { backgroundColor: "transparent", backgroundImage: "linear-gradient(rgba(232,160,32,0.34), rgba(232,160,32,0.34))", backgroundRepeat: "no-repeat", backgroundPosition: "0 0", color: "inherit", padding: "1px 3px", borderRadius: "3px", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" };

function Arrow() {
  return (
    <svg viewBox="0 0 40 24" className="mr-1 inline-block h-3.5 w-6 -translate-y-px text-gold-dark" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M38 14 C28 22 14 20 4 8 M4 8 L5 17 M4 8 L13 9" />
    </svg>
  );
}

export default function PolicyClauses({ caution }) {
  let m = 0;
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-navy/10 bg-[#fbf7ee] shadow-soft-lg">
      <div className="flex items-center justify-between bg-navy px-5 py-3 text-white sm:px-7">
        <p className="text-xs font-bold tracking-[0.22em] text-gold">{caution.docTitle.toUpperCase()}</p>
        <span className="text-xs tracking-[0.14em] text-white/50">OMNISURE</span>
      </div>

      <ol className="flex flex-1 flex-col px-5 sm:px-7">
        {caution.items.map((it, i) => (
          <motion.li key={it.title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.45, delay: i * 0.12 }} className="grid flex-1 content-center gap-x-6 gap-y-2 border-b border-dashed border-navy/20 py-4 md:grid-cols-[1fr_9.5rem]">
            <div>
              <p className="font-heading text-[0.8rem] tracking-wide text-navy/55">Άρθρο {i + 1}. <span className="text-navy">{it.title}</span></p>
              <p className="mt-1.5 font-heading text-[1.02rem] leading-[1.65] text-navy">
                {it.parts.map((p, k) => {
                  if (!p.mark) return <span key={k}>{p.t}</span>;
                  const delay = 0.5 + i * 0.35 + m++ * 0.25;
                  return (
                    <motion.mark key={k} style={markStyle} initial={{ backgroundSize: "0% 100%" }} whileInView={{ backgroundSize: "100% 100%" }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.7, delay, ease: "easeOut" }}>{p.t}</motion.mark>
                  );
                })}
              </p>
            </div>
            <motion.p initial={{ opacity: 0, rotate: -6, x: 8 }} whileInView={{ opacity: 1, rotate: -2, x: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: 0.9 + i * 0.35, duration: 0.5 }} className="self-center font-heading text-[0.88rem] italic leading-snug text-gold-dark">
              <Arrow />{it.note}
            </motion.p>
          </motion.li>
        ))}
      </ol>

      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
        <p className="text-xs text-navy/55">{caution.footer}</p>
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, scale: 2, rotate: -22 }}
          whileInView={{ opacity: 0.85, scale: 1, rotate: -8 }}
          viewport={{ once: true }}
          transition={{ delay: 1.9, type: "spring", stiffness: 260, damping: 14 }}
          className="shrink-0 rounded-md border-[2.5px] border-red-700/60 px-3 py-1 text-xs font-extrabold tracking-[0.16em] text-red-700/65"
        >
          {caution.stamp}
        </motion.span>
      </div>
    </div>
  );
}
