import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import { iconFor } from "@/components/insurance/icons";

// Τρεις στοίβες νομισμάτων «πέφτουν» και στοιβάζονται, μια γραμμή ανάπτυξης σχεδιάζεται από πάνω τους, το καπέλο αποφοίτησης
// προσγειώνεται στην κορυφή και ένα βλαστάρι μεγαλώνει. Η σκηνή επαναλαμβάνεται κάθε 11 δευτερόλεπτα.
// Διακοσμητικό (aria-hidden), χωρίς εικόνα. Με reduced motion μένει στατικό στο τελικό σχήμα.
const STACKS = [
  { x: 150, n: 3 },
  { x: 280, n: 5 },
  { x: 410, n: 7 },
];
const CYCLE = 11;
const f = (n) => Math.min(n, 0.999).toFixed(3);
const FADE_KT = (t0) => `0;${f(t0)};${f(t0 + 0.02)};0.88;0.97;1`;

function Coin({ x, y, t0, live }) {
  const t1 = t0 + 0.04, t2 = t0 + 0.055, t3 = t0 + 0.07;
  return (
    <g opacity={live ? 0 : 1}>
      {live && <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes={FADE_KT(t0)} dur={`${CYCLE}s`} repeatCount="indefinite" />}
      {live && <animateTransform attributeName="transform" type="translate" values="0 -110;0 -110;0 0;0 -7;0 0;0 0" keyTimes={`0;${f(t0)};${f(t1)};${f(t2)};${f(t3)};1`} calcMode="spline" keySplines="0 0 1 1;0.55 0 1 0.45;0.2 0.6 0.4 1;0.5 0 0.8 0.5;0 0 1 1" dur={`${CYCLE}s`} repeatCount="indefinite" />}
      <ellipse cx={x} cy={y + 9} rx="46" ry="14" fill="#a8741a" />
      <rect x={x - 46} y={y - 3} width="92" height="12" fill="#c98a1e" />
      <ellipse cx={x} cy={y - 3} rx="46" ry="14" fill="#E8A020" stroke="#14305f" strokeOpacity="0.35" strokeWidth="1.5" />
      <ellipse cx={x - 12} cy={y - 5} rx="14" ry="3.5" fill="#fff" opacity="0.28" />
    </g>
  );
}

function Spark({ x, y, at, live }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={live ? 0 : 0.95}>
      <path d="M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3 Z" fill="#fff">
        {live && <animateTransform attributeName="transform" type="scale" values="0;0;1.1;0;0" keyTimes={`0;${f(at)};${f(at + 0.03)};${f(at + 0.07)};1`} dur={`${CYCLE}s`} repeatCount="indefinite" />}
      </path>
      {live && <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes={FADE_KT(at)} dur={`${CYCLE}s`} repeatCount="indefinite" />}
    </g>
  );
}

