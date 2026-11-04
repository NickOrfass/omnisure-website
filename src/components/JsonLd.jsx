import { useEffect } from "react";

// Προσθέτει δομημένα δεδομένα JSON-LD στο <head> όσο η σελίδα είναι ανοιχτή.
export default function JsonLd({ data, id }) {
  useEffect(() => {
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = id;
    el.text = JSON.stringify(data);
    document.head.appendChild(el);
    return () => el.remove();
  }, [data, id]);
  return null;
}
