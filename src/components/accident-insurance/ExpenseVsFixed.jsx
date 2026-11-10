import { motion } from "framer-motion";
import { BedDouble, Receipt } from "lucide-react";
import { cn } from "@/lib/utils";

// Μέθοδος: δύο κάρτες «αντιμέτωπες» με σήμα VS ανάμεσά τους. Μπαίνουν από αντίθετες πλευρές και το σήμα
// εμφανίζεται τελευταίο. Ίδιο ύψος και ίδια δομή. Χωρίς ποσά.
function Side({ icon: Icon, data, dark, from }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: from }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn("group flex h-full min-w-0 flex-col rounded-3xl border p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg", dark ? "border-navy bg-navy text-white" : "border-gold/50 bg-white text-navy")}
    >
      <span className={cn("flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110", dark ? "bg-gold text-navy" : "bg-navy text-gold")}><Icon className="h-6 w-6" strokeWidth={1.75} /></span>
      <h3 className="mt-4 text-xl">{data.title}</h3>
      <p className={cn("mt-2 text-sm", dark ? "text-white/75" : "text-steel")}>{data.text}</p>
      <p className={cn("mt-auto border-t pt-4 text-sm font-semibold", dark ? "mt-5 border-white/15 text-gold" : "mt-5 border-border text-navy")}>{data.result}</p>
    </motion.div>
  );
}

export default function ExpenseVsFixed({ split }) {
  return (
    <div>
      <div className="relative grid items-stretch gap-4 overflow-x-clip sm:grid-cols-2 sm:gap-5">
        <Side icon={Receipt} data={split.expenses} dark from={-40} />
        <Side icon={BedDouble} data={split.fixed} from={40} />
        <span aria-hidden="true" className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
          <motion.span
            initial={{ scale: 0, rotate: -60 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.5, type: "spring", stiffness: 320, damping: 14 }}
            className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-gold font-heading text-base text-navy shadow-soft-lg"
          >
            ή
          </motion.span>
        </span>
      </div>
    </div>
  );
}
