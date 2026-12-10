// Αποστολή αιτημάτων προσφοράς. Βάλτε εδώ το endpoint του Formspree (https://formspree.io/f/…).
// Όσο είναι κενό, η φόρμα μόνο προσομοιώνει την αποστολή: ΔΕΝ φτάνει κανένα μήνυμα.
export const FORM_ENDPOINT = "";

export async function sendQuote(data) {
  if (!FORM_ENDPOINT) {
    await new Promise((r) => setTimeout(r, 900));
    return;
  }
  const res = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("send failed: " + res.status);
}
