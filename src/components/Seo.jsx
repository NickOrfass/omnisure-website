import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SEO_ROUTES, SITE_URL } from "@/lib/seo";

// Syncs title, description, canonical and robots meta with the current route.
// Unknown paths (the 404 page) get noindex so they stay out of search results.
function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Η τελική κάθετος (π.χ. /car-insurance/) δεν αλλάζει σελίδα· χωρίς αυτό η σελίδα έπαιρνε noindex σαν 404.
    const path = pathname.replace(/\/+$/, "") || "/";
    const route = SEO_ROUTES[path];
    const url = `${SITE_URL}${path}`;

    if (!route) {
      document.title = "Η σελίδα δεν βρέθηκε | Omnisure, Insurance Agency";
      setMeta('meta[name="robots"]', "content", "noindex, nofollow");
      return;
    }

    document.title = route.title;
    setMeta('meta[name="description"]', "content", route.description);
    setMeta('meta[name="robots"]', "content", "index, follow");
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:title"]', "content", route.title);
    setMeta('meta[property="og:description"]', "content", route.description);
    setMeta('meta[name="twitter:title"]', "content", route.title);
    setMeta('meta[name="twitter:description"]', "content", route.description);
  }, [pathname]);

  return null;
}
