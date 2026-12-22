import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, Clock, ChevronDown, ArrowRight } from "lucide-react";
import Logo from "@/components/Logo";
import { NAV_LINKS, PERSONAL_INSURANCE, BUSINESS_INSURANCE, CONTACT } from "@/lib/brand";
import { cn, upperNoTones } from "@/lib/utils";
import { insurancePath } from "@/lib/insurance";
import { iconFor } from "@/components/insurance/icons";

function MegaItem({ item, to, onClick }) {
  const Icon = iconFor(item.icon);
  return (
    <li>
      <Link to={to} onClick={onClick} className="group flex h-full items-center gap-3 rounded-xl px-2.5 py-1.5 text-sm text-ink transition-colors hover:bg-navy-light hover:text-navy">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-navy transition-colors group-hover:bg-navy group-hover:text-gold"><Icon className="h-4 w-4" strokeWidth={1.8} /></span>
        <span className="leading-snug">{item.title}</span>
      </Link>
    </li>
  );
}

const CONTACT_ITEMS = [
  { icon: Mail, label: "Email", value: CONTACT.email, href: CONTACT.emailHref },
  { icon: Phone, label: "Τηλέφωνο", value: CONTACT.phone, href: CONTACT.phoneHref },
  { icon: Clock, label: "Ώρες λειτουργίας", value: CONTACT.hours },
];

// Έξω από το component, ώστε να επιβιώνει αν το Header ξαναστηθεί κατά την αλλαγή σελίδας.
const menuHold = { until: 0 };
const TOP_BAR_HEIGHT = 96; // px, matches the top info bar's lg:h-24

