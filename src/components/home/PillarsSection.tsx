"use client";

import { ArrowRight } from "lucide-react";
import { lifePillars } from "@/data/schoolData";
import type { LifePillar } from "@/data/schoolData";
import SafeImage from "@/components/site/SafeImage";
import ScrollReveal from "@/components/site/ScrollReveal";
import { useHoverOrTap } from "./useHoverOrTap";

function PillarCard({ pillar }: { pillar: LifePillar }) {
  const { expanded, handlers } = useHoverOrTap();

  return (
    <article
      className="group relative h-[360px] overflow-hidden rounded-[15px]"
      {...handlers}
    >
      {/* Layer 0: Full-bleed photography */}
      <SafeImage
        src={pillar.image}
        alt={pillar.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />

      {/* Layer 1a: Resting sky-blue gradient — rich opaque blue at bottom fading smoothly upward */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(to_top,rgba(0,119,182,0.96)_0%,rgba(0,159,227,0.84)_28%,rgba(0,159,227,0.38)_52%,rgba(0,159,227,0)_76%)]"
      />

      {/* Layer 1b: Deeper full-card fade-in gradient on hover/tap for crisp description readability */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(to_top,rgba(0,104,163,0.98)_0%,rgba(0,136,204,0.93)_45%,rgba(0,159,227,0.75)_78%,rgba(0,159,227,0.28)_100%)] transition-opacity duration-450 ease-out ${
          expanded ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Layer 2: Unclipped foreground content — 100% of every heading character always unobstructed */}
      <div className="relative z-20 flex h-full flex-col justify-end p-6 md:p-7">
        <h3 className="text-xl font-bold leading-snug text-white drop-shadow-[0_1px_2px_rgba(11,37,69,0.2)] md:text-[22px]">
          {pillar.title}
        </h3>

        <div
          className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
            expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <p className="mt-3 max-w-[34ch] text-[13.5px] leading-relaxed text-white/95">
              {pillar.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[1px] text-white">
              Selengkapnya
              <ArrowRight
                strokeWidth={1.6}
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * Section 4 — Tiga Pilar Kehidupan Sekolah: 3-column equal strip with
 * smooth bottom-to-top sky-blue gradient fade that deepens gently on hover/tap.
 */
export default function PillarsSection() {
  return (
    <section id="kehidupan" className="bg-white pb-16 pt-20 md:pb-24 md:pt-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-sky md:text-[14px]">
            Kehidupan Sekolah
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-[1.15] text-primary md:text-[42px]">
            Tiga Pilar Keseharian di TKIT Permata Hati
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3">
          {lifePillars.map((pillar, index) => (
            <ScrollReveal key={pillar.id} delayMs={index * 60}>
              <PillarCard pillar={pillar} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
