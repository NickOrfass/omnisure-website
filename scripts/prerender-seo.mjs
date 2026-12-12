// Writes a static dist/<route>.html (with the page text) for every SEO route, plus 404.html, with that route's
// title, description, canonical and social tags already in the HTML. Crawlers that
// don't run JavaScript (social previews, many AI bots) then see the right metadata.
// The React app still mounts on top of the same HTML at runtime.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { SEO_KEYWORDS, SEO_ROUTES, SITE_URL } from "../src/lib/seo.js";
import { INSURANCE_PAGES } from "../src/lib/insurance/index.js";
import { CLAIMS } from "../src/lib/insurance/claims.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const template = readFileSync(path.join(distDir, "index.html"), "utf8");

const escapeAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
// Ίδια αποδοχή χαρακτήρων με τη React, ώστε να συγκρίνονται σωστά οι απαντήσεις του FAQ.
const escapeText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");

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
const HOME_SHELL = `<div class="sh"></div><div class="sp"><img src="${HERO_IMG}" alt="" fetchpriority="high" decoding="async" /><div class="so"></div></div>`;
const HOME_STYLE = "<style>.sh{height:81px;background:#fff}.sp{position:relative;overflow:hidden;background:#13395e;min-height:747px}.sp img{position:absolute;inset:-1.5rem;width:calc(100% + 3rem);height:calc(100% + 3rem);max-width:none;object-fit:cover;object-position:72% center;transform:scale(1.14)}.so{position:absolute;inset:0;background:linear-gradient(to right,rgba(19,57,94,.9),rgba(19,57,94,.6),rgba(19,57,94,.1))}@media(min-width:1024px){.sh{height:97px}.sp{min-height:calc(100vh - 6rem)}.sp img{object-position:center}}</style>";

// Το κείμενο κάθε σελίδας σε απλό HTML: χωρίς στυλ, εικόνες, εικονίδια και φόρμες· μένουν επικεφαλίδες, κείμενα, λίστες και links.
const { render } = await import(pathToFileURL(path.join(root, "node_modules/.ssr/entry-server.js")));

function toPlain(html) {
  let out = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|svg|form|template)\b[\s\S]*?<\/\1>/g, "")
    .replace(/<(img|input|br|hr|source)\b[^>]*>/g, "")
    .replace(/<\/?(div|span|button|picture|figure|section|article)\b[^>]*>/g, " ")
    .replace(/<a\b[^>]*?\shref="([^"]*)"[^>]*>/g, '<a href="$1">')
    .replace(/<(?!a )([a-z][a-z0-9]*)\b[^>]*?(\/?)>/g, "<$1$2>")
    .replace(/&nbsp;|\u00a0/g, " ")
    .replace(/\s+/g, " ");
  for (let before = ""; before !== out; ) {
    before = out;
    out = out.replace(/<([a-z][a-z0-9]*)(?: href="[^"]*")?>\s*<\/\1>/g, "");
  }
  // Το «O» του logo είναι εικόνα· στο απλό κείμενο γράφεται ολόκληρο το όνομα.
  return out.replace(/\bmni sure\b/g, "Omnisure").trim();
}

// Όσες απαντήσεις FAQ είναι κλειστές (δεν αποδίδονται) προστίθενται από τα δεδομένα της σελίδας.
const FAQ_BY_ROUTE = Object.fromEntries([...INSURANCE_PAGES, CLAIMS].map((p) => [p.path, p.faq ?? []]));

async function staticText(route) {
  const body = toPlain(await render(route));
  if (!body.includes("<h1>")) throw new Error(`prerender-seo: no <h1> rendered for ${route}`);
  const missing = (FAQ_BY_ROUTE[route] ?? []).filter((f) => !body.includes(escapeText(f.a)));
  const faq = missing.map((f) => `<h3>${escapeText(f.q)}</h3><p>${escapeText(f.a)}</p>`).join("");
  // Κρυμμένο όσο τρέχει JavaScript (η React το αντικαθιστά)· χωρίς JavaScript εμφανίζεται κανονικά.
  return `<div class="seo-static">${body}${faq}</div>`;
}

const STATIC_STYLE =
  "<style>.seo-static{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}</style>" +
  "<noscript><style>.seo-static{position:static;width:auto;height:auto;overflow:visible;clip:auto;max-width:800px;margin:0 auto;padding:24px}</style></noscript>";

const withRoot = (html, content) => html.replace('<div id="root"></div>', () => `<div id="root">${content}</div>`).replace("</head>", () => STATIC_STYLE + "</head>");

for (const [route, meta] of Object.entries(SEO_ROUTES)) {
  if (route === "/") {
    const home = withRoot(applyMeta(template, route, meta), HOME_SHELL + (await staticText(route))).replace("</head>", HOME_STYLE + '<link rel="preload" as="image" href="' + HERO_IMG + '" fetchpriority="high" /></head>');
    writeFileSync(path.join(distDir, "index.html"), home);
    continue;
  }
  const page = withRoot(applyMeta(template, route, meta), await staticText(route));
  // Αρχείο <διαδρομή>.html (όχι φάκελος), ώστε ο server να το δίνει στη διεύθυνση χωρίς τελική κάθετο, όπως στο canonical και το sitemap.
  const file = path.join(distDir, route.slice(1) + ".html");
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, page);
}


// Σελίδα 404: ο server τη δίνει με κωδικό 404 για κάθε άγνωστη διεύθυνση.
const notFoundTitle = "Η σελίδα δεν βρέθηκε | Omnisure, Insurance Agency";
const notFound = withRoot(template, await staticText("/404"))
  .replace(/<title>[\s\S]*?<\/title>/, `<title>${notFoundTitle}</title>`)
  .replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />')
  .replace(/\s*<link rel="canonical" href="[^"]*" \/>/, "");
writeFileSync(path.join(distDir, "404.html"), notFound);

const written = Object.keys(SEO_ROUTES).length;
console.log(`prerender-seo: wrote ${written} route pages to dist/`);
if (!existsSync(path.join(distDir, "sitemap.xml"))) {
  console.warn("prerender-seo: dist/sitemap.xml missing; check public/ was copied");
}