export default function Header() {
  const [scrollY, setScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // path of the desktop mega/dropdown currently hovered
  const [mobileOpenMenu, setMobileOpenMenu] = useState(null); // path of the mobile submenu currently expanded
  const location = useLocation();
  // Μετά από κλικ σε στοιχείο του μενού, δεν ξανανοίγει για λίγο (αλλιώς ο δείκτης που μένει πάνω του το ανοίγει ξανά μόλις αλλάξει η σελίδα).
  const enterMenu = (path) => { if (Date.now() > menuHold.until) setOpenMenu(path); };
  const leaveMenu = () => { setOpenMenu(null); };
  const pickItem = () => { menuHold.until = Date.now() + 700; setOpenMenu(null); };

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setOpenMenu(null); }, [location.pathname]);
  useEffect(() => { document.body.style.overflow = mobileOpen ? "hidden" : ""; }, [mobileOpen]);

  const scrolled = scrollY > TOP_BAR_HEIGHT;
  // Nav bar tracks the top bar scrolling away 1:1, instead of snapping between two fixed positions.
  const navTop = Math.max(0, TOP_BAR_HEIGHT - scrollY);

  const navLinkText = "text-white/90 hover:text-gold-light";
  const navLinkActive = "text-gold font-semibold";

  return (
    <>
    <header className="relative z-50 bg-white">
      {/* Top info bar: logo + contact details */}
      <div className="border-b border-border">
        <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-5 sm:h-24 lg:px-8">
          <Link to="/" aria-label="Omnisure αρχική" className="shrink-0"><Logo /></Link>

          <div className="hidden items-center gap-8 lg:flex">
            {CONTACT_ITEMS.map((item) => {
              const Tag = item.href ? "a" : "span";
              return (
                <Tag key={item.label} {...(item.href ? { href: item.href } : {})} className={cn("flex items-center gap-3", item.href && "transition-colors hover:text-gold")}>
                  <item.icon className="h-6 w-6 shrink-0 text-navy" />
                  <span className="leading-tight">
                    <span className="block text-sm text-steel">{item.label}</span>
                    <span className="block text-base font-semibold text-navy">{item.value}</span>
                  </span>
                </Tag>
              );
            })}
          </div>

          <button onClick={() => setMobileOpen(true)} className="rounded-md p-2 text-navy lg:hidden" aria-label="Άνοιγμα μενού"><Menu className="h-6 w-6" /></button>
        </div>
      </div>
    </header>

    {/* Nav bar — always a translucent navy overlay so the page shows through slightly */}
    <div
      style={{ top: navTop }}
      className={cn("hidden lg:fixed lg:inset-x-0 lg:z-40 lg:block bg-navy/85 backdrop-blur-md transition-shadow duration-300", scrolled && "shadow-soft-lg")}
    >
        <div className="relative mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 lg:px-8">
          <nav className="flex h-full items-center gap-1">
            {NAV_LINKS.map((link) =>
              link.mega ? (
                <div key={link.path} className="flex h-full items-center" onMouseEnter={() => enterMenu(link.path)} onMouseLeave={leaveMenu}>
                  <Link to={link.path} className={cn("flex items-center gap-1 rounded-md px-4 py-2 text-sm font-medium transition-colors", navLinkText)}>
                    {link.label}
                    <ChevronDown className={cn("h-4 w-4 transition-transform", openMenu === link.path && "rotate-180")} />
                  </Link>
                  <AnimatePresence>
                    {openMenu === link.path && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15 }} className="absolute left-5 top-full w-[880px] max-w-[calc(100%-2.5rem)] pt-3 lg:left-8 lg:max-w-[calc(100%-4rem)]">
                        <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-soft-lg">
                          <div className="grid grid-cols-[2fr_1fr]">
                            <div className="flex flex-col p-6">
                              <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-gold">{upperNoTones("Ασφάλιση Ιδιωτών")}</p>
                              <ul className="grid flex-1 grid-flow-col grid-cols-2 gap-x-3 gap-y-1" style={{ gridTemplateRows: `repeat(${Math.ceil(PERSONAL_INSURANCE.length / 2)}, minmax(0, 1fr))` }}>
                                {PERSONAL_INSURANCE.map((item) => <MegaItem key={item.slug} item={item} to={insurancePath(item.slug, "/individual-insurance")} onClick={pickItem} />)}
                              </ul>
                            </div>
                            <div className="flex flex-col border-l border-border bg-canvas p-6">
                              <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-gold">{upperNoTones("Ασφάλιση Επιχειρήσεων")}</p>
                              <ul className="flex flex-1 flex-col justify-between gap-1">
                                {BUSINESS_INSURANCE.map((item) => <MegaItem key={item.slug} item={item} to={insurancePath(item.slug, "/business-insurance")} onClick={pickItem} />)}
                              </ul>
                            </div>
                          </div>
                          <Link to="/insurance-solutions" onClick={pickItem} className="group flex items-center justify-between border-t border-border bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-dark">
                            Δείτε όλες τις ασφαλιστικές λύσεις <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : link.dropdown ? (
                <div key={link.path} className="relative" onMouseEnter={() => enterMenu(link.path)} onMouseLeave={leaveMenu}>
                  <Link to={link.path} className={cn("flex items-center gap-1 rounded-md px-4 py-2 text-sm font-medium transition-colors", link.dropdown.some((d) => d.path === location.pathname) ? navLinkActive : navLinkText)}>
                    {link.label}
                    <ChevronDown className={cn("h-4 w-4 transition-transform", openMenu === link.path && "rotate-180")} />
                  </Link>
                  <AnimatePresence>
                    {openMenu === link.path && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15 }} className="absolute left-0 top-full w-56 pt-3">
                        <div className="rounded-2xl border border-border bg-white p-2 shadow-soft-lg">
                          {link.dropdown.map((item) => (
                            <Link key={item.path} to={item.path} onClick={pickItem} className="block rounded-md px-3 py-2.5 text-sm text-ink transition-colors hover:bg-navy-light hover:text-navy">{item.label}</Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link key={link.path} to={link.path} className={cn("relative rounded-md px-4 py-2 text-sm font-medium transition-colors", location.pathname === link.path ? navLinkActive : navLinkText)}>{link.label}</Link>
              )
            )}
          </nav>

          <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy shadow-soft transition-all hover:-translate-y-0.5 hover:bg-gold-dark">Ζητήστε Προσφορά<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></Link>
        </div>
      </div>

    {/* Small screens: quote button stuck to the top once the page is scrolled */}
    {location.pathname !== "/contact" && (
      <div className={cn("fixed inset-x-0 top-0 z-40 border-b border-border bg-white/95 px-4 py-2.5 shadow-soft backdrop-blur-md transition-all duration-300 lg:hidden", scrollY <= 500 && "invisible -translate-y-full")}>
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3">
          <Link to="/" aria-label="Omnisure αρχική" className="shrink-0"><Logo className="[&>span:first-child]:text-3xl [&>span:last-child]:text-[0.5rem] max-[359px]:[&>span:first-child]:text-2xl max-[359px]:[&>span:last-child]:text-[0.4rem]" /></Link>
          <Link to="/contact" className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-4 py-2.5 text-sm font-semibold text-navy max-[359px]:px-3 max-[359px]:text-[0.8rem]">Ζητήστε Προσφορά <ArrowRight className="h-4 w-4 max-[359px]:hidden" /></Link>
        </div>
      </div>
    )}

    <AnimatePresence>
      {mobileOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-canvas lg:hidden">
          <div className="flex h-20 items-center justify-between px-5">
            <Logo />
            <button onClick={() => setMobileOpen(false)} aria-label="Κλείσιμο μενού" className="rounded-md p-2 text-navy"><X className="h-6 w-6" /></button>
          </div>
          <nav className="flex flex-col gap-1 overflow-y-auto px-5 pb-8" style={{ maxHeight: "calc(100vh - 5rem)" }}>
            {NAV_LINKS.map((link) =>
              link.mega ? (
                <div key={link.path}>
                  <button onClick={() => setMobileOpenMenu((v) => (v === link.path ? null : link.path))} className="flex w-full items-center justify-between py-3 text-lg font-medium text-navy">{link.label}<ChevronDown className={cn("h-5 w-5 transition-transform", mobileOpenMenu === link.path && "rotate-180")} /></button>
                  {mobileOpenMenu === link.path && (
                    <div className="ml-3 border-l-2 border-gold/40 pl-4">
                      <Link to="/individual-insurance" className="block py-2 text-base text-steel">Ασφάλιση Ιδιωτών</Link>
                      <Link to="/business-insurance" className="block py-2 text-base text-steel">Ασφάλιση Επιχειρήσεων</Link>
                      <Link to="/insurance-solutions" className="block py-2 text-base text-steel">Όλες τις Λύσεις</Link>
                    </div>
                  )}
                </div>
              ) : link.dropdown ? (
                <div key={link.path}>
                  <button onClick={() => setMobileOpenMenu((v) => (v === link.path ? null : link.path))} className={cn("flex w-full items-center justify-between py-3 text-lg font-medium", link.dropdown.some((d) => d.path === location.pathname) ? "text-gold font-semibold" : "text-navy")}>{link.label}<ChevronDown className={cn("h-5 w-5 transition-transform", mobileOpenMenu === link.path && "rotate-180")} /></button>
                  {mobileOpenMenu === link.path && (
                    <div className="ml-3 border-l-2 border-gold/40 pl-4">
                      {link.dropdown.map((item) => (
                        <Link key={item.path} to={item.path} className={cn("block py-2 text-base", location.pathname === item.path ? "font-semibold text-gold" : "text-steel")}>{item.label}</Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={link.path} to={link.path} className={cn("py-3 text-lg font-medium", location.pathname === link.path ? "text-gold font-semibold" : "text-navy")}>{link.label}</Link>
              )
            )}
            <div className="mt-4 space-y-3 border-t border-border pt-5">
              {CONTACT_ITEMS.map((item) => (
                <div key={item.label} className="flex items-center gap-2.5 text-sm text-steel">
                  <item.icon className="h-4 w-4 shrink-0 text-gold" /> {item.value}
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a href={CONTACT.phoneHref} className="flex items-center justify-center gap-2 rounded-full border border-navy py-3 font-semibold text-navy"><Phone className="h-4 w-4" /> Καλέστε μας</a>
              <Link to="/contact" className="flex items-center justify-center gap-2 rounded-full bg-gold py-3 font-semibold text-navy">Ζητήστε Προσφορά <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}