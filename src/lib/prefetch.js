// Κατεβάζει στο παρασκήνιο τα υπόλοιπα κομμάτια του site, ώστε η αλλαγή σελίδας να είναι άμεση. Ξεκινά μόλις ο επισκέπτης
// αγγίξει ή κινήσει κάτι στη σελίδα (ή 10 δευτ. μετά τη φόρτωση), ώστε να μη συναγωνίζεται την αρχική φόρτωση.
const pages = import.meta.glob("../pages/*.jsx");

export function prefetchPages() {
  let started = false;
  const events = ["pointerdown", "pointermove", "touchstart", "keydown", "scroll"];
  const run = () => {
    if (started) return;
    started = true;
    events.forEach((e) => window.removeEventListener(e, run));
    const go = () => Object.values(pages).forEach((load) => load().catch(() => {}));
    if ("requestIdleCallback" in window) window.requestIdleCallback(go, { timeout: 2000 });
    else setTimeout(go, 500);
  };
  const arm = () => {
    events.forEach((e) => window.addEventListener(e, run, { passive: true, once: false }));
    setTimeout(run, 10000);
  };
  if (document.readyState === "complete") arm();
  else window.addEventListener("load", arm, { once: true });
}
