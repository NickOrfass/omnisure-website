import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, ClipboardCheck, Equal, PawPrint, Plus, TriangleAlert } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { iconFor } from "@/components/insurance/icons";
import { cn } from "@/lib/utils";

export function Head({ label, h2, sub, center = false, light = false }) {
  return (
    <Reveal className={center ? "mx-auto mb-10 max-w-2xl text-center" : "mb-10 max-w-2xl"}>
      <div className={center ? "flex justify-center" : undefined}><SectionLabel>{label}</SectionLabel></div>
      <h2 className={cn("mt-5 text-3xl sm:text-4xl", light ? "text-white" : "text-navy")}>{h2}</h2>
      {sub && <p className={cn("mt-4", light ? "text-white/80" : "text-steel")}>{sub}</p>}
    </Reveal>
  );
}

// Δύο ξεχωριστές καλύψεις δίπλα-δίπλα, με το σύμβολο «≠» ανάμεσα: υγεία του ζώου και ευθύνη του ιδιοκτήτη.
export function CoverSplit({ covers }) {
  const { vet, liability } = covers;
  const Paw = iconFor("PawPrint");
  const Shield = iconFor("ShieldCheck");
  const Users = iconFor("Users");
  const Badge = ({ className }) => (
    <div className={cn("items-center justify-center gap-3", className)} title={covers.badge}>
      <span className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-gold font-heading text-3xl leading-none text-navy shadow-soft-lg">≠</span>
      <span className="text-xs font-semibold tracking-[0.14em] text-gold-dark lg:hidden">{covers.badge.toUpperCase()}</span>
    </div>
  );
  return (
    <div className="relative grid items-stretch gap-4 lg:grid-cols-2 lg:gap-24">
      <Reveal className="h-full">
        <div className="flex h-full flex-col rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-navy"><Paw className="h-6 w-6" strokeWidth={1.8} /></span>
            <h3 className="font-heading text-2xl text-navy">{vet.title}</h3>
          </div>
          <p className="mt-5 font-semibold text-navy">{vet.lead}</p>
          <ul className="mt-4 space-y-3">
            {vet.items.map((it, i) => {
              const Icon = iconFor(it.icon);
              return (
                <motion.li key={it.text} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: 0.1 + i * 0.1 }} className="flex items-center gap-4 rounded-2xl bg-canvas px-4 py-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-gold-dark shadow-soft"><Icon className="h-5 w-5" strokeWidth={1.8} /></span>
                  <span className="text-navy">{it.text}</span>
                </motion.li>
              );
            })}
          </ul>
          <p className="mt-auto border-l-2 border-gold pt-6 pl-4 text-steel">{vet.note}</p>
        </div>
      </Reveal>

      <Badge className="flex lg:hidden" />
      <Badge className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:flex" />

      <Reveal delay={0.12} className="h-full">
        <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-navy p-6 text-white sm:p-8">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/15 blur-[70px]" />
          <div className="relative flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-navy"><Shield className="h-6 w-6" strokeWidth={1.8} /></span>
            <h3 className="font-heading text-2xl">{liability.title}</h3>
          </div>
          <p className="relative mt-5 text-white/85">{liability.p}</p>
          <ul className="relative mt-6 space-y-3">
            {liability.chips.map((t) => (
              <li key={t} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3">
                <Users className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.8} />
                <span className="font-semibold">{t}</span>
              </li>
            ))}
          </ul>
          <div className="relative flex flex-1 items-center justify-center gap-2 py-8 sm:gap-4">
            {liability.flow.map((f, i) => {
              const FIcon = iconFor(f.icon);
              return (
                <div key={f.label} className="flex items-center gap-2 sm:gap-4">
                  {i > 0 && <ArrowRight className="h-5 w-5 shrink-0 text-gold" strokeWidth={2.2} />}
                  <div className="flex flex-col items-center gap-2 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-gold"><FIcon className="h-7 w-7" strokeWidth={1.7} /></span>
                    <span className="text-xs font-semibold text-white/80">{f.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="relative border-l-2 border-gold pl-4 text-white/80">{liability.p2}</p>
        </div>
      </Reveal>
    </div>
  );
}

// Τρεις κάρτες ειδών: οι δύο με συμπαγές περίγραμμα, η τρίτη διακεκομμένη (χρειάζεται ξεχωριστή διερεύνηση).
export function PetKinds({ fits }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-3">
      {fits.kinds.map((k, i) => {
        const Icon = iconFor(k.icon);
        return (
          <motion.li key={k.label} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} whileHover={{ y: -6 }} className={cn("group rounded-3xl p-6 text-center transition-shadow hover:shadow-soft-lg", k.open ? "border-2 border-gold/60 bg-white" : "border-2 border-dashed border-navy/25 bg-canvas")}>
            <motion.span whileHover={{ rotate: [0, -10, 10, -6, 0] }} transition={{ duration: 0.6 }} className={cn("mx-auto flex h-20 w-20 items-center justify-center rounded-full", k.open ? "bg-navy text-gold" : "bg-white text-navy shadow-soft")}>
              <Icon className="h-10 w-10" strokeWidth={1.6} />
            </motion.span>
            <p className="mt-5 font-heading text-2xl text-navy">{k.label}</p>
            <p className="mt-2 text-sm leading-relaxed text-steel">{k.text}</p>
          </motion.li>
        );
      })}
    </ul>
  );
}

// «Τι συζητάμε»: πέντε αριθμημένες γραμμές.
export function DiscussList({ fits }) {
  return (
    <div className="h-full rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-8">
      <p className="font-heading text-xl text-navy">{fits.discussTitle}</p>
      <ol className="mt-5 divide-y divide-border">
        {fits.discuss.map((d, i) => {
          const Icon = iconFor(d.icon);
          return (
            <motion.li key={d.title} initial={{ opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold font-heading text-sm text-navy">{i + 1}</span>
              <span className="flex-1">
                <span className="block font-semibold text-navy">{d.title}</span>
                <span className="block text-sm text-steel">{d.text}</span>
              </span>
              <Icon className="hidden h-5 w-5 shrink-0 text-gold-dark sm:block" strokeWidth={1.75} />
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

// «Τι χρειάζεται προσοχή»: μονοπάτι με τρία σημεία, μια πατούσα που περπατά στο ενεργό και «δελτίο ελέγχου» με
// τσεκάρισμα των σημείων (δεν αποθηκεύεται τίποτα).
export function AttentionTabs({ attention }) {
  const n = attention.tabs.length;
  const [i, setI] = useState(0);
  const [done, setDone] = useState({});
  const cur = attention.tabs[i];
  const total = cur.box.length;
  const ticked = cur.box.filter((_, k) => done[i + "-" + k]).length;
  const toggle = (k) => setDone((d) => ({ ...d, [i + "-" + k]: !d[i + "-" + k] }));
  const centre = (k) => (100 / (2 * n)) * (2 * k + 1);
  const step = 100 / n;
  return (
    <div>
      {/* μονοπάτι */}
      <div className="relative mx-auto mt-10 max-w-3xl">
        <div aria-hidden="true" className="absolute top-[3.25rem] h-1 rounded-full bg-border" style={{ left: centre(0) + "%", right: centre(0) + "%" }} />
        <motion.div aria-hidden="true" className="absolute top-[3.25rem] h-1 rounded-full bg-gold" initial={false} animate={{ width: i * step + "%" }} transition={{ type: "spring", stiffness: 140, damping: 22 }} style={{ left: centre(0) + "%" }} />
        <motion.span aria-hidden="true" className="absolute top-0 -ml-3 text-gold-dark" initial={false} animate={{ left: centre(i) + "%", y: [0, -4, 0] }} transition={{ left: { type: "spring", stiffness: 140, damping: 20 }, y: { duration: 0.9, repeat: Infinity } }}>
          <PawPrint className="h-6 w-6" strokeWidth={2.2} />
        </motion.span>
        <div role="tablist" className="relative grid" style={{ gridTemplateColumns: "repeat(" + n + ", 1fr)" }}>
          {attention.tabs.map((t, k) => {
            const Icon = iconFor(t.icon);
            const on = k === i;
            const past = k < i;
            return (
              <button key={t.title} role="tab" aria-selected={on} type="button" onClick={() => setI(k)} className="group flex flex-col items-center px-1 pt-8 text-center">
                <span className={cn("relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 transition-all duration-300", on ? "scale-110 border-gold bg-navy text-gold shadow-soft-lg" : past ? "border-gold bg-gold text-navy" : "border-border bg-white text-navy group-hover:border-gold/60")}>
                  {past ? <Check className="h-6 w-6" strokeWidth={3} /> : <Icon className="h-6 w-6" strokeWidth={1.8} />}
                </span>
                <span className={cn("mt-3 hidden max-w-[11rem] text-sm font-semibold leading-snug transition-colors sm:block", on ? "text-navy" : "text-steel group-hover:text-navy")}>{t.title}</span>
                <span className={cn("mt-2 text-xs font-bold sm:hidden", on ? "text-navy" : "text-steel")}>{k + 1}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* δελτίο ελέγχου */}
      <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-white shadow-soft-lg">
        <div className="flex items-center justify-between gap-3 bg-navy px-5 py-3 text-white sm:px-8">
          <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-gold"><ClipboardCheck className="h-4 w-4" strokeWidth={2} />ΔΕΛΤΙΟ ΕΛΕΓΧΟΥ</span>
          <span className="text-xs font-bold text-white/70">{i + 1} / {n}</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.28 }} className={cn("grid items-stretch gap-6 p-5 sm:p-8 lg:gap-10", cur.question ? "lg:min-h-[22rem]" : "lg:min-h-[22rem] lg:grid-cols-[1.05fr_0.95fr]")}>
            <div className="flex flex-col">
              <p className="font-heading text-2xl text-navy sm:text-3xl">{cur.title}</p>
              <div className="mt-4 space-y-3 text-steel">{cur.paras.map((p) => <p key={p}>{p}</p>)}</div>
              {cur.warn && (
                <p className="mt-auto flex items-start gap-3 rounded-2xl border border-gold/50 bg-gold-light p-4 font-semibold text-navy">
                  <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" strokeWidth={2} />{cur.warn}
                </p>
              )}
            </div>
            <div className="flex flex-col rounded-2xl bg-canvas p-5 sm:p-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-gold-dark">{cur.boxTitle.toUpperCase()}</p>
              <ul className={cn("mt-4", cur.question ? "grid gap-2.5 sm:grid-cols-2" : "space-y-2.5")}>
                {cur.box.map((b, k) => {
                  const on = !!done[i + "-" + k];
                  return (
                    <li key={b}>
                      <button type="button" onClick={() => toggle(k)} aria-pressed={on} className={cn("flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors", on ? "border-gold bg-gold-light" : "border-border bg-white hover:border-gold/60")}>
                        <span className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors", on ? "border-gold bg-gold text-navy" : "border-navy/30 text-transparent")}><Check className="h-3.5 w-3.5" strokeWidth={3.5} /></span>
                        <span className={cn("leading-snug text-navy", on && "font-semibold")}>{b}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-auto pt-5">
                <div className="flex items-center justify-between text-xs font-semibold text-steel">
                  <span>Ελέγχθηκαν</span><span>{ticked} από {total}</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-border">
                  <motion.div className="h-full rounded-full bg-gold" initial={false} animate={{ width: (ticked / total) * 100 + "%" }} transition={{ duration: 0.35 }} />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center justify-between border-t border-border px-5 py-3.5 sm:px-8">
          <button type="button" onClick={() => setI((k) => Math.max(0, k - 1))} disabled={i === 0} className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-opacity disabled:opacity-30"><ArrowLeft className="h-4 w-4" />Προηγούμενο</button>
          <button type="button" onClick={() => setI((k) => Math.min(n - 1, k + 1))} disabled={i === n - 1} className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-opacity disabled:opacity-30">Επόμενο<ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>
      <Reveal className="mt-6"><p className="border-l-2 border-gold pl-4 text-steel">{attention.closing}</p></Reveal>
    </div>
  );
}

// «Ασφάλιστρο + ό,τι πληρώνετε εσείς = συνολικό κόστος».
export function CostEquation({ cost }) {
  const [a, b, c] = cost.equation;
  const Tile = ({ item, dark = false, delay = 0 }) => {
    const Icon = iconFor(item.icon);
    return (
      <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.45, delay }} className={cn("flex flex-1 items-center gap-4 rounded-2xl p-5", dark ? "bg-navy text-white shadow-soft-lg" : "border border-border bg-white shadow-soft")}>
        <span className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-xl", dark ? "bg-gold text-navy" : "bg-gold-light text-gold-dark")}><Icon className="h-6 w-6" strokeWidth={1.8} /></span>
        <span className="font-semibold leading-snug">{item.label}</span>
      </motion.div>
    );
  };
  const Op = ({ icon: OpIcon }) => <span aria-hidden="true" className="mx-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-navy"><OpIcon className="h-5 w-5" strokeWidth={3} /></span>;
  return (
    <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center md:gap-4">
      <Tile item={a} />
      <Op icon={Plus} />
      <Tile item={b} delay={0.12} />
      <Op icon={Equal} />
      <Tile item={c} dark delay={0.24} />
    </div>
  );
}

// Διαδρομή «σπίτι → κτηνίατρος» με πατούσα που κινείται πάνω στη διακεκομμένη γραμμή.
export function RouteVisual() {
  const Home = iconFor("Home");
  const Vet = iconFor("Stethoscope");
  const Paw = iconFor("PawPrint");
  return (
    <div aria-hidden="true" className="mt-8 flex items-center gap-3">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-navy shadow-soft"><Home className="h-6 w-6" strokeWidth={1.8} /></span>
      <div className="relative h-8 flex-1">
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-navy/35" />
        <motion.span className="absolute top-1/2 -mt-3 text-gold-dark" initial={{ left: "0%", opacity: 0 }} animate={{ left: ["0%", "88%"], opacity: [0, 1, 1, 0] }} transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}>
          <Paw className="h-6 w-6" strokeWidth={2} />
        </motion.span>
      </div>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-gold shadow-soft"><Vet className="h-6 w-6" strokeWidth={1.8} /></span>
    </div>
  );
}

// Τρία βήματα μετά την έκδοση (σε σκούρο φόντο).
export function AfterSteps({ steps }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-3">
      {steps.map((s, i) => {
        const Icon = iconFor(s.icon);
        return (
          <li key={s.text} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3.5 sm:flex-col sm:text-center">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-navy"><Icon className="h-5 w-5" strokeWidth={1.9} /></span>
            <span className="text-sm font-semibold leading-snug"><span className="text-gold">{i + 1}. </span>{s.text}</span>
          </li>
        );
      })}
    </ol>
  );
}
