"use client";

import { ArrowRight } from "lucide-react";
import { programs } from "@/data/schoolData";
import type { Program } from "@/data/schoolData";
import SafeImage from "@/components/site/SafeImage";
import AngledButton from "@/components/site/AngledButton";
import Watermark from "@/components/site/Watermark";
import ScrollReveal from "@/components/site/ScrollReveal";
import { useSiteUI } from "@/components/site/ui-context";
import { useHoverOrTap } from "./useHoverOrTap";

function ProgramCard({ program, className = "" }: { program: Program; className?: string }) {
  const { expanded, handlers } = useHoverOrTap();

  return (
    <article
      className={`group relative h-[380px] overflow-hidden rounded-[15px] ${className}`}
      {...handlers}
    >
      <SafeImage
        src={program.image}
        alt={program.title}
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
          program.imagePositionClass ?? "object-center"
        }`}
      />

      {/* Expanding #0B2545/95 panel: covers the card cleanly on hover/tap */}
      <div
        className={`absolute inset-0 flex flex-col justify-end bg-primary/95 p-7 transition-all duration-500 ease-out ${
          expanded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky">
          {program.badge}
        </span>
        <h3 className="mt-2 text-2xl font-bold leading-snug text-white">{program.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-white/85">{program.description}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[1px] text-sky">
          Pelajari Program
          <ArrowRight
            strokeWidth={1.6}
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </div>

      {/* Resting label tab: inset bottom-left, asymmetric rounded top-right */}
      <div
        className={`absolute bottom-0 left-0 rounded-tr-[18px] bg-primary px-6 py-4 transition-all duration-500 ease-out ${
          expanded ? "translate-y-6 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-sky">
          {program.badge}
        </span>
        <span className="mt-0.5 block text-lg font-bold leading-snug text-white md:text-xl">
          {program.title}
        </span>
      </div>
    </article>
  );
}

/**
 * Section 1: Program & Jenjang Pendidikan, asymmetric 2x2 bento grid
 * (50/50 then 66.6/33.3) over a batik watermark on crisp white.
 */
export default function ProgramsSection() {
  const { runAction } = useSiteUI();

  return (
    <section id="program" className="relative overflow-hidden bg-white pb-12 pt-20 md:pb-16 md:pt-28">
      <Watermark />

      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-sky md:text-[14px]">
            Program &amp; Jenjang Pendidikan
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-[1.15] text-primary md:text-[42px]">
            Dirancang untuk Menumbuhkan Potensi Terbaik Buah Hati
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-body md:text-base">
            Empat program berjenjang yang menyambut setiap fase tumbuh kembang anak, mulai dari
            bermain, membentuk karakter, hingga siap melangkah ke sekolah dasar.
          </p>
        </ScrollReveal>

        {/* Asymmetric 2x2 bento: 50/50 then 66.6/33.3 */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
          <ScrollReveal className="md:col-span-6" delayMs={0}>
            <ProgramCard program={programs[0]} />
          </ScrollReveal>
          <ScrollReveal className="md:col-span-6" delayMs={60}>
            <ProgramCard program={programs[1]} />
          </ScrollReveal>
          <ScrollReveal className="md:col-span-8" delayMs={0}>
            <ProgramCard program={programs[2]} />
          </ScrollReveal>
          <ScrollReveal className="md:col-span-4" delayMs={60}>
            <ProgramCard program={programs[3]} />
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-10 flex justify-end" delayMs={40}>
          <AngledButton variant="dark" onClick={() => runAction("kurikulum")}>
            Lihat Semua Program
          </AngledButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
