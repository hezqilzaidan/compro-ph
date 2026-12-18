"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/data/schoolData";
import SafeImage from "@/components/site/SafeImage";
import AngledButton from "@/components/site/AngledButton";
import { useSiteUI } from "@/components/site/ui-context";

const AUTO_ADVANCE_MS = 6500;

/**
 * Section 0 — Full-bleed hero: 4-slide auto-advancing editorial carousel
 * (pauses on hover, keyboard arrows & swipe supported) with the signature
 * BSJ geometric trapezoid overlay bottom-left that smoothly re-colors with
 * the active slide.
 */
export default function Hero() {
  const { runAction, hasOpenOverlay } = useSiteUI();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback((target: number) => {
    setIndex(((target % heroSlides.length) + heroSlides.length) % heroSlides.length);
  }, []);

  const next = useCallback(() => setIndex((i) => (i + 1) % heroSlides.length), []);
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + heroSlides.length) % heroSlides.length),
    []
  );

  /* Auto-advance, honoring hover pause and open overlays */
  useEffect(() => {
    if (paused || hasOpenOverlay) return;
    const timer = setInterval(next, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [paused, hasOpenOverlay, next]);

  /* Keyboard arrow support — disabled while a drawer or modal is open */
  useEffect(() => {
    if (hasOpenOverlay) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hasOpenOverlay, next, prev]);

  const active = heroSlides[index];

  return (
    <section
      id="beranda"
      data-nav-surface="dark"
      aria-roledescription="carousel"
      aria-label="Sorotan TKIT Permata Hati"
      className="relative h-[92vh] max-h-[920px] min-h-[640px] overflow-hidden bg-primary"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(delta) > 48) (delta < 0 ? next : prev)();
        touchStartX.current = null;
      }}
    >
      {/* Slide stack — mobile uses top visible window so children stay above the bottom card */}
      {heroSlides.map((slide, i) => (
        <div
          key={slide.id}
          aria-hidden={i !== index}
          className={`absolute inset-x-0 top-0 h-[58%] transition-opacity duration-700 ease-out sm:inset-0 sm:h-full ${
            i === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <SafeImage
            src={slide.image}
            alt={slide.alt}
            className={`h-full w-full object-cover ${slide.imagePositionClass}`}
            priority={i === 0 || i === index}
          />
        </div>
      ))}

      {/* Top dark gradient scrim (header legibility) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/45 to-transparent" />

      {/* Signature trapezoid overlay — full-width block on mobile, safe diagonal clearance on sm+ */}
      <div
        className="absolute bottom-0 left-0 z-10 w-full transition-colors duration-700 ease-out sm:w-[600px] sm:max-w-[92vw] sm:[clip-path:polygon(0_0,76%_0,98%_100%,0_100%)] lg:w-[640px]"
        style={{ backgroundColor: active.color }}
      >
        <div className="min-h-[320px] px-7 pb-24 pt-9 sm:pb-14 sm:pl-12 sm:pr-40 sm:pt-12 lg:pr-44">
          <div className="max-w-[390px]">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.2em] text-white/75 md:text-[13px]">
              TKIT Permata Hati — PAUD Islam Terpadu
            </p>
            <h1 className="mt-3 text-[28px] font-bold leading-[1.16] text-white sm:text-3xl md:text-[40px]">
              {active.title}
            </h1>
            <p className="mt-4 text-[14.5px] leading-relaxed text-white/90 md:text-[15.5px]">
              {active.subtitle}
            </p>
            <AngledButton
              className="mt-7 sm:mt-8"
              onClick={() => runAction(active.ctaAction)}
              aria-label={`${active.cta} — geser ke bagian terkait`}
            >
              {active.cta}
            </AngledButton>
          </div>
        </div>
      </div>

      {/* Slide controls — high-contrast frosted buttons bottom-right */}
      <div className="absolute bottom-5 right-4 z-10 flex items-center gap-3.5 sm:bottom-8 md:right-10">
        <button
          type="button"
          onClick={prev}
          aria-label="Slide sebelumnya"
          className="flex h-11 w-11 items-center justify-center border border-white/25 bg-primary/60 text-white backdrop-blur-sm transition-colors duration-200 hover:border-crimson hover:bg-crimson"
        >
          <ChevronLeft strokeWidth={1.6} className="h-5 w-5" />
        </button>

        <div
          className="flex items-center gap-2.5 rounded-full bg-primary/50 px-3.5 py-2 backdrop-blur-sm"
          role="tablist"
          aria-label="Pilih slide"
        >
          {heroSlides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1}: ${slide.title}`}
              onClick={() => goTo(i)}
              className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ease-out ${
                i === index ? "scale-110 bg-crimson" : "bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Slide berikutnya"
          className="flex h-11 w-11 items-center justify-center border border-white/25 bg-primary/60 text-white backdrop-blur-sm transition-colors duration-200 hover:border-crimson hover:bg-crimson"
        >
          <ChevronRight strokeWidth={1.6} className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
