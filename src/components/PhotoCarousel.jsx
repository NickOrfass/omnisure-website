import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navButton =
  "flex h-12 w-12 items-center justify-center rounded-full border border-border bg-white text-navy shadow-soft transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-navy disabled:pointer-events-none disabled:opacity-35";

// Οριζόντιο carousel φωτογραφιών (σύρσιμο, βέλη ή πληκτρολόγιο).
// Κάθε φωτογραφία δείχνει πάντα έναν τίτλο· με hover/focus ανοίγει ο πίνακας με τη λεζάντα και τη σημείωση.
// Σε συσκευές αφής (χωρίς hover) ο πίνακας είναι πάντα ανοιχτός.
// Τα children εμφανίζονται αριστερά, στην ίδια γραμμή με τα βέλη.
export default function PhotoCarousel({ items, children, className = "" }) {
  const [viewportRef, api] = useEmblaCarousel({ align: "start", dragFree: true, containScroll: "trimSnaps" });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [bar, setBar] = useState({ left: 0, width: 1 });
  const [active, setActive] = useState(null);

  const update = useCallback((embla) => {
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
    const visible = Math.min(1, embla.rootNode().clientWidth / embla.containerNode().scrollWidth);
    setBar({ left: embla.scrollProgress() * (1 - visible), width: visible });
  }, []);

  useEffect(() => {
    if (!api) return;
    update(api);
    api.on("select", update).on("reInit", update).on("scroll", update);
    return () => {
      api.off("select", update).off("reInit", update).off("scroll", update);
    };
  }, [api, update]);

  const mouseOnly = (handler) => (event) => {
    if (event.pointerType === "mouse") handler();
  };

  return (
    <div className={className}>
      <div className="flex items-end justify-between gap-6">
        <div className="max-w-2xl">{children}</div>
        <div className="flex shrink-0 gap-2">
          <button type="button" className={navButton} onClick={() => api?.scrollPrev()} disabled={!canPrev} aria-label="Προηγούμενη φωτογραφία">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" className={navButton} onClick={() => api?.scrollNext()} disabled={!canNext} aria-label="Επόμενη φωτογραφία">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div ref={viewportRef} className="mt-10 overflow-hidden" role="region" aria-roledescription="carousel" aria-label="Φωτογραφίες">
        <div className="flex cursor-grab touch-pan-y gap-5 active:cursor-grabbing">
          {items.map((item, i) => {
            const open = active === i;
            return (
              <figure
                key={item.src}
                tabIndex={0}
                style={{ aspectRatio: item.ratio }}
                onPointerEnter={mouseOnly(() => setActive(i))}
                onPointerLeave={mouseOnly(() => setActive(null))}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className={cn(
                  "group relative h-[24rem] shrink-0 overflow-hidden rounded-2xl bg-navy-light shadow-soft-lg outline-none transition-all duration-500 sm:h-[30rem]",
                  "ring-1 ring-transparent focus-visible:ring-2 focus-visible:ring-gold",
                  open && "ring-gold/70",
                  active !== null && !open && "opacity-60 saturate-[.7]"
                )}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  draggable={false}
                  className={cn("h-full w-full object-cover transition-transform duration-[900ms] ease-out", open && "scale-[1.05]")}
                />
                <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-dark/55 to-transparent" />

                <figcaption className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-navy-dark/70 p-4 text-white backdrop-blur-md sm:inset-x-4 sm:bottom-4">
                  <p className="text-xs font-medium text-gold">{item.kicker}</p>
                  <p className="mt-1 font-heading text-lg leading-tight sm:text-xl">{item.title}</p>
                  <div
                    className={cn(
                      "grid transition-all duration-500 ease-out",
                      open ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      "[@media(hover:none)]:mt-3 [@media(hover:none)]:grid-rows-[1fr] [@media(hover:none)]:opacity-100"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm leading-relaxed text-white/90 sm:text-[0.95rem]">{item.caption}</p>
                      <p className="mt-2 border-t border-white/15 pt-2 text-sm leading-relaxed text-white/70">{item.note}</p>
                    </div>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <div aria-hidden className="relative mt-8 h-0.5 overflow-hidden rounded-full bg-border">
        <div className="absolute inset-y-0 rounded-full bg-gold transition-[left,width] duration-200" style={{ left: `${bar.left * 100}%`, width: `${bar.width * 100}%` }} />
      </div>
    </div>
  );
}
