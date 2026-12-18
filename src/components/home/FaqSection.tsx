"use client";

import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { faqItems, schoolInfo, waAskLink } from "@/data/schoolData";
import AngledButton from "@/components/site/AngledButton";
import ScrollReveal from "@/components/site/ScrollReveal";
import { useSiteUI } from "@/components/site/ui-context";

/**
 * Section 7 — Accordion FAQ Ringkas PPDB.
 * BSJ asymmetric 2-column editorial split: left institutional heading + help card,
 * right 6-item crisp accordion with smooth pure-CSS height transitions.
 */
export default function FaqSection() {
  const { openPpdb } = useSiteUI();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-16 md:py-20">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-start gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left column — Header + Institutional Help Card */}
        <ScrollReveal className="lg:col-span-5">
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-sky-deep md:text-[14px]">
            Tanya Jawab PPDB
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-[1.15] text-primary md:text-[42px]">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-body">
            Informasi ringkas seputar syarat usia, jadwal harian, kunjungan observasi, dan promo
            gelombang PPDB Tahun Ajaran 2026/2027.
          </p>

          {/* Compact institutional help card */}
          <div className="mt-6 rounded-[15px] bg-primary p-7 text-white shadow-[0_20px_50px_rgba(11,37,69,0.12)]">
            <h3 className="text-xl font-bold leading-snug text-white">
              Masih ada pertanyaan seputar PPDB?
            </h3>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/80">
              Tim admin {schoolInfo.nameShort} siap membantu Anda melalui WhatsApp atau jadwal
              kunjungan langsung ke sekolah.
            </p>

            <div className="mt-6 flex flex-col items-start gap-4">
              <AngledButton
                variant="on-dark"
                href={waAskLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full justify-between !px-5 text-[12px] !tracking-[0.6px] whitespace-nowrap sm:!px-7 sm:text-[13px] sm:!tracking-[1px]"
              >
                Chat Admin WA · {schoolInfo.whatsappDisplay}
              </AngledButton>

              <button
                type="button"
                onClick={() => openPpdb("kunjungan")}
                className="group inline-flex items-center gap-2 text-[13.5px] font-semibold text-white/90 underline-offset-4 transition-colors hover:text-sky hover:underline"
              >
                Daftar PPDB / Jadwalkan Kunjungan
                <ArrowRight
                  strokeWidth={1.6}
                  className="h-4 w-4 text-sky transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Right column — 6-item crisp Accordion */}
        <ScrollReveal delayMs={60} className="lg:col-span-7">
          <div className="space-y-3">
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              const triggerId = `faq-trigger-${item.id}`;
              const panelId = `faq-panel-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`rounded-[15px] border transition-colors duration-300 ${
                    isOpen
                      ? "border-sky bg-sky-tint/40"
                      : "border-slate-200/80 bg-white hover:border-sky/45"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={triggerId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky rounded-[15px]"
                    >
                      <span className="text-[15.5px] font-bold leading-snug text-primary md:text-[16.5px]">
                        {item.question}
                      </span>
                      <ChevronDown
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 transition-transform duration-300 ease-out ${
                          isOpen ? "rotate-180 text-crimson" : "text-sky"
                        }`}
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 pt-0.5 text-[14.5px] leading-relaxed text-body md:text-[15px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
