"use client";

import { CalendarDays, Download, X } from "lucide-react";
import { newsItems } from "@/data/schoolData";
import SafeImage from "./SafeImage";
import CategoryPill from "./CategoryPill";
import AngledButton from "./AngledButton";
import { useModalBehavior } from "./useModalBehavior";

interface ArticleModalProps {
  articleId: string | null;
  onClose: () => void;
  /** Optional CTA (e.g. "Daftar PPDB") routed through the site UI context. */
  onCta?: () => void;
}

/**
 * Article detail modal — every news card opens here, so nothing ever
 * leads to a dead link.
 */
export default function ArticleModal({ articleId, onClose, onCta }: ArticleModalProps) {
  const article = newsItems.find((item) => item.id === articleId) ?? null;
  useModalBehavior(Boolean(article), onClose);

  if (!article) return null;

  const displayImage = article.modalImage ?? article.image;
  const displayFit = article.modalImageFit ?? article.imageFit ?? "cover";

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
    >
      <div
        className="animate-modal-scrim absolute inset-0 bg-obsidian/60 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <article
        data-lenis-prevent
        className="animate-modal-panel relative max-h-[88vh] w-full max-w-[780px] overflow-y-auto rounded-[15px] bg-white shadow-2xl"
      >
        {/* Hero image / Full PPDB Flyer */}
        <div
          className={`relative shrink-0 ${
            displayFit === "contain"
              ? "aspect-[16/9] bg-[#F4FAFE]"
              : "h-[240px] md:h-[300px]"
          }`}
        >
          <SafeImage
            src={displayImage}
            alt={article.title}
            className={`h-full w-full ${
              displayFit === "contain" ? "object-contain" : "object-cover"
            }`}
            priority
          />
          {displayFit !== "contain" && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup artikel"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-primary shadow-md transition-colors hover:bg-sky hover:text-white"
          >
            <X strokeWidth={1.6} className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-8 md:px-10 md:py-10">
          <div className="flex flex-wrap items-center gap-3">
            <CategoryPill category={article.category} color={article.categoryColor} />
            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-muted">
              <CalendarDays strokeWidth={1.6} className="h-4 w-4" />
              {article.date}
            </span>
          </div>

          <h3 className="mt-5 text-2xl font-bold leading-snug text-obsidian md:text-[30px] md:leading-[1.2]">
            {article.title}
          </h3>

          <p className="mt-4 text-[15px] font-semibold leading-relaxed text-sky-deep">
            {article.excerpt}
          </p>

          <div className="mt-5 space-y-4">
            {article.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-[15px] leading-relaxed text-body">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-7">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
                TKIT Permata Hati
              </p>
              {article.downloadLabel && (
                <a
                  href={displayImage}
                  download="Flyer-PPDB-TKIT-Permata-Hati.png"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-[12px] font-bold text-primary transition-colors hover:border-sky hover:bg-sky-tint hover:text-sky-deep"
                >
                  <Download strokeWidth={1.7} className="h-3.5 w-3.5 text-sky-deep" />
                  {article.downloadLabel}
                </a>
              )}
            </div>
            <AngledButton variant="dark" onClick={onCta}>
              Daftar PPDB
            </AngledButton>
          </div>
        </div>
      </article>
    </div>
  );
}
