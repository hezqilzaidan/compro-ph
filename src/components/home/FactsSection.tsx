"use client";

import { useRef, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { factCards } from "@/data/schoolData";
import type { FactCard } from "@/data/schoolData";
import SafeImage from "@/components/site/SafeImage";
import AngledButton from "@/components/site/AngledButton";
import Watermark from "@/components/site/Watermark";
import ScrollReveal from "@/components/site/ScrollReveal";
import { useSiteUI } from "@/components/site/ui-context";
import { useHoverOrTap } from "./useHoverOrTap";

const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeDesktop(onChange: () => void) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getDesktopServerSnapshot() {
  return true;
}

function FactCardMosaic({
  fact,
  className = "",
}: {
  fact: FactCard;
  className?: string;
}) {
  const { expanded, handlers } = useHoverOrTap();

  return (
    <article
      className={`group relative h-[320px] overflow-hidden rounded-[15px] shadow-[0_12px_32px_rgba(11,37,69,0.08)] ${className}`}
      {...handlers}
    >
      <SafeImage
        src={fact.image}
        alt={`${fact.figure} — ${fact.label}`}
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
          fact.imagePositionClass ?? "object-center"
        }`}
      />

      {/* Expanding #0B2545/95 panel — covers the card cleanly on hover/tap */}
      <div
        className={`absolute inset-0 flex flex-col justify-end bg-primary/95 p-6 transition-all duration-500 ease-out ${
          expanded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky">
          {fact.label}
        </span>
        <h3 className="mt-1.5 text-3xl font-extrabold leading-none text-white">
          {fact.figure}
        </h3>
        <p className="mt-3 text-[13.5px] leading-relaxed text-white/85">
          {fact.copy}
        </p>
      </div>

      {/* Resting label tab — inset bottom-left, asymmetric rounded top-right */}
      <div
        className={`absolute bottom-0 left-0 max-w-[88%] rounded-tr-[18px] bg-primary px-5 py-3.5 transition-all duration-500 ease-out ${
          expanded ? "translate-y-6 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <span className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-sky">
          {fact.label}
        </span>
        <span className="mt-0.5 block text-xl font-extrabold leading-tight text-white md:text-2xl">
          {fact.figure}
        </span>
      </div>
    </article>
  );
}

/**
 * Section 2 — Keunggulan & Fakta: staggered 4-column × 2-row mosaic over an
 * airy sky-blue wash with a subtle organic horizon wave at the top edge.
 * Renders only the active responsive track (desktop mosaic OR mobile carousel)
 * so zero hidden duplicate <img> elements linger in the DOM.
 */
export default function FactsSection() {
  const { runAction } = useSiteUI();
  const trackRef = useRef<HTMLDivElement>(null);
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  );

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-fact-card]");
    const step = card ? card.offsetWidth + 16 : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section
      id="keunggulan"
      className="relative overflow-hidden bg-gradient-to-b from-[#F0F9FF] via-[#E8F6FE] to-[#FFFFFF] pb-20 pt-14 md:pb-24 md:pt-18"
    >
      {/* Minimalist organic cloud/horizon wave accent — soft translucent white curves, zero outlines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-24 w-full md:h-36"
      >
        <path
          d="M0,0 L1440,0 L1440,56 C1260,118 1080,18 880,68 C680,118 510,24 310,74 C160,110 70,68 0,44 Z"
          fill="#FFFFFF"
          fillOpacity="0.72"
        />
        <path
          d="M0,0 L1440,0 L1440,34 C1220,86 1010,8 780,52 C560,94 340,14 140,56 C75,70 30,52 0,32 Z"
          fill="#FFFFFF"
          fillOpacity="0.55"
        />
      </svg>

      <Watermark className="opacity-[0.035]" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 md:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-sky md:text-[14px]">
            Keunggulan &amp; Fakta
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-[1.15] text-primary md:text-[46px]">
            Mendampingi Langkah Pertama Penuh Makna
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-body md:text-base">
            Delapan alasan orang tua mempercayakan buah hatinya kepada TKIT Permata Hati.
          </p>
        </ScrollReveal>

        {isDesktop ? (
          /* Desktop — staggered 4-column × 2-row mosaic (columns 1 & 3 shifted up) */
          <div className="mt-24 flex gap-6">
            {[0, 1, 2, 3].map((column) => {
              const shifted = column === 0 || column === 2;
              return (
                <div
                  key={column}
                  className={`flex min-w-0 flex-1 flex-col gap-6 ${
                    shifted ? "-translate-y-16" : ""
                  }`}
                >
                  <ScrollReveal delayMs={column * 50}>
                    <FactCardMosaic fact={factCards[column]} />
                  </ScrollReveal>
                  <ScrollReveal delayMs={column * 50}>
                    <FactCardMosaic fact={factCards[column + 4]} />
                  </ScrollReveal>
                </div>
              );
            })}
          </div>
        ) : (
          /* Mobile / Tablet — horizontal scroll-snap carousel with quick controls */
          <div className="mt-10">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
                Geser atau gunakan tombol
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollByCard(-1)}
                  aria-label="Kartu keunggulan sebelumnya"
                  className="flex h-10 w-10 items-center justify-center border border-primary/15 bg-white/80 text-primary transition-colors hover:border-sky hover:text-sky"
                >
                  <ChevronLeft strokeWidth={1.6} className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard(1)}
                  aria-label="Kartu keunggulan berikutnya"
                  className="flex h-10 w-10 items-center justify-center border border-primary/15 bg-white/80 text-primary transition-colors hover:border-sky hover:text-sky"
                >
                  <ChevronRight strokeWidth={1.6} className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div
              ref={trackRef}
              className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4"
            >
              {factCards.map((fact) => (
                <div
                  key={`${fact.figure}-${fact.label}`}
                  data-fact-card
                  className="w-[82%] shrink-0 snap-center sm:w-[56%] md:w-[42%]"
                >
                  <FactCardMosaic fact={fact} className="w-full" />
                </div>
              ))}
            </div>
          </div>
        )}

        <ScrollReveal className="mt-12 flex justify-center md:mt-14" delayMs={60}>
          <AngledButton variant="dark" onClick={() => runAction("kontak")}>
            Tentang TKIT Permata Hati
          </AngledButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
