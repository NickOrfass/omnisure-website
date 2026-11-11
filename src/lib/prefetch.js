// Μετά τη φόρτωση της αρχικής, κατεβάζει στο παρασκήνιο τα υπόλοιπα κομμάτια του site, ώστε η αλλαγή σελίδας να είναι άμεση.
const pages = import.meta.glob("../pages/*.jsx");

export function prefetchPages() {
  const run = () => Object.values(pages).forEach((load) => load().catch(() => {}));
  const start = () => ("requestIdleCallback" in window ? window.requestIdleCallback(run, { timeout: 4000 }) : setTimeout(run, 2000));
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
}
