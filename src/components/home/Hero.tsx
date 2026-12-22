"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AngleLeft, AngleRight, ArrowRight } from "reicon-react";
import { heroSlides } from "@/data/schoolData";
import SafeImage from "@/components/site/SafeImage";
import { useSiteUI } from "@/components/site/ui-context";

const AUTO_ADVANCE_MS = 6000;

/**
 * Highlights a single keyword on the final line of the headline with a gentle,
 * hand-drawn Montessori gold crayon curve underneath (never collides with text).
 */
function renderHeadlineWithCrayon(title: string, keyword: string) {
  const idx = title.indexOf(keyword);
  if (idx === -1) return title;

  const before = title.slice(0, idx);
  const match = title.slice(idx, idx + keyword.length);
  const after = title.slice(idx + keyword.length);

  return (
    <>
      {before}
      <span className="relative inline-block whitespace-nowrap">
        <span className="relative z-10">{match}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 180 14"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-1.5 left-0 z-0 h-[10px] w-full sm:h-[12px]"
        >
          <path
            d="M3 10.5C44 3.5 128 2.2 177 9.5"
            stroke="#EAB308"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {after}
    </>
  );
}

/**
 * Section 0: Asymmetric 2-column Editorial Split Hero on a clean light sky-white
 * canvas (#FFFFFF -> #EFF8FD), opening cleanly with <h1> (no top pill badge),
 * warm gold crayon highlight, Storybook Framed Photo Stage, 1 contextual card,
 * subtle flat SVG doodles outside the photo, and interactive mini-thumbnail controls.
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

  /* Auto-advance (~6s), honoring hover pause on the photo stage & open overlays */
  useEffect(() => {
    if (paused || hasOpenOverlay) return;
    const timer = setInterval(next, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [paused, hasOpenOverlay, next]);

  /* Keyboard arrow support (disabled while a drawer or modal is open) */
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
      data-nav-surface="light"
      aria-roledescription="carousel"
      aria-label="Sorotan SPS Permata Hati"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F7FBFF] to-[#EFF8FD]"
    >
      <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-28 md:px-8 lg:pb-20 lg:pt-32">
        {/* 3-block responsive CSS Grid:
            - Mobile (<lg): Headline/Sub -> Framed Photo -> Dual CTAs & Trust Bar
            - Desktop (lg+): Left (~52%) opens cleanly with <h1>; Right (~48%) centers Storybook Photo Stage */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-x-12 lg:gap-y-0">
          {/* Block 1: Clean Headline + Subheadline (no pill badge above h1) */}
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <h1 className="mt-0 text-3xl font-extrabold leading-[1.18] tracking-[-0.025em] text-primary sm:text-4xl lg:text-[46px]">
              {renderHeadlineWithCrayon(active.title, active.highlightWord)}
            </h1>

            <p className="mt-5 max-w-[500px] text-pretty text-base leading-relaxed text-[#475569] lg:text-[17px]">
              {active.subtitle}
            </p>
          </div>

          {/* Block 2: Storybook Framed Photo Stage (~48% desktop) */}
          <div
            className="lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center"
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
            <div className="relative px-1 pb-6 sm:px-2">
              {/* Hand-drawn gold sparkle doodle outside top-right corner */}
              <svg
                aria-hidden="true"
                viewBox="0 0 36 36"
                fill="none"
                className="pointer-events-none absolute -right-1 -top-4 z-20 h-9 w-9 select-none sm:-right-3 sm:-top-5"
              >
                <path
                  d="M18 3.5C18.6 11.4 20.6 15.4 31.5 18C20.6 20.6 18.6 24.6 18 32.5C17.4 24.6 15.4 20.6 4.5 18C15.4 15.4 17.4 11.4 18 3.5Z"
                  stroke="#EAB308"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="30" cy="7" r="2" fill="#EAB308" />
              </svg>

              {/* Hand-drawn sky curved loop doodle outside bottom-left corner */}
              <svg
                aria-hidden="true"
                viewBox="0 0 48 48"
                fill="none"
                className="pointer-events-none absolute -left-3 bottom-12 z-0 h-11 w-11 select-none sm:-left-5"
              >
                <path
                  d="M6 34C10 22 22 14 34 18C26 24 22 30 28 36C34 42 42 36 44 26"
                  stroke="#009FE3"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              {/* Playful offset dashed frame behind the photo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-1 bottom-6 top-0 translate-x-3 translate-y-3 rounded-[32px] border-2 border-dashed border-sky/35 sm:inset-x-2"
              />

              {/* Clean organic 4:3 framed photo container */}
              <div className="relative z-10 aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-white ring-4 ring-white shadow-[0_20px_50px_-15px_rgba(11,37,69,0.14)]">
                {heroSlides.map((slide, i) => (
                  <div
                    key={slide.id}
                    aria-hidden={i !== index}
                    className={`absolute inset-0 transition-opacity duration-700 ease-out ${i === index ? "opacity-100" : "pointer-events-none opacity-0"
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
              </div>

              {/* Single solid white contextual info card anchored bottom-left (no orphan wraps) */}
              <div className="relative z-20 -mt-9 ml-3 max-w-[330px] rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_14px_32px_rgba(11,37,69,0.12)] sm:-mt-10 sm:ml-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-emerald">
                  {active.cardBadge}
                </p>
                <p className="mt-0.5 text-pretty text-[13px] font-bold leading-snug text-primary">
                  {active.cardText}
                </p>
              </div>
            </div>

            {/* Clean modern carousel controls below the photo stage */}
            <div className="mt-3 flex items-center justify-between gap-3 px-1 sm:px-2">
              {/* Interactive 4-slide mini thumbnail strip */}
              <div className="flex items-center gap-2" role="tablist" aria-label="Pilih foto kegiatan">
                {heroSlides.map((slide, i) => {
                  const isActive = i === index;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Slide ${i + 1}: ${slide.title}`}
                      onClick={() => goTo(i)}
                      className={`relative h-10 w-12 overflow-hidden rounded-xl border transition-all duration-200 sm:h-11 sm:w-14 ${isActive
                        ? "border-sky ring-2 ring-sky/35 opacity-100"
                        : "border-slate-200 opacity-60 hover:opacity-100"
                        }`}
                    >
                      <SafeImage
                        src={slide.image}
                        alt={slide.alt}
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Rounded prev/next buttons + compact progress pills */}
              <div className="flex items-center gap-2">
                <div className="hidden items-center gap-1 pr-1 sm:flex" aria-hidden="true">
                  {heroSlides.map((slide, i) => (
                    <span
                      key={slide.id}
                      className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-5 bg-sky" : "w-1.5 bg-slate-300"
                        }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Slide sebelumnya"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-primary transition-colors duration-200 hover:border-sky hover:text-sky-deep"
                >
                  <AngleLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Slide berikutnya"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-primary transition-colors duration-200 hover:border-sky hover:text-sky-deep"
                >
                  <AngleRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Block 3: Single general editorial CTA */}
          <div className="lg:col-start-1 lg:row-start-2 lg:mt-8 lg:self-start">
            <button
              type="button"
              onClick={() => runAction("program")}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-primary px-7 py-3.5 text-[14px] font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky sm:w-auto"
            >
              <span>Kenali Lebih Dekat</span>
              <ArrowRight className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle curved white bottom horizon edge transitioning seamlessly into #program */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 48"
          fill="none"
          preserveAspectRatio="none"
          className="block h-8 w-full md:h-11"
        >
          <path
            d="M0 48V18C280 46 560 4 860 28C1100 46 1300 26 1440 12V48H0Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