function CoinScene({ className = "" }) {
  const live = !useReducedMotion();
  let order = 0;
  const last = 14 * 0.32 / CYCLE;
  const capAt = last + 0.07;
  return (
    <svg viewBox="0 0 560 420" className={className} aria-hidden="true" role="presentation">
      <circle cx="280" cy="210" r="188" fill="#E8A020" opacity="0.1">
        {live && <animate attributeName="r" values="182;194;182" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" keyTimes="0;0.5;1" />}
      </circle>
      <ellipse cx="280" cy="368" rx="238" ry="18" fill="#000" opacity="0.18" />
      <path d="M52 366 H508" stroke="#E8A020" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />

      {STACKS.map((s) =>
        Array.from({ length: s.n }, (_, i) => {
          const k = order++;
          return <Coin key={s.x + "-" + i} x={s.x} y={346 - i * 21} t0={(k * 0.32) / CYCLE} live={live} />;
        })
      )}

      {/* γραμμή ανάπτυξης που σχεδιάζεται */}
      <g opacity={live ? 0 : 1}>
        {live && <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes={`0;0.18;0.2;0.88;0.97;1`} dur={`${CYCLE}s`} repeatCount="indefinite" />}
        <path d="M96 258 Q220 206 352 126" pathLength="1" fill="none" stroke="#E8A020" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="1" strokeDashoffset={live ? 1 : 0}>
          {live && <animate attributeName="stroke-dashoffset" values="1;1;0;0" keyTimes={`0;0.18;${f(capAt)};1`} dur={`${CYCLE}s`} repeatCount="indefinite" calcMode="spline" keySplines="0 0 1 1;0.4 0 0.2 1;0 0 1 1" />}
        </path>
        <path d="M340 118 L356 124 L348 139" fill="none" stroke="#E8A020" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" opacity={live ? 0 : 1}>
          {live && <animate attributeName="opacity" values="0;0;1;1" keyTimes={`0;${f(capAt - 0.01)};${f(capAt + 0.01)};1`} dur={`${CYCLE}s`} repeatCount="indefinite" />}
        </path>
      </g>

      {/* καπέλο αποφοίτησης: προσγειώνεται και μετά αιωρείται */}
      <g transform="translate(410 160)" opacity={live ? 0 : 1}>
        {live && <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes={FADE_KT(last)} dur={`${CYCLE}s`} repeatCount="indefinite" />}
        <g>
          {live && <animateTransform attributeName="transform" type="translate" values="0 -70;0 -70;0 0;0 -10;0 0;0 0" keyTimes={`0;${f(last)};${f(last + 0.04)};${f(last + 0.06)};${f(last + 0.08)};1`} calcMode="spline" keySplines="0 0 1 1;0.55 0 1 0.45;0.2 0.6 0.4 1;0.5 0 0.8 0.5;0 0 1 1" dur={`${CYCLE}s`} repeatCount="indefinite" />}
          <g>
            {live && <animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" dur="2.6s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" keyTimes="0;0.5;1" />}
            <path d="M0 -26 L52 -4 L0 18 L-52 -4 Z" fill="#fff" />
            <path d="M-30 6 V30 Q0 46 30 30 V6 L0 18 Z" fill="#fff" opacity="0.85" />
            <path d="M52 -4 V24" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            <circle cx="52" cy="28" r="5" fill="#E8A020">
              {live && <animateTransform attributeName="transform" type="rotate" values="-8 52 24;8 52 24;-8 52 24" dur="1.8s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" keyTimes="0;0.5;1" />}
            </circle>
          </g>
        </g>
      </g>

      <Spark x={478} y={178} at={capAt + 0.02} live={live} />
      <Spark x={336} y={150} at={capAt + 0.05} live={live} />
      <Spark x={462} y={96} at={capAt + 0.08} live={live} />

      {/* βλαστάρι που μεγαλώνει και λικνίζεται */}
      <g transform="translate(56 346)">
        <g>
          {live && <animateTransform attributeName="transform" type="rotate" values="-3 0 0;3 0 0;-3 0 0" dur="3.4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" keyTimes="0;0.5;1" />}
          <path d="M0 0 Q2 -22 0 -44" fill="none" stroke="#7cc47a" strokeWidth="5" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={live ? 1 : 0}>
            {live && <animate attributeName="stroke-dashoffset" values="1;1;0;0;1;1" keyTimes="0;0.02;0.14;0.88;0.97;1" dur={`${CYCLE}s`} repeatCount="indefinite" calcMode="spline" keySplines="0 0 1 1;0.3 0 0.3 1;0 0 1 1;0 0 1 1;0 0 1 1" />}
          </path>
          <g transform="translate(0 -30)">
            <g opacity={live ? 0 : 1}>
              {live && <animateTransform attributeName="transform" type="scale" values="0;0;1.15;1;1;0;0" keyTimes="0;0.12;0.18;0.2;0.88;0.97;1" dur={`${CYCLE}s`} repeatCount="indefinite" />}
              {live && <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.12;0.14;0.88;0.97;1" dur={`${CYCLE}s`} repeatCount="indefinite" />}
              <path d="M0 0 Q-22 -4 -26 -22 Q-6 -22 0 0 Z" fill="#7cc47a" />
              <path d="M0 -8 Q20 -10 26 -28 Q6 -30 0 -8 Z" fill="#9bd698" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}

const cta = "group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-gold-dark";

export function SavingsHero({ hero }) {
  return (
    <section className="relative overflow-hidden bg-navy pt-14 pb-12 text-white lg:pt-36 lg:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-10 h-72 w-72 rounded-full border border-gold/15" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-44 top-10 h-96 w-96 rounded-full border border-gold/10" />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <SectionLabel>{hero.label}</SectionLabel>
          <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">{hero.h1}</h1>
          <p className="mt-4 max-w-lg text-lg text-white/75">{hero.sub}</p>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-gold">{hero.questionsTitle}</p>
          <ul className="mt-3 grid max-w-md gap-2">
            {hero.questions.map((q, i) => {
              const Icon = iconFor(q.icon);
              return (
                <motion.li key={q.text} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, delay: 0.35 + i * 0.12 }} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold text-navy"><Icon className="h-4 w-4" strokeWidth={1.9} /></span>
                  <span className="text-[0.95rem] font-semibold leading-snug">{q.text}</span>
                </motion.li>
              );
            })}
          </ul>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link to="/contact" className={cta}>{hero.button} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <a href="#how" className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">{hero.cta2}</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <CoinScene className="mx-auto w-full max-w-[560px]" />
        </motion.div>
      </div>
    </section>
  );
}
