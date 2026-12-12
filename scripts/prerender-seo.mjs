// Writes a static dist/<route>/index.html for every SEO route, with that route's
// title, description, canonical and social tags already in the HTML. Crawlers that
// don't run JavaScript (social previews, many AI bots) then see the right metadata.
// The React app still mounts on top of the same HTML at runtime.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SEO_KEYWORDS, SEO_ROUTES, SITE_URL } from "../src/lib/seo.js";
import { INSURANCE_PAGES } from "../src/lib/insurance/index.js";
import { CLAIMS } from "../src/lib/insurance/claims.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const template = readFileSync(path.join(distDir, "index.html"), "utf8");

// Ο H1 κάθε σελίδας ασφάλισης είναι ο ίδιος με αυτόν της σελίδας. Για τις υπόλοιπες διαδρομές χρησιμοποιείται ο τίτλος χωρίς την ονομασία του site.
const H1_BY_ROUTE = Object.fromEntries([...INSURANCE_PAGES, CLAIMS].map((p) => [p.path, p.hero.h1]));
const escapeText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const escapeAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function applyMeta(html, route, meta) {
  const url = `${SITE_URL}${route}`;
  const t = escapeAttr(meta.title);
  const d = escapeAttr(meta.description);
  const replacements = [
    [/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`],
    [/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${d}" />`],
    [/<meta name="keywords" content="[^"]*" \/>/, `<meta name="keywords" content="${escapeAttr(SEO_KEYWORDS)}" />`],
    [/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`],
    [/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`],
    [/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${t}" />`],
    [/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${d}" />`],
    [/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${t}" />`],
    [/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${d}" />`],
  ];
  let out = html;
  if (meta.jsonLd) out = out.replace("</head>", `<script type=\"application/ld+json\">${JSON.stringify(meta.jsonLd)}</script></head>`);
  for (const [pattern, replacement] of replacements) {
    if (!pattern.test(out)) throw new Error(`prerender: pattern not found for ${route}: ${pattern}`);
    out = out.replace(pattern, replacement);
  }
  return out;
}

// Στατική «σκιά» της αρχικής: λευκή μπάρα με το ύψος του header και η φωτογραφία του hero, ώστε το πρώτο σχέδιο και το LCP
// να μη χρειάζονται JavaScript. Η React την αντικαθιστά με createRoot· οι διαστάσεις και το ζουμ ταιριάζουν με το HeroV2.
const HERO_IMG = "/images/home/asfalistiko-praktoreio-elefsina-oikogeneia.webp";
const HOME_H1 = '<h1 style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap">Omnisure | Ασφαλιστικό Πρακτορείο: Τι θέλετε να προστατεύσετε;</h1>';
const HOME_SHELL = `<div class="sh"></div><div class="sp"><img src="${HERO_IMG}" alt="" fetchpriority="high" decoding="async" /><div class="so"></div></div>`;
const HOME_STYLE = "<style>.sh{height:81px;background:#fff}.sp{position:relative;overflow:hidden;background:#13395e;min-height:747px}.sp img{position:absolute;inset:-1.5rem;width:calc(100% + 3rem);height:calc(100% + 3rem);max-width:none;object-fit:cover;object-position:72% center;transform:scale(1.14)}.so{position:absolute;inset:0;background:linear-gradient(to right,rgba(19,57,94,.9),rgba(19,57,94,.6),rgba(19,57,94,.1))}@media(min-width:1024px){.sh{height:97px}.sp{min-height:calc(100vh - 6rem)}.sp img{object-position:center}}</style>";

for (const [route, meta] of Object.entries(SEO_ROUTES)) {
  if (route === "/") {
    // Στατικό H1 για crawlers χωρίς JavaScript. Η React το αντικαθιστά με createRoot μόλις φορτώσει.
    const home = applyMeta(template, route, meta).replace('<div id="root"></div>', '<div id="root">' + HOME_H1 + HOME_SHELL + '</div>').replace("</head>", HOME_STYLE + '<link rel="preload" as="image" href="' + HERO_IMG + '" fetchpriority="high" /></head>');
    writeFileSync(path.join(distDir, "index.html"), home);
    continue;
  }
  // Στατικό H1 για crawlers χωρίς JavaScript. Η React το αντικαθιστά με createRoot μόλις φορτώσει.
  const h1 = escapeText(H1_BY_ROUTE[route] ?? meta.title.split(" |")[0]);
  const page = applyMeta(template, route, meta).replace('<div id="root"></div>', `<div id="root"><h1 style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap">${h1}</h1></div>`);
  // Αρχείο <διαδρομή>.html (όχι φάκελος), ώστε ο server να το δίνει στη διεύθυνση χωρίς τελική κάθετο, όπως στο canonical και το sitemap.
  const file = path.join(distDir, route.slice(1) + ".html");
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, page);
}

const written = Object.keys(SEO_ROUTES).length;
console.log(`prerender-seo: wrote ${written} route pages to dist/`);
if (!existsSync(path.join(distDir, "sitemap.xml"))) {
  console.warn("prerender-seo: dist/sitemap.xml missing; check public/ was copied");
}
