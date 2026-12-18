"use client";

import { ArrowRight } from "lucide-react";
import { curriculumIntro, partnerLogos } from "@/data/schoolData";
import SafeImage from "@/components/site/SafeImage";
import ScrollReveal from "@/components/site/ScrollReveal";
import { useSiteUI } from "@/components/site/ui-context";

/**
 * Section 3 — Kurikulum & Mitra Lembaga:
 * 2-column split intro + full-bleed infinite marquee band of transparent
 * partner logos (#EFF8FD, monochrome at rest, pauses & turns full-color on hover).
 */
export default function CurriculumSection() {
  const { runAction } = useSiteUI();
  // Repeat once per half so each 50% track exceeds ultrawide viewports seamlessly
  const marqueeTrack = [...partnerLogos, ...partnerLogos];

  return (
    <section id="kurikulum" className="bg-white">
      {/* Split intro */}
      <div className="mx-auto grid max-w-[1246px] grid-cols-1 gap-8 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-12">
        <ScrollReveal className="lg:col-span-5">
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-sky md:text-[14px]">
            Kurikulum &amp; Pembiasaan
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-[1.15] text-primary md:text-[40px]">
            {curriculumIntro.heading}
          </h2>
        </ScrollReveal>

        <ScrollReveal className="lg:col-span-7" delayMs={100}>
          <div className="space-y-5">
            {curriculumIntro.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph.slice(0, 24)}
                className={`text-[15px] leading-relaxed text-body md:text-base ${
                  index === 0 ? "font-medium text-obsidian/90" : ""
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <button
            type="button"
            onClick={() => runAction("kehidupan")}
            className="group mt-7 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[1px] text-primary transition-colors hover:text-sky-deep"
          >
            {curriculumIntro.linkLabel}
            <ArrowRight
              strokeWidth={1.6}
              className="h-[18px] w-[18px] text-crimson transition-transform duration-300 ease-out group-hover:translate-x-1"
            />
          </button>
        </ScrollReveal>
      </div>

      {/* Full-bleed infinite partner marquee band — monochrome at rest, pauses & colors on hover */}
      <ScrollReveal>
        <div
          className="marquee-pause overflow-hidden bg-sky-tint py-10"
          aria-label="Mitra dan lembaga pendukung TKIT Permata Hati"
        >
        <div className="animate-marquee flex w-max items-center">
          {[0, 1].map((duplicate) => (
            <div key={duplicate} className="flex items-center" aria-hidden={duplicate === 1}>
              {marqueeTrack.map((partner, idx) => (
                <div
                  key={`${duplicate}-${idx}-${partner.id}`}
                  className="group/partner flex shrink-0 cursor-pointer items-center px-10 md:px-14"
                >
                  <SafeImage
                    src={partner.logo}
                    alt={`Logo ${partner.name}`}
                    className={`${partner.heightClass} w-auto shrink-0 object-contain grayscale opacity-75 transition-all duration-300 ease-out group-hover/partner:grayscale-0 group-hover/partner:opacity-100`}
                    priority
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
